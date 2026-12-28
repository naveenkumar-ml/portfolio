export interface SocialLinks {
  linkedin: string | null;
  github: string | null;
  portfolio: string | null;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: "code" | "sparkles" | "layers" | "workflow" | "server" | "database" | "cloud" | "wrench";
  skills: string[];
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  featured: boolean;
  summary: string;
  problem: string;
  approach: string;
  features: string[];
  stack: string[];
  architecture: {
    caption: string;
    nodes: { id: string; label: string; detail: string; group: "input" | "core" | "tool" | "output" }[];
    edges: string[];
  };
  githubUrl: string | null;
  liveDemoUrl: string | null;
  screenshotPath: string | null;
  highlights: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location?: string;
  type: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  university: string;
  period: string;
  score?: string;
  focus?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  dateLabel: string;
  dateValue: string;
  fileUrl: string | null;
  fileType: "pdf" | "image" | null;
  credentialNote: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  summary: string;
}

export interface LearningItem {
  id: string;
  title: string;
  category: string;
  status: "current" | "future";
  summary: string;
  tags: string[];
}

export const SITE_CONFIG = {
  name: "Naveenkumar Adanapattu",
  shortName: "Naveenkumar",
  roleLine: "AI Engineer | Generative AI Developer | Agentic AI Developer",
  heroSubtitle: "AI Engineer · Generative AI · Agentic AI",
  heroIntro:
    "I build intelligent applications using Python, Machine Learning, Large Language Models, Retrieval-Augmented Generation, and Agentic AI workflows. I enjoy transforming complex problems into practical AI-powered solutions.",
  aboutBio:
    "I am an aspiring AI Engineer with a strong foundation in Python, Machine Learning, Generative AI, and Agentic AI. I have hands-on experience developing applications using LLMs, RAG architectures, LangGraph, and FastAPI. My interests include building intelligent systems, multi-agent workflows, repository-aware AI applications, and scalable backend services. I continuously explore emerging AI technologies and work on practical projects to strengthen my engineering skills.",
  resumePath: "/resume/Naveenkumar_Adanapattu_Resume.pdf",
  resumeAvailable: true,
  seoTitle: "Naveenkumar Adanapattu — AI Engineer & Agentic AI Developer",
  seoDescription:
    "Portfolio of Naveenkumar Adanapattu, an AI Engineer based in Bangalore, India specializing in Generative AI, Retrieval-Augmented Generation (RAG), LangGraph, and full-stack AI applications.",
  // Replace with your live domain once deployed (e.g. "https://naveenkumar.dev")
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;

export const SOCIAL_LINKS: SocialLinks = {
  linkedin: "https://www.linkedin.com/in/naveenkumar-adanapattu/",
  github: "https://github.com/naveenkumar-ml",
  portfolio: null,
  email: "naveenkumaradanapattu@gmail.com",
  phone: "+91 9010708269",
  phoneHref: "tel:+919010708269",
  location: "Bangalore, India",
};

export const AREAS_OF_INTEREST: string[] = [
  "Artificial Intelligence",
  "Machine Learning",
  "Generative AI",
  "Large Language Models",
  "Retrieval-Augmented Generation",
  "Agentic AI",
  "Multi-Agent Systems",
  "AI Application Development",
];

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    description: "Core language for AI engineering, backend APIs, and data workflows.",
    icon: "code",
    skills: ["Python"],
  },
  {
    id: "genai",
    title: "Generative AI & LLMs",
    description: "Prompt design, foundation models, and inference provider integrations.",
    icon: "sparkles",
    skills: [
      "Large Language Models",
      "Prompt Engineering",
      "Hugging Face Transformers",
      "Groq API",
      "OpenAI API",
      "Gemini API",
    ],
  },
  {
    id: "rag",
    title: "Retrieval-Augmented Generation",
    description: "Grounding model outputs with semantic indexing and vector search.",
    icon: "layers",
    skills: [
      "LangChain",
      "Embeddings",
      "Semantic Search",
      "Vector Databases",
      "ChromaDB",
      "pgvector",
    ],
  },
  {
    id: "agentic",
    title: "Agentic AI",
    description: "Stateful graphs, tool invocation, and coordinated multi-agent flows.",
    icon: "workflow",
    skills: [
      "LangGraph",
      "AI Agents",
      "Multi-Agent Systems",
      "Tool Calling",
      "Agentic Workflows",
    ],
  },
  {
    id: "backend",
    title: "Backend & Web Development",
    description: "Type-safe APIs and responsive web interfaces for AI applications.",
    icon: "server",
    skills: ["FastAPI", "Pydantic", "Next.js", "React"],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Relational storage and managed Postgres backends.",
    icon: "database",
    skills: ["PostgreSQL", "MySQL", "Supabase"],
  },
  {
    id: "deployment",
    title: "Deployment",
    description: "Containerized execution and modern cloud hosting.",
    icon: "cloud",
    skills: ["Docker", "Vercel", "Render"],
  },
  {
    id: "tools",
    title: "Development Tools",
    description: "Version control, experimentation, and everyday engineering environment.",
    icon: "wrench",
    skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "nebuela-gpt",
    index: "01",
    title: "Nebuela GPT",
    subtitle: "Agentic RAG Research Assistant",
    category: "Agentic AI · RAG",
    featured: true,
    summary:
      "Developed an agentic research assistant using an 11-node LangGraph workflow for question planning and multi-source information retrieval.",
    problem:
      "Standard single-pass RAG pipelines frequently return incomplete or ungrounded answers when a query requires synthesizing private documents, live web context, and structured records.",
    approach:
      "Designed an orchestrated 11-node LangGraph.js state machine that plans sub-questions, retrieves across uploaded documents (PDF, DOCX, TXT), Tavily web search, and structured PostgreSQL/pgvector data, grades retrieved evidence, rewrites weak queries with retry loops, and validates citations before synthesizing the final response.",
    features: [
      "Multi-source information retrieval across documents, web, and structured storage",
      "PDF, DOCX, and TXT document ingestion and processing",
      "Live web search integration using Tavily",
      "Structured database retrieval backed by PostgreSQL and pgvector",
      "Evidence grading and adaptive query rewriting",
      "Automatic retrieval retry mechanisms when context is insufficient",
      "Citation validation to trace claims back to retrieved sources",
      "Multi-turn conversational memory with persistent threads",
      "Interactive execution trace showing node-by-node workflow decisions",
      "Baseline RAG vs Agentic RAG evaluation dashboard",
      "Supabase authentication with strict user-level data isolation",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "LangGraph.js",
      "Groq",
      "Tavily",
      "Supabase",
      "PostgreSQL",
      "pgvector",
    ],
    architecture: {
      caption: "Conceptual workflow of the 11-node LangGraph.js research pipeline",
      nodes: [
        { id: "n1", label: "Plan", detail: "Query decomposition", group: "input" },
        { id: "n2", label: "Retrieve", detail: "pgvector · Tavily · DB", group: "tool" },
        { id: "n3", label: "Grade & Rewrite", detail: "Evidence check + retry", group: "core" },
        { id: "n4", label: "Synthesize & Cite", detail: "Validated response", group: "output" },
      ],
      edges: [
        "Routes user query + conversation memory into planning",
        "Fans out across PDF/DOCX/TXT vectors, web, and SQL",
        "Loops back with rewritten queries if evidence is weak",
        "Validates citations and records execution trace",
      ],
    },
    githubUrl: "https://github.com/naveenkumar-ml/Nebuela-GPT",
    liveDemoUrl: "https://nebuela-gpt.vercel.app/",
    screenshotPath: null,
    highlights: [
      { label: "Orchestration", value: "11-Node LangGraph" },
      { label: "Retrieval", value: "Docs + Web + SQL" },
      { label: "Security", value: "User-Level Isolation" },
    ],
  },
  {
    slug: "devpilot-ai",
    index: "02",
    title: "DevPilot AI",
    subtitle: "Repository-Aware AI Engineering Workspace",
    category: "Multi-Agent Systems · Full-Stack",
    featured: true,
    summary:
      "Built a full-stack AI workspace supporting GitHub repository imports, code reviews, debugging, security analysis, and documentation generation.",
    problem:
      "Generic chat assistants lack full repository context and safe execution boundaries, making them unreliable for systematic code reviews, bug triage, security checks, and verifiable patch suggestions.",
    approach:
      "Architected a Next.js + FastAPI workspace coordinated by LangGraph supervisor and specialist workflows. Developers import repositories via GitHub or ZIP, run targeted specialist analyses with human-in-the-loop patch proposals, and execute Python tests inside isolated Docker containers with strict user-level data isolation.",
    features: [
      "GitHub repository and ZIP file imports for workspace indexing",
      "Repository-aware code analysis across project structure and modules",
      "AI-powered code review highlighting maintainability and logic issues",
      "Bug detection and guided debugging assistance",
      "Security analysis focused on common vulnerabilities and risks",
      "Automated technical documentation generation",
      "LangGraph supervisor and specialist multi-agent workflows",
      "Human-in-the-loop code patch proposals requiring developer approval",
      "Secure user-level data isolation via Supabase",
      "Isolated Docker-based Python test execution environment",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "LangGraph",
      "Groq",
      "Supabase",
      "Docker",
    ],
    architecture: {
      caption: "Supervisor-specialist multi-agent architecture with isolated execution",
      nodes: [
        { id: "d1", label: "Repo Import", detail: "GitHub / ZIP", group: "input" },
        { id: "d2", label: "Supervisor", detail: "LangGraph Router", group: "core" },
        { id: "d3", label: "Specialists", detail: "Review · Debug · Sec", group: "tool" },
        { id: "d4", label: "Docker Sandbox", detail: "Tests & Patch Review", group: "output" },
      ],
      edges: [
        "Indexes codebase into user-scoped workspace",
        "Supervisor delegates task to specialist graph",
        "Produces review findings, docs, or proposed diff",
        "Runs Python tests in isolated Docker before approval",
      ],
    },
    githubUrl: "https://github.com/naveenkumar-ml/Dev_AI_Agent_for_Github",
    liveDemoUrl: "https://devpilot-ai-ecru.vercel.app/",
    screenshotPath: null,
    highlights: [
      { label: "Agents", value: "Supervisor + Specialists" },
      { label: "Execution", value: "Docker Sandbox" },
      { label: "Control", value: "Human-in-the-Loop" },
    ],
  },
  {
    slug: "sightframe",
    index: "03",
    title: "SightFrame",
    subtitle: "Real-Time Object Detection Web Application",
    category: "Computer Vision · PyTorch",
    featured: false,
    summary:
      "Developed a real-time object detection application supporting webcam streams, uploaded videos, and image inference.",
    problem:
      "Testing and inspecting object detection thresholds, class filters, and tracking behavior across different media sources typically requires repetitive scripting.",
    approach:
      "Built an interactive Streamlit application powered by PyTorch, TorchVision, YOLO26, and OpenCV that unifies live webcam streams, uploaded video files, and still image inference behind configurable detection parameters and side-by-side comparison views.",
    features: [
      "Real-time webcam object detection",
      "Uploaded image and video inference pipelines",
      "YOLO26 model integration with PyTorch and TorchVision",
      "Configurable confidence and IoU thresholds",
      "Class-level filtering for focused inspection",
      "Object tracking across consecutive video frames",
      "Original and annotated image comparison view",
      "OpenCV-based video frame processing",
    ],
    stack: [
      "Python",
      "PyTorch",
      "TorchVision",
      "YOLO26",
      "OpenCV",
      "Streamlit",
    ],
    architecture: {
      caption: "Configurable computer vision inference and tracking pipeline",
      nodes: [
        { id: "s1", label: "Media Input", detail: "Webcam · Video · Image", group: "input" },
        { id: "s2", label: "OpenCV Prep", detail: "Frame Decoding", group: "tool" },
        { id: "s3", label: "YOLO26 Engine", detail: "Conf · IoU · Tracking", group: "core" },
        { id: "s4", label: "Annotated View", detail: "Compare & Filter", group: "output" },
      ],
      edges: [
        "Accepts live camera feed or uploaded media",
        "Preprocesses frames via OpenCV",
        "Runs PyTorch/YOLO26 detection with class filters",
        "Renders original vs annotated comparison in Streamlit",
      ],
    },
    githubUrl: "https://github.com/naveenkumar-ml/YOLO-Object-Detection",
    liveDemoUrl: null,
    screenshotPath: null,
    highlights: [
      { label: "Model", value: "YOLO26" },
      { label: "Inputs", value: "Webcam · Video · Image" },
      { label: "Controls", value: "Conf · IoU · Class Filter" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "codealpha",
    role: "Python & Machine Learning Intern",
    company: "CodeAlpha",
    duration: "December 2025 – January 2026",
    type: "Internship",
    responsibilities: [
      "Developed and trained machine learning models using Python and Scikit-learn for classification and prediction tasks.",
      "Applied feature engineering and exploratory data analysis.",
      "Performed data preprocessing, cleaning, model evaluation, testing, and debugging.",
    ],
    technologies: ["Python", "Scikit-learn", "EDA", "Feature Engineering"],
  },
  {
    id: "sattva-fullstack",
    role: "Python Full Stack Development Intern",
    company: "Sattva Infotech",
    duration: "January 2024 – May 2024",
    type: "Internship",
    responsibilities: [
      "Built backend features and REST APIs using Python and Django.",
      "Worked with Django ORM and databases to manage data flow.",
      "Applied debugging, testing, and version control practices across the software development lifecycle.",
    ],
    technologies: ["Python", "Django", "REST APIs", "Django ORM", "Git"],
  },
  {
    id: "sattva-data",
    role: "Data Analyst Intern",
    company: "Sattva Infotech",
    duration: "August 2023 – September 2023",
    type: "Internship",
    responsibilities: [
      "Built interactive Power BI dashboards.",
      "Performed data cleaning and transformation.",
      "Contributed to data analytics projects using Power BI.",
    ],
    technologies: ["Power BI", "Data Cleaning", "Data Transformation", "Analytics"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    institution: "Rayalaseema Institute of Information and Management Sciences",
    university: "Sri Venkateswara University",
    period: "2024 – 2026",
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "SDHR Degree & PG College",
    university: "Sri Venkateswara University",
    period: "2021 – 2024",
    score: "CGPA: 8.2 / 10",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "sattva-powerbi",
    title: "Data Analyst – Power BI Internship Certificate",
    issuer: "Sattva Infotech",
    dateLabel: "Duration",
    dateValue: "August 01, 2023 – September 15, 2023",
    fileUrl: "/certificates/sattva-data-analyst-powerbi.jpg",
    fileType: "image",
    credentialNote: "Intern ID: SIT-2023-0351",
  },
  {
    id: "sattva-python",
    title: "Python Full Stack Development Internship Certificate",
    issuer: "Sattva Infotech",
    dateLabel: "Duration",
    dateValue: "January 29, 2024 – May 31, 2024",
    fileUrl: "/certificates/sattva-python-fullstack.jpg",
    fileType: "image",
    credentialNote: "Intern ID: SIT-2024-1984",
  },
  {
    id: "ms-ml",
    title: "Introduction to Machine Learning Concepts",
    issuer: "Microsoft Learn",
    dateLabel: "Date",
    dateValue: "July 21, 2026",
    fileUrl: "/certificates/microsoft-ml-concepts.png",
    fileType: "image",
    credentialNote: "Microsoft Learn achievement certificate.",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "python-debugging-prize",
    title: "First Prize Winner – Python Error Debugging Technical Competition",
    category: "Technical Competition",
    summary:
      "Recognized for diagnosing and resolving Python bugs accurately under competitive time constraints.",
  },
];

export const LEARNING_ROADMAP: LearningItem[] = [
  {
    id: "google-adk",
    title: "Google ADK (Agent Development Kit)",
    category: "Multi-Agent Framework",
    status: "current",
    summary:
      "Building modular, tool-using AI agents and multi-agent pipelines using Google's Agent Development Kit with Gemini models.",
    tags: ["Google ADK", "Gemini", "Agent Orchestration", "Tool Use"],
  },
  {
    id: "autogen",
    title: "AutoGen",
    category: "Multi-Agent Framework",
    status: "current",
    summary:
      "Exploring Microsoft AutoGen for conversational multi-agent collaboration, code execution loops, and human-in-the-loop workflows.",
    tags: ["AutoGen", "Multi-Agent Chat", "Human-in-the-Loop"],
  },
  {
    id: "crewai",
    title: "CrewAI",
    category: "Multi-Agent Framework",
    status: "current",
    summary:
      "Designing role-based agent teams with structured tasks, delegation, memory, and sequential/hierarchical execution flows.",
    tags: ["CrewAI", "Role-Based Agents", "Task Delegation"],
  },
  {
    id: "mcp",
    title: "Model Context Protocol (MCP)",
    category: "Advanced AI Integration",
    status: "future",
    summary:
      "Standardizing how AI agents securely connect to external tools, databases, repositories, and enterprise APIs.",
    tags: ["MCP", "Tool Servers", "Secure Context"],
  },
  {
    id: "llm-evals",
    title: "LLM Evaluation & Observability",
    category: "Quality & Reliability",
    status: "future",
    summary:
      "Systematic RAG and agent evaluation, hallucination checks, automated regression suites, and production tracing.",
    tags: ["Ragas", "LangSmith", "OpenTelemetry", "Evals"],
  },
  {
    id: "graphrag",
    title: "Advanced RAG & GraphRAG",
    category: "Retrieval Architecture",
    status: "future",
    summary:
      "Combining dense vector search, BM25 hybrid retrieval, reranking, and knowledge graphs for deeper multi-hop reasoning.",
    tags: ["Hybrid Search", "Rerankers", "GraphRAG"],
  },
  {
    id: "finetuning",
    title: "Fine-Tuning & Model Adaptation",
    category: "Applied ML",
    status: "future",
    summary:
      "Adapting open-weight LLMs for domain-specific tasks using parameter-efficient fine-tuning and structured instruction datasets.",
    tags: ["LoRA", "QLoRA", "PEFT", "Hugging Face"],
  },
  {
    id: "guardrails",
    title: "AI Safety, Security & Guardrails",
    category: "Trustworthy AI",
    status: "future",
    summary:
      "Defending LLM applications against prompt injection, data leakage, and unreliable outputs with validation layers.",
    tags: ["Prompt Injection Defense", "Structured Outputs", "PII Redaction"],
  },
  {
    id: "llmops",
    title: "LLMOps & Scalable Inference",
    category: "Production Engineering",
    status: "future",
    summary:
      "Optimizing latency and cost with quantization, semantic caching, batching, and containerized model serving.",
    tags: ["vLLM", "Quantization", "Semantic Caching", "CI/CD"],
  },
];
