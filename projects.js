// Add screenshots to public/projects/<slug>/ and list them in `images`,
// e.g. images: ["/projects/redisx/1.png", "/projects/redisx/2.png"]
// A button shows only when its value is filled in.
export const PROJECTS = [
  {
    slug: "redisx",
    date: "Jan – Feb 2026",
    title: "RedisX: Redis-compatible CLI and server",
    text: "A Redis-compatible in-memory store written from scratch in C++, with a multi-client TCP server, a working CLI and a RESP encoder/decoder.",
    features: [
      "Supports GET, SET, EXPIRE, lists and hashes",
      "Thread-safe access for multiple clients",
      "TTL expiry with lazy eviction",
      "Periodic persistence to disk",
    ],
    tags: ["C++", "TCP Sockets", "Multithreading", "RESP", "Linux"],
    images: ["https://opengraph.githubassets.com/1/RiteshSharmaop/redis"],
    github: "https://github.com/RiteshSharmaop/redis",
    live: "",
    architecture: {
      image: "",
      flow: ["CLI client", "Multi-client TCP server", "RESP encoder/decoder", "In-memory store", "Disk persistence"],
    },
  },
  {
    slug: "hexahub",
    date: "Aug – Oct 2025",
    title: "HexaHub AI Workspaces: multi-user IDE with AI",
    text: "A collaborative IDE where several people write and run code together, with AI help built in.",
    features: [
      "7 users with under 100ms latency over WebSockets and Redis Pub/Sub",
      "Code runs in isolated Docker containers",
      "OpenAI, Gemini, Claude, LLaMA and DeepSeek orchestrated to cut hallucinations",
      "Tiered plans powered by Stripe",
    ],
    tags: ["React", "Node.js", "MongoDB", "Redis", "Socket.io", "Docker", "Stripe"],
    images: [
      "https://raw.githubusercontent.com/RiteshSharmaop/IDE-/main/codeEditor%20SystemDesign.png",
      "https://raw.githubusercontent.com/RiteshSharmaop/IDE-/main/compilation%20SystemDesign.png",
    ],
    github: "https://github.com/RiteshSharmaop/IDE-",
    live: "https://hexahub-mern.onrender.com",
    architecture: {
      image: "",
      flow: ["React editor", "Node.js and Socket.io server", "Redis Pub/Sub", "Docker code runners"],
    },
  },
  {
    slug: "secure-block",
    date: "Dec 2024",
    title: "Secure Block: AI-driven cyber complaint platform",
    text: "A cybercrime reporting platform that ranks complaints by severity so the urgent ones are handled first.",
    features: [
      "Ranks 200+ complaints by severity",
      "Random Forest classifier with 85% accuracy (low, moderate, high risk)",
      "Automated email alerts cut manual triage by 60%",
      "Classification time reduced from 12s to 6.8s",
    ],
    tags: ["React", "PHP", "Python", "Scikit-learn", "MySQL"],
    images: ["https://raw.githubusercontent.com/RiteshSharmaop/Secure-Block/master/images/Data_security_24.jpg"],
    github: "https://github.com/RiteshSharmaop/Secure-Block",
    live: "",
    architecture: {
      image: "",
      flow: ["React complaint form", "PHP backend and MySQL", "Python Random Forest classifier", "Email alerts"],
    },
  },
];
