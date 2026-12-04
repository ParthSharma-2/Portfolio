export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  shortTag: string;
  summary: string;
  metrics: ProjectMetric[];
  stack: string[];
  archLight: string;
  archDark: string;
  liveScreenshot?: string;
  liveUrl?: string;
  repoUrl: string;
  problem: string;
  tradeoffs: {
    decision: string;
    rationale: string;
  }[];
  results: string[];
}

export const PROOF_STRIP = [
  { value: "577 ms", label: "Voice RAG Latency" },
  { value: "1.2 GB", label: "VRAM QLoRA Pipeline" },
  { value: "96.7%", label: "XAI Intrusion Accuracy (IEEE)" },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "voicerag",
    title: "VoiceRAG-Telephony",
    shortTag: "Real-Time Voice AI",
    summary:
      "Full-duplex multilingual voice agent (EN/ES/HI/FR) over Twilio and browser audio built for real-time conversational retrieval.",
    metrics: [
      { label: "Median Latency", value: "577 ms" },
      { label: "Top-1 Retrieval", value: "94%" },
      { label: "LLM Throughput", value: "300+ tok/s" },
    ],
    stack: [
      "Pipecat",
      "FastAPI",
      "Qdrant",
      "Deepgram",
      "ElevenLabs",
      "Gemini 1.5 Flash",
      "Groq",
    ],
    archLight: "/projects/voicerag-arch-light.webp",
    archDark: "/projects/voicerag-arch-dark.webp",
    repoUrl: "https://github.com/ParthSharma-2/VoiceRAG-Telephony",
    problem:
      "Traditional telephony voice bots suffer from multi-second turn delays, lack mid-utterance barge-in handling, and require expensive per-language translation pipelines for multilingual callers.",
    tradeoffs: [
      {
        decision: "Streaming WebSocket audio frames via Pipecat + Silero VAD",
        rationale:
          "Eliminates turn-end buffering delays and immediately flushes TTS playback on caller barge-in, keeping median mouth-to-ear latency at 577 ms.",
      },
      {
        decision: "Shared 384-dim MiniLM-L12-v2 embedding space in Qdrant",
        rationale:
          "Maps English, Spanish, Hindi, and French caller queries directly onto English FAQ vectors without an intermediate translation hop.",
      },
      {
        decision: "Groq LPU inference paired with streaming ElevenLabs TTS",
        rationale:
          "Streams tokens at 300+ tok/s into chunked speech synthesis so the caller hears the first syllable before full generation completes.",
      },
    ],
    results: [
      "577 ms median mouth-to-ear response latency across live PSTN and WebSocket audio streams.",
      "94% top-1 semantic retrieval hit rate across multilingual telecom support queries.",
      "Zero-cost cross-lingual alignment across EN, ES, HI, and FR over a single English knowledge base.",
    ],
  },
  {
    id: "autoqlora",
    title: "LoRA-Orchestrator (AutoQLoRA)",
    shortTag: "Edge LLM Fine-Tuning",
    summary:
      "Automated 4-bit NF4 QLoRA fine-tuning and CI/CD deployment pipeline for compact edge-ready language models (SmolLM2-135M).",
    metrics: [
      { label: "Loss Convergence", value: "2.82 -> 1.14" },
      { label: "Peak VRAM", value: "1.2 GB" },
      { label: "CPU Inference", value: "<40 ms/tok" },
    ],
    stack: ["PyTorch", "Modal", "GitHub Actions", "Weights & Biases"],
    archLight: "/projects/autoqlora-arch-light.webp",
    archDark: "/projects/autoqlora-arch-dark.webp",
    repoUrl: "https://github.com/ParthSharma-2/LoRA-Orchestrator",
    problem:
      "Cloud fine-tuning jobs frequently fail silently due to malformed EOS tokens, dtype mismatches on Turing GPUs, or unverified gradient flow—wasting GPU compute.",
    tradeoffs: [
      {
        decision: "Mandatory local pre-flight gates (EOS check + single-batch overfit)",
        rationale:
          "Blocks cloud GPU dispatch unless a single batch collapses loss deterministically, catching silent tokenization or label-masking bugs locally.",
      },
      {
        decision: "NF4 4-bit quantization with FP16 compute & FP32 LoRA adapters",
        rationale:
          "Prevents BFloat16 kernel faults and AMP GradScaler errors on Tesla T4 GPUs while holding peak training VRAM to 1.2 GB.",
      },
      {
        decision: "Automated merge_and_unload() weight fusion to Hugging Face Hub",
        rationale:
          "Produces standalone 16-bit safetensors (<270 MB memory footprint) capable of <40 ms/token inference on consumer CPUs.",
      },
    ],
    results: [
      "Training loss reduced from 2.82 to 1.14 on OpenAssistant Guanaco with verified gradient stability.",
      "1.2 GB peak VRAM footprint during 4-bit QLoRA training on Modal serverless T4 GPUs.",
      "Published fused standalone weights to Hugging Face (CodeSynth/smollm2-135m-guanaco) with <40 ms/token CPU inference.",
    ],
  },
  {
    id: "finsight",
    title: "Finsight-AI",
    shortTag: "Multi-Agent RAG",
    summary:
      "Production multi-agent financial research system orchestrating retrieval, synthesis, and evaluation.",
    metrics: [
      { label: "RAGAS Faithfulness", value: "1.00" },
      { label: "Context Precision", value: "1.00" },
      { label: "Avg Query Latency", value: "1.18 s" },
    ],
    stack: [
      "LangGraph",
      "FastAPI",
      "ChromaDB",
      "SQLite",
      "React/Vite",
      "AWS EC2",
    ],
    archLight: "/projects/finsight-arch-light.webp",
    archDark: "/projects/finsight-arch-dark.webp",
    liveScreenshot: "/projects/finsight-live.webp",
    liveUrl: "https://finsightai.space",
    repoUrl: "https://github.com/ParthSharma-2/Finsight-AI",
    problem:
      "Single-prompt financial assistants hallucinate balance-sheet figures and conflate live market quotes with static annual filings.",
    tradeoffs: [
      {
        decision: "Role-isolated LangGraph agents (Market, Valuation, Risk, Synthesis)",
        rationale:
          "Separates live yFinance quote lookups, SQLite fundamental ratios, and ChromaDB filing retrieval before Groq GPT-OSS-120B synthesis.",
      },
      {
        decision: "Pinpoint page-level citation grounding in ChromaDB",
        rationale:
          "Enforces strict source attribution for every financial claim, eliminating unsupported numerical extrapolation.",
      },
      {
        decision: "Split Edge/Compute topology (Vercel UI + AWS EC2 Nginx/Uvicorn)",
        rationale:
          "Keeps interactive React 18 terminal delivery on Vercel Edge while running stateful LangGraph execution on dedicated EC2.",
      },
    ],
    results: [
      "1.00 RAGAS faithfulness and 1.00 context precision (98.58% composite score) across corporate filing benchmarks.",
      "1.18 s average end-to-end query latency across live equity analysis and document RAG.",
      "Deployed in production at finsightai.space with SSL-terminated API backend at api.finsightai.space.",
    ],
  },
  {
    id: "churniq",
    title: "ChurnIQ (ml-inference-platform)",
    shortTag: "Production ML Serving",
    summary:
      "Production-hardened ML inference platform with real-time SHAP explainability, async workers, and observability.",
    metrics: [
      { label: "ROC-AUC", value: "0.84" },
      { label: "Pytest Suites", value: "44" },
      { label: "Rate Limiting", value: "Redis" },
    ],
    stack: [
      "FastAPI",
      "PostgreSQL",
      "Celery",
      "Redis",
      "Docker Compose",
      "MLflow",
      "Prometheus",
    ],
    archLight: "/projects/churniq-arch-light.webp",
    archDark: "/projects/churniq-arch-dark.webp",
    repoUrl: "https://github.com/ParthSharma-2/Customer-Churn-Prediction-using-ML",
    problem:
      "Raw binary churn classifiers optimize for accuracy at a 0.50 threshold, missing high-value at-risk customers and offering no actionable feature attribution to retention teams.",
    tradeoffs: [
      {
        decision: "Business-aligned probability threshold tuning (0.50 -> 0.40)",
        rationale:
          "Raises churn-class recall from 0.54 to 0.63 without degrading precision, capturing 32 additional at-risk accounts in validation.",
      },
      {
        decision: "Per-prediction SHAP explainability alongside Gradient Boosting",
        rationale:
          "Surfaces top churn drivers (tenure, contract type, monthly charges) per customer for targeted retention playbooks.",
      },
      {
        decision: "Decoupled FastAPI + Celery/Redis + Prometheus observability stack",
        rationale:
          "Protects inference endpoints with Redis rate limiting while offloading batch scoring and tracking model telemetry via MLflow.",
      },
    ],
    results: [
      "0.84 ROC-AUC (0.845 tuned Gradient Boosting) with 0.63 churn-class recall after threshold optimization.",
      "44 automated pytest suites validating inference contracts, preprocessing parity, and API health.",
      "Containerized multi-service deployment with PostgreSQL, Celery workers, Redis, MLflow, and Prometheus.",
    ],
  },
  {
    id: "options-engine",
    title: "Algorithmic Options Execution Engine",
    shortTag: "Quantitative Systems",
    summary:
      "Event-driven BTC ATM Short Straddle options strategy backtested over derivative option chains and mark price streams.",
    metrics: [
      { label: "Execution Mode", value: "Event-Driven" },
      { label: "Risk Controls", value: "1% SL / 2% TP" },
      { label: "Simulation", value: "BacktestEngine" },
    ],
    stack: ["NautilusTrader", "Python", "Quantitative Risk Modeling"],
    archLight: "/projects/options-engine-arch-light.webp",
    archDark: "/projects/options-engine-arch-dark.webp",
    repoUrl: "https://github.com/ParthSharma-2/BTC-Options-Straddle",
    problem:
      "Executing multi-leg crypto options straddles requires deterministic ATM strike discovery, synchronized dual-leg fills, and continuous mark-to-market risk monitoring.",
    tradeoffs: [
      {
        decision: "Unified TradingNode & BacktestEngine strategy interface",
        rationale:
          "Runs identical ShortStraddleStrategy logic against live Bybit Testnet WebSockets and deterministic offline simulated order books.",
      },
      {
        decision: "Continuous on_quote_tick() MtM monitoring with reduce_only exits",
        rationale:
          "Enforces automated 1.0% underlying stop-loss and 2.0% theta-decay take-profit flattening both Call and Put legs simultaneously.",
      },
    ],
    results: [
      "Automated discovery of nearest-expiry ATM BTC Call and Put contracts from live linear reference feeds.",
      "Full order lifecycle tracking (accepted -> filled -> position opened/flattened) with realized PnL accounting.",
      "Zero-credential offline simulation mode reproducing entry, MtM quote tracking, and automated SL/TP exits.",
    ],
  },
];

export interface ResearchCredentialItem {
  category: string;
  title: string;
  detail: string;
  metric?: string;
}

export const RESEARCH_CREDENTIALS: ResearchCredentialItem[] = [
  {
    category: "Research (2026)",
    title: "IEEE-Submitted Paper: SHADE — Self-Healing Autonomous Defense Engine",
    detail:
      "Decentralized explainable AI cyber intrusion defense pipeline with automated remediation.",
    metric: "96.70% Accuracy",
  },
  {
    category: "Quant Competition",
    title: "WorldQuant BRAIN International Quant Championship",
    detail:
      "Registered competitor building and simulating quantitative financial alphas.",
  },
  {
    category: "Education",
    title: "B.Tech in Computer Science & Engineering (Cloud Computing & Automation)",
    detail: "VIT Bhopal University — Class of 2026.",
  },
  {
    category: "Certifications",
    title: "Applied Machine Learning in Python · IBM Data Analytics · Google AI Essentials",
    detail: "University of Michigan, IBM, and Google.",
  },
];

export const STACK_GROUPS = [
  {
    domain: "ML & Inference",
    items: "PyTorch · QLoRA / PEFT · Scikit-learn · SHAP · MLflow · RAGAS",
  },
  {
    domain: "Agents & Voice",
    items: "LangGraph · Pipecat · Qdrant · ChromaDB · Deepgram · ElevenLabs · Groq",
  },
  {
    domain: "Systems & Infra",
    items: "FastAPI · PostgreSQL · Redis · Celery · Docker · AWS EC2 · Prometheus",
  },
  {
    domain: "Frontend & Quant",
    items: "Next.js · TypeScript · React 18 · Tailwind CSS · NautilusTrader",
  },
];
