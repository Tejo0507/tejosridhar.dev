// Every fact on the site lives here, with its source noted.
// Sources: resume PDF, LinkedIn profile, GitHub READMEs.
// Kambaa: role, place and dates only.

export const person = {
  name: "Tejo Sridhar M V S",
  short: "Tejo",
  role: "AI/ML Engineer",
  city: "Chennai, India",
  email: "tejosridhar.mvs@gmail.com",
  resume: "/Tejo_Sridhar_Resume.pdf",
  links: {
    github: "https://github.com/Tejo0507",
    linkedin: "https://www.linkedin.com/in/tejosridhar",
    instagram: "https://www.instagram.com/me.tejo/",
    leetcode: "https://leetcode.com/u/Tejo0507",
  },
};


export const stats = [
  { value: 9.05, decimals: 2, label: "CGPA · B.Tech CSE (AI & ML)" },
  { value: 22, decimals: 0, label: "public repositories" },
  { value: 2208, decimals: 0, label: "GitHub contributions, past year" },
  { value: 1, decimals: 0, label: "package shipped to PyPI" },
];

export const languages = [
  { name: "Telugu", level: "native" },
  { name: "Tamil", level: "native" },
  { name: "English", level: "professional" },
  { name: "Hindi", level: "working" },
];

export const stack = [
  { group: "Languages", items: ["Python", "SQL", "Java", "TypeScript"] },
  { group: "LLMs & agents", items: ["LangChain", "LangGraph", "LlamaIndex", "RAG", "Multi-agent systems", "Ollama", "Hugging Face", "Whisper"] },
  { group: "ML", items: ["PyTorch", "scikit-learn", "YOLOv8", "NLP", "Federated learning", "Z3 SMT"] },
  { group: "Data", items: ["PostgreSQL", "PGVector", "SQLite", "MySQL"] },
  { group: "Ship", items: ["FastAPI", "Docker", "Azure", "GitHub Actions", "Pytest", "Vercel"] },
];

export type Project = {
  id: string;
  name: string;
  kind: string;
  year: string;
  line: string;
  tags: string[];
  details: string[];
  links: { label: string; href: string }[];
  weight: number; // how much "attention" the row gets in the index (0–1)
};

export const morphism = {
  name: "Morphism Engine",
  tagline: "The CLI that proves its work.",
  pitch:
    "Make broken CLI data pipes work again. Morphism spots schema mismatches between pipeline stages, has a local LLM propose a fix, and runs that fix only after Z3 has verified it.",
  facts: [
    { k: "v3.1.0", v: "on PyPI, MIT licence" },
    { k: "~13 ms", v: "warm run from the SHA-256 SQLite cache, vs ~36 ms cold (50 trials)" },
    { k: "0.013", v: "drift from ground truth on corrupted data, vs 0.678 for a raw pipe" },
    { k: "100+", v: "automated tests" },
  ],
  built: [
    "Async DAG runtime with runtime schema inference and parallel fan-out",
    "LLM synthesis through Ollama, fully local",
    "AST sandbox checks, then a Z3 SMT gate before anything executes",
    "Textual TUI with live DAG view, plus a classic REPL",
  ],
  links: [
    { label: "GitHub", href: "https://github.com/Tejo0507/morphism-engine" },
    { label: "PyPI", href: "https://pypi.org/project/morphism-engine/" },
  ],
};

export const cairn = {
  name: "CairnLM + tombstone-kv",
  status: "coming soon",
  line:
    "Transformers trained for bounded-error KV-cache eviction and recall on consumer GPUs.",
  how: [
    "When a KV-cache block is evicted, tombstone-kv keeps a tiny record of it: a tombstone.",
    "From that record it computes a guaranteed bound on the attention error, every decode step, and pages back only the blocks the bound flags.",
    "CairnLM is a small transformer trained from scratch so those bounds stay tight.",
  ],
  results: [
    { k: "+0.012", v: "ΔNLL with top-10% recall, vs +0.017 for SnapKV at the same GPU memory (Qwen2.5-0.5B, 4K)" },
    { k: "0", v: "bound violations in every audit" },
    { k: "8K", v: "full-cache greedy output reproduced at 1% tolerance" },
  ],
  video: "/media/cairnlm.mp4",
};

export const projects: Project[] = [
  {
    id: "securederm",
    name: "SecureDerm AI",
    kind: "Federated learning",
    year: "2026",
    line: "Hospitals train a wound classifier together. No raw image ever leaves a hospital.",
    tags: ["PyTorch", "Opacus", "FastAPI", "Next.js"],
    details: [
      "Each hospital fine-tunes a ResNet18 (10 wound classes) locally with differential privacy.",
      "Only noised weights reach the FedAvg aggregator.",
      "FastAPI backend and Next.js frontend with auth, batch prediction and rate limiting.",
      "290 Pytest tests running in GitHub Actions CI.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/Tejo0507/securederm-ai" }],
    weight: 0.92,
  },
  {
    id: "neuralrag",
    name: "NeuralRAG",
    kind: "Trainable retrieval",
    year: "2026",
    line: "RAG where the index itself learns: neural routing, product quantization, joint training.",
    tags: ["PyTorch", "Sentence-Transformers", "T5 / BART", "BEIR"],
    details: [
      "Bi-encoder retriever plus a neural index with sparsemax routing and product quantization.",
      "Trained with InfoNCE contrastive loss and joint retrieval-generation objectives.",
      "BEIR experiment pipeline: Recall@k, MRR@k and Exact Match, with experiment tracking.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/Tejo0507/NeuralRAG-TrainableIndex" }],
    weight: 0.84,
  },
  {
    id: "hallucina",
    name: "Hallucina",
    kind: "Generative models",
    year: "2026",
    line: "Neural art, and the strange behaviour between a prompt and an image.",
    tags: ["Diffusion", "Activations", "Embeddings"],
    details: [
      "Generation, prompt enhancement and adversarial generation in one system.",
      "Hallucination analysis, activation extraction and embedding visualisation.",
      "Built to look inside the black box, not just use it.",
    ],
    links: [
      { label: "Live", href: "https://hallucina.vercel.app" },
      { label: "GitHub", href: "https://github.com/Tejo0507/Hallucina" },
    ],
    weight: 0.7,
  },
  {
    id: "is95",
    name: "IS-95 Signal Explorer",
    kind: "Wireless systems",
    year: "2026",
    line: "An interactive lab for CDMA: spreading codes, logical channels, channel allocation.",
    tags: ["TypeScript", "Signals", "CDMA"],
    details: [
      "Explore IS-95 radio specifications and Walsh spreading codes.",
      "Visualise logical channels and physical channel allocation.",
    ],
    links: [
      { label: "Live", href: "https://is95-signal-explorer.vercel.app" },
      { label: "GitHub", href: "https://github.com/Tejo0507/is95-signal-explorer" },
    ],
    weight: 0.5,
  },
];

export type Paper = {
  id: string;
  short: string;
  title: string;
  venue: string;
  status: "in progress" | "completed";
  question: string;
  setup: string[];
  result: string[];
  href?: string;
};

// Order matters: this is the order of the tabs.
export const papers: Paper[] = [
  {
    id: "nla",
    short: "Answer-Stable Tail",
    title: "Answer-Stable Tail: do natural-language autoencoders know when a model is done thinking?",
    venue: "Independent study · 2026",
    status: "completed",
    question:
      "Models keep writing after their answer has settled. Which signal tells you best when it's safe to stop: reading the activations as text (an NLA), or cheaper signals?",
    setup: [
      "Qwen2.5-7B-Instruct, layer 20, 400 fresh GSM8K and MATH problems",
      "Compared against answer convergence, a correctness probe and semantic entropy at matched token budget",
    ],
    result: [
      "Cheap signals are enough to stop early.",
      "A rule using only prefix length beat the NLA readout by 0.025.",
      "A probe on the same activation captures almost all of the signal; the explanation text adds 0.00002 AUC on top.",
    ],
    href: "https://github.com/Tejo0507/NLAutoencoders-AnswerStableTail",
  },
  {
    id: "tfm",
    short: "TFM-XAI stability",
    title: "Shapley explanations of tabular foundation models depend on the context sample",
    venue: "Independent study · 2026",
    status: "completed",
    question:
      "TabPFN and TabICL predict by conditioning on sampled rows. If only those rows change, how much does the explanation change?",
    setup: ["16 OpenML datasets, 4 models, contexts of 128 to 1024 rows", "5,598 runs, with ground-truth Shapley values on synthetic data"],
    result: [
      "Averaging four contexts raises rank agreement (τ) by 0.16 to 0.19.",
      "Context variance is 6 to 250 times model-seed variance.",
      "Two contexts name the same top feature only 63 to 65% of the time.",
    ],
    href: "https://github.com/Tejo0507/tfm-xai-stability",
  },
  {
    id: "quantdiag",
    short: "QuantDiag",
    title: "QuantDiag: Diagnosing and Localizing Reasoning Failures in Quantized LLMs",
    venue: "UROP, SRMIST · Sep 2026 –",
    status: "in progress",
    question:
      "When a 4-bit model gets a reasoning problem wrong, can we compare its chain of thought with the full-precision model's and point to the components responsible? And does restoring precision there actually fix it?",
    setup: [
      "DeepSeek-R1-Distill-Qwen-7B, GPTQ and AWQ at 4-bit",
      "GSM8K, MATH-500, GPQA-Diamond, with MMLU as a knowledge control",
      "Causal test: restore precision in the flagged components, re-evaluate",
    ],
    result: [
      "Literature survey done: 50 papers checked against their primary sources.",
      "Both quantization pipelines run on a 6 GB laptop GPU. Experiments come next.",
    ],
  },
  {
    id: "cairn",
    short: "CairnLM",
    title: "CairnLM + tombstone-kv: bounded-error KV-cache eviction and recall",
    venue: "Independent study · 2026",
    status: "in progress",
    question:
      "Can a model evict KV-cache blocks to fit consumer GPUs, with a guaranteed bound on the attention error, and page back only the blocks that bound flags?",
    setup: [
      "tombstone-kv keeps a tiny record (a tombstone) of every evicted block and bounds the attention error each decode step",
      "CairnLM, a small transformer trained from scratch so those bounds stay tight",
      "Qwen2.5-0.5B at 4K context, compared with SnapKV at the same GPU memory",
    ],
    result: [
      "+0.012 ΔNLL with top-10% recall, vs +0.017 for SnapKV.",
      "0 bound violations in every audit.",
      "Full-cache greedy output reproduced at 8K, at 1% tolerance.",
    ],
  },
];

export type Step = { when: string; title: string; org: string; note?: string; current?: boolean };

// Work experience, oldest first.
export const path: Step[] = [
  { when: "Dec 2025 – Feb 2026", title: "AI Developer Intern", org: "Kambaa Inc, Coimbatore", note: "On-site internship." },
  { when: "Mar 2026 –", title: "Author and maintainer", org: "Morphism Engine", note: "Open source, published on PyPI.", current: true },
  { when: "Sep 2026 –", title: "Researcher, UROP", org: "SRMIST", note: "Quantization of large language models (QuantDiag).", current: true },
];

export const education: Step[] = [
  { when: "Aug 2024 – 2028", title: "B.Tech, CSE (AI & ML)", org: "SRM Institute of Science and Technology", note: "CGPA 9.05 / 10" },
];

// Activities: listed, not featured.
export const activities = [
  { name: "Microsoft Learn Student Ambassadors, SRM", role: "Ex-technical team member" },
  { name: "TEDxSRMIST", role: "Ex-sponsorship team member" },
  { name: "Placfv's, SRM placement student team", role: "Ex-corporate volunteer" },
  { name: "Cricket", role: "Plays regularly" },
  { name: "Chess", role: "Plays regularly" },
  { name: "Games", role: "Plays for fun" },
];

export const certs = [
  { name: "Azure MLOps Engineer Associate", by: "Microsoft", when: "Nov 2026", primary: true },
  { name: "CS205: Building with Artificial Intelligence", by: "Saylor University", when: "Feb 2025" },
  { name: "API Fundamentals Student Expert", by: "Postman", when: "Nov 2024" },
];

