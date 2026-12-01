import http from "node:http";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync, watch } from "node:fs";
import path from "node:path";
import { buildSite, OUT_DIR, ROOT_DIR } from "./build.mjs";

const PORT = Number(process.env.PORT || 4000);
const HOST = process.env.HOST || "127.0.0.1";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8"
};

function resolveFile(urlPathname) {
  const cleanPath = decodeURIComponent(urlPathname.split("?")[0]);
  const safePath = path.normalize(cleanPath).replace(/^(\.\.(\/|\\|$))+/, "");
  let candidate = path.join(OUT_DIR, safePath);

  if (existsSync(candidate) && statSync(candidate).isDirectory()) {
    candidate = path.join(candidate, "index.html");
  }

  if (existsSync(candidate) && statSync(candidate).isFile()) {
    return { filePath: candidate, status: 200 };
  }

  const withIndex = path.join(OUT_DIR, safePath, "index.html");
  if (existsSync(withIndex) && statSync(withIndex).isFile()) {
    return { filePath: withIndex, status: 200 };
  }

  return { filePath: path.join(OUT_DIR, "404.html"), status: 404 };
}

buildSite();

const server = http.createServer((req, res) => {
  const { filePath, status } = resolveFile(req.url || "/");
  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME_TYPES[ext] || "application/octet-stream";

  res.writeHead(status, {
    "Content-Type": mime,
    "Cache-Control": "no-cache"
  });
  res.end(readFileSync(filePath));
});

server.listen(PORT, HOST, () => {
  console.log(`Dev server listening at http://${HOST}:${PORT}`);
});

let rebuildTimer = null;
const scheduleRebuild = () => {
  clearTimeout(rebuildTimer);
  rebuildTimer = setTimeout(() => {
    try {
      execFileSync(process.execPath, [path.join(ROOT_DIR, "scripts/build.mjs")], {
        stdio: "inherit"
      });
    } catch (err) {
      console.error("Rebuild failed:", err);
    }
  }, 120);
};

for (const dir of ["src", "assets"]) {
  const target = path.join(ROOT_DIR, dir);
  if (existsSync(target)) {
    watch(target, { recursive: true }, scheduleRebuild);
  }
}
