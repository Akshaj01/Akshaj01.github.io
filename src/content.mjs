// Everything the site says lives here. The page (build.mjs) and the book's
// contents page (book/pages.mjs) both read it, so they can't drift apart.

export const PERSON = {
  name: "Akshaj Srirambhatla",
  site: "https://akshaj01.github.io",
  first: "Akshaj",
  last: "Srirambhatla",
  role: "AI Engineer",
  tagline: "Building AI systems and the infrastructure they run on.",
  focus: "AI systems and infrastructure",
  location: "San Diego, CA",
  region: "San Diego · California",
  email: "akshajsrirambhatla@gmail.com",
  github: "https://github.com/Akshaj01",
  githubLabel: "github.com/Akshaj01",
  linkedin: "https://www.linkedin.com/in/akshaj-srirambhatla",
  linkedinLabel: "linkedin.com/in/akshaj-srirambhatla",
  intro:
    "I build the data and retrieval systems behind AI agents: ETL pipelines, MCP servers, RAG services and the APIs other teams depend on. Before that I wrote real-time C for vehicle networks at Toyota.",
};

export const EXPERIENCE = [
  {
    company: "Western Digital",
    title: "Software Engineer",
    place: "San Jose, CA",
    dates: "Jul 2025 – Present",
    points: [
      "Built ETL pipelines feeding an internal AI agent’s MCP server, replacing manual MySQL analysis and reporting and eliminating 50+ analyst-hours of work a month.",
      "Own the REST API that exposes the pipeline’s data to a partner engineering team: schema design, query-plan tuning and ongoing support as their access patterns change.",
      "Containerized the MCP servers with Docker and deployed them to AWS EKS with rolling updates, keeping the agent available through releases.",
      "Built a retrieval-augmented pipeline on AWS Bedrock and S3 that generates analytical reports end to end, which were previously assembled by hand.",
      "Cut failure-investigation time by 90% with a Python trace-dump analyzer that surfaces critical events from system memory dumps, and automated integration and diagnostic runs to remove 20+ hours of manual validation a month.",
    ],
  },
  {
    company: "Toyota Motor North America",
    title: "Software Engineer Intern",
    place: "Plano, TX",
    dates: "Jun – Aug 2023",
    points: [
      "Built a fault-injection framework in C to stress-test real-time CAN bus resilience: an in-house test bench at roughly 75% lower bill-of-materials cost than commercial equipment.",
      "Developed modules that simulate concurrent data corruption on the bus to validate fail-safe recovery and measure recovery latency under peak load.",
      "Automated network-protocol validation suites covering adversarial edge cases, profiling response times across distributed vehicle components.",
    ],
  },
];

export const PROJECTS = [
  {
    name: "SEC GraphRAG",
    date: "Aug 2026 – Present",
    stack: ["Python", "FastAPI", "Neo4j", "PostgreSQL/pgvector", "Claude", "Instructor", "Docker"],
    link: "https://github.com/Akshaj01/sec-graph-rag",
    linkLabel: "Akshaj01/sec-graph-rag",
    points: [
      "Hybrid knowledge-graph + vector RAG over the 10-K filings of 10 companies. Claude with Instructor extracts a closed ontology (6 entity and 8 relationship types) into idempotent Neo4j writes, and the same chunks go into a pgvector HNSW index under a shared chunk ID.",
      "A Haiku router sends each question to the graph, the vectors or both. Graph lookups run only through allowlisted, parameterized Cypher templates, and an answer that cites a chunk outside its own retrieval is rejected and regenerated.",
      "A 44-question, hop-stratified benchmark graded by an LLM judge (held-out κ 0.84): one temperature-0 run scores hybrid 0.90 vs vector-only 0.87 (paired gap +0.026), with hop-2 hybrid at 1.00. Retrieve-only, both hit recall@5 0.84 and MRR 0.70; vector still leads recall@10 (0.94 vs 0.91).",
      "Both systems refuse all 12 out-of-scope questions, and a CI gate fails any commit that drops the saved hybrid recall@10 by more than two points.",
    ],
  },
  {
    name: "Gymbo",
    date: "Nov 2026 – Present",
    stack: ["Swift", "SwiftUI", "HealthKit", "iOS"],
    link: "https://apps.apple.com/us/app/gymbo-spin-lift-repeat/id6838581500",
    linkLabel: "Gymbo on the App Store",
    points: [
      "Native iPhone gym tracker, live on the App Store, built around a split wheel: each bubble is a day of a workout split (Push, Pull, Legs or a custom one), and the wheel turns to the next day after every workout.",
      "Logs machines by brand, each with its own history, prefills every set from last time so one tap logs it, and tracks weekly sets per muscle group against a 10–20 set target. Everything is stored on the phone, so it works offline with no login.",
      "Took it from prototype to App Store release on my own: a privacy manifest, read-only HealthKit bodyweight, anonymous opt-out usage stats, and a pass through App Review, then regular updates driven by friends using it at the gym.",
    ],
  },
  {
    name: "Autonomous Delivery System",
    date: "Sep 2023 – Jun 2024",
    stack: ["Python", "C++", "Multithreading"],
    points: [
      "Real-time computer-vision pipeline for physical marker detection with sub-second target acquisition, streaming telemetry over a serial interface.",
      "Control software built on inter-process communication and multithreading, driving low-latency state machines from perception output.",
      "Designed the integration layer between perception modules and the control loops, with lossless hand-off between vision tasks and execution.",
    ],
  },
];

export const SKILLS = [
  ["Languages", ["Python", "C++", "C", "SQL"]],
  ["Databases", ["PostgreSQL (pgvector)", "MySQL", "Neo4j"]],
  ["Frameworks", ["FastAPI", "Pydantic", "REST APIs", "PyTest"]],
  ["Cloud & tools", ["AWS (EKS, Bedrock, S3)", "Docker", "Kubernetes", "Git", "Linux", "CI/CD"]],
  ["AI systems", ["RAG", "Knowledge graphs", "Vector search (HNSW)", "MCP", "LLM structured outputs", "Evaluation harnesses"]],
];

export const EDUCATION = [
  {
    school: "California Polytechnic State University, San Luis Obispo",
    degree: "B.S. Computer Engineering",
    place: "San Luis Obispo, CA",
    dates: "Dec 2024",
  },
];

// The site's sections, in order. `page` is where each one starts in the book,
// so the contents page drawn in the intro matches the nav on the site.
export const SECTIONS = [
  { id: "experience", num: "01", title: "Experience", page: 1 },
  { id: "projects", num: "02", title: "Projects", page: 9 },
  { id: "skills", num: "03", title: "Skills", page: 17 },
  { id: "education", num: "04", title: "Education", page: 21 },
  { id: "contact", num: "05", title: "Contact", page: 23 },
];
