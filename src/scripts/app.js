(() => {
  const docEl = document.documentElement;

  // -------------------------------------------------------------------------
  // 1. Toast Notification Helper
  // -------------------------------------------------------------------------
  const toastEl = document.getElementById("site-toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("visible");
    }, 2000);
  }

  async function copyText(text, label = "Copied to clipboard") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
      showToast(label);
    }
  }

  // -------------------------------------------------------------------------
  // 2. Theme Toggle (Matte Dark <-> Paper Light)
  // -------------------------------------------------------------------------
  const themeBtn = document.getElementById("theme-toggle");

  function getTheme() {
    return docEl.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(nextTheme) {
    docEl.setAttribute("data-theme", nextTheme);
    try {
      localStorage.setItem("xc-theme", nextTheme);
    } catch {
      // Ignore storage errors in private contexts
    }
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        nextTheme === "light" ? "Switch to dark mode" : "Switch to light mode"
      );
      const sunIcon = themeBtn.querySelector("[data-icon='sun']");
      const moonIcon = themeBtn.querySelector("[data-icon='moon']");
      if (sunIcon && moonIcon) {
        sunIcon.classList.toggle("hidden", nextTheme === "light");
        moonIcon.classList.toggle("hidden", nextTheme !== "light");
      }
    }
  }

  applyTheme(getTheme());

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = getTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  // -------------------------------------------------------------------------
  // 3. Mobile Navigation Drawer
  // -------------------------------------------------------------------------
  const mobileBtn = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const expanded = mobileBtn.getAttribute("aria-expanded") === "true";
      mobileBtn.setAttribute("aria-expanded", String(!expanded));
      mobileDrawer.classList.toggle("open", !expanded);
    });
  }

  // -------------------------------------------------------------------------
  // 4. Publication Drawers (Abs / Bib) & Copy Actions
  // -------------------------------------------------------------------------
  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const drawerBtn = target.closest("[data-drawer-toggle]");
    if (drawerBtn) {
      const card = drawerBtn.closest("[data-pub-card]");
      const kind = drawerBtn.getAttribute("data-drawer-toggle");
      if (!card || !kind) return;

      const drawer = card.querySelector(`[data-drawer="${kind}"]`);
      if (!drawer) return;

      const isOpen = drawer.classList.contains("open");
      card.querySelectorAll("[data-drawer]").forEach((el) => el.classList.remove("open"));
      card.querySelectorAll("[data-drawer-toggle]").forEach((btn) => btn.setAttribute("aria-expanded", "false"));

      if (!isOpen) {
        drawer.classList.add("open");
        drawerBtn.setAttribute("aria-expanded", "true");
      }
      return;
    }

    const copyBtn = target.closest("[data-copy]");
    if (copyBtn) {
      const payload = copyBtn.getAttribute("data-copy") || "";
      const label = copyBtn.getAttribute("data-copy-label") || "Copied";
      copyText(payload, label);
    }
  });

  // -------------------------------------------------------------------------
  // 5. Publications Filter & Search
  // -------------------------------------------------------------------------
  const filterTabs = Array.from(document.querySelectorAll("[data-filter-status]"));
  const pubSearchInput = document.getElementById("pub-search");
  const pubCards = Array.from(document.querySelectorAll("[data-pub-card][data-status]"));
  const emptyState = document.getElementById("pub-empty-state");

  if (pubCards.length > 0 && (filterTabs.length > 0 || pubSearchInput)) {
    let activeStatus = "all";
    let query = "";

    const applyPubFilter = () => {
      let visibleCount = 0;
      const needle = query.trim().toLowerCase();

      pubCards.forEach((card) => {
        const status = card.getAttribute("data-status") || "";
        const haystack = (card.getAttribute("data-search") || "").toLowerCase();
        const matchesStatus = activeStatus === "all" || status === activeStatus;
        const matchesQuery = !needle || haystack.includes(needle);
        const show = matchesStatus && matchesQuery;
        card.classList.toggle("hidden", !show);
        if (show) visibleCount += 1;
      });

      if (emptyState) {
        emptyState.classList.toggle("hidden", visibleCount > 0);
      }
    };

    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activeStatus = tab.getAttribute("data-filter-status") || "all";
        filterTabs.forEach((t) => t.classList.toggle("active", t === tab));
        applyPubFilter();
      });
    });

    if (pubSearchInput) {
      pubSearchInput.addEventListener("input", () => {
        query = pubSearchInput.value;
        applyPubFilter();
      });
    }
  }
})();
