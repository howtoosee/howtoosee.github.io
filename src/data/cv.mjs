export const cvData = {
  basicInfo: [
    { key: "Name", value: "Chen Xihao (Xihao Chen / 陈熙昊)" },
    { key: "Position", value: "Ph.D. Candidate, Computer Science" },
    { key: "Affiliation", value: "National University of Singapore (ISEP & School of Computing)" },
    { key: "Advisors", value: "Professor Roger Zimmermann (NUS), Professor Yangyang Guo (BUAA)" }
  ],
  education: [
    {
      period: "Aug 2023 - Present",
      expected: "Expected May 2027",
      degree: "Doctor of Philosophy",
      institution: "National University of Singapore",
      program: "Integrative Sciences and Engineering Programme (cohort of 15) & School of Computing",
      details: [
        "President's Graduate Fellowship (top 5% of PhD admissions). GPA: 4.50/5.00",
        "Advised by Prof. Roger Zimmermann (NUS) and Prof. Yangyang Guo (BUAA)",
        "Passed Qualifying Examination (Jun 2025)"
      ]
    },
    {
      period: "Aug 2019 - Jun 2023",
      degree: "Bachelor of Computing (Computer Science)",
      institution: "National University of Singapore",
      program: "Honours of the Highest Distinction (top 5%), Minor in Statistics · GPA: 4.69/5.00",
      details: [
        "Distinction in Artificial Intelligence and Database Systems Focus Areas",
        "School of Computing Dean's List, AY2021/22 Semester 2 (top 5% of cohort)",
        "Undergraduate Thesis: Multi-Modal Entity Resolution (supervised by Prof. Kian-Lee Tan)"
      ]
    }
  ],
  experience: [
    {
      period: "May 2026 - Present",
      role: "Machine Learning Algorithm Engineer Intern",
      company: "ByteDance",
      team: "TikTok Global E-Commerce Recommendations, Foundation Model Team",
      location: "Singapore",
      current: true,
      detailsHtml: [
        "Spearheaded a production KV-cache system for large recommendation models (LRMs) with offloading beyond GPU memory, cutting cache-hit latency from 150 to 40 ms (<strong>3.8× faster</strong>) and <strong>doubling per-GPU QPS</strong>.",
        "Built a custom inference framework for large-scale beam search (~1,000 beams) in generative-recall LRMs.",
        "Implemented FP8 quantization for LRM training and inference, enabling a <strong>30% increase in serving QPS</strong> while maintaining business metrics."
      ]
    },
    {
      period: "Feb 2022 - Dec 2022",
      role: "Machine Learning Algorithm Engineer Intern",
      company: "PayPal",
      location: "Singapore",
      current: false,
      detailsHtml: [
        "Drove zero-/few-shot learning research for unseen image and text classes, needing only ~10 samples per new class.",
        "Integrated an entity extraction pipeline into the eKYC document identification service."
      ]
    },
    {
      period: "Feb 2021 - Aug 2021",
      role: "Software Engineer Intern",
      company: "Cialfo",
      location: "Singapore",
      current: false,
      detailsHtml: []
    }
  ],
  skills: [
    {
      category: "Programming",
      items: ["Python", "Java", "C++"]
    },
    {
      category: "ML & Systems",
      items: ["PyTorch", "DeepSpeed", "vLLM", "HuggingFace", "Hadoop", "Spark"]
    },
    {
      category: "Tooling & Writing",
      items: ["Git", "LaTeX", "Markdown"]
    }
  ],
  languages: [
    { name: "Chinese", level: "Native, Bilingual" },
    { name: "English", level: "Native, Bilingual" }
  ]
};
