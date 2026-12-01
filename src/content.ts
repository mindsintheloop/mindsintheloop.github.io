export const SITE = {
  name: "mindsintheloop",
  domain: "mindsintheloop.dev",
  url: "https://mindsintheloop.dev",
  email: "hello@mindsintheloop.dev",
  tagline: "AI engineers who keep humans in the loop",
}

export const NAV = [
  { href: "#engage", label: "How we engage" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#journey", label: "Idea to production" },
  { href: "#sectors", label: "Sectors" },
  { href: "#faq", label: "FAQ" },
]

export const SECTOR_STRIP = [
  "Government & Smart Cities",
  "Banking & Financial Services",
  "Energy & Utilities",
  "Healthcare",
  "Telecommunications",
  "Aviation & Logistics",
  "Real Estate & Infrastructure",
  "Education",
  "Retail & Consumer",
]

export const PROMISES = [
  { title: "Engineers. Only engineers.", text: "No account layers, no bench of generalists. You speak directly to the people writing the code." },
  { title: "Works in your time zone", text: "Remote-first engineers who overlap with your working hours and adapt to how your team communicates." },
  { title: "Production, not demos", text: "Every engagement is measured by what reaches real users safely — not by slide decks." },
  { title: "Knowledge stays with you", text: "Documented decisions, paired sessions and clean handovers so your team owns what we build." },
]

export const MODES = [
  {
    id: "embedded",
    kicker: "Mode 01",
    title: "Embedded with your team",
    summary:
      "Our engineers join your squads, sit in your rituals and work alongside your hiring managers and tech leads as if they were on payroll.",
    points: [
      "Work inside your repos, tools, sprints and security controls",
      "Help your hiring team define roles, assess candidates and onboard new hires",
      "Pair with in-house engineers to lift skills across the team",
      "Scale up or down as your permanent headcount grows",
    ],
  },
  {
    id: "independent",
    kicker: "Mode 02",
    title: "Independent delivery",
    summary:
      "Hand us a clearly framed outcome. A self-directed engineer or small squad owns it end-to-end and reports progress against agreed milestones.",
    points: [
      "Scoped milestones with demos you can see every week",
      "Architecture, build, testing and deployment owned by us",
      "Ideal when internal teams are at capacity or still being hired",
      "Full documentation and walkthrough at handover",
    ],
  },
  {
    id: "build-transfer",
    kicker: "Mode 03",
    title: "Build, then transfer",
    summary:
      "Start independently, then fold the system and the know-how into your organisation — ideal when you want lasting in-house capability.",
    points: [
      "We ship the first version while your team is assembled",
      "Structured knowledge transfer to your own engineers",
      "Runbooks, architecture records and recorded walkthroughs",
      "Gradual step-back once your team runs it confidently",
    ],
  },
]

export type Capability = {
  icon: string
  title: string
  text: string
  featured?: boolean
  tags?: string[]
}

export const CAPABILITIES: Capability[] = [
  {
    icon: "plug",
    title: "Model Context Protocol (MCP)",
    text:
      "Give AI assistants governed access to your internal systems, data and tools. We design, build and secure MCP servers and clients so models can act on real context — with permissions, logging and approval steps you control.",
    featured: true,
    tags: ["MCP servers", "Tool access control", "Audit trails"],
  },
  {
    icon: "sliders",
    title: "LLM Fine-tuning & Customisation",
    text:
      "Adapt open and commercial models to your domain, terminology and tone — in any language. From dataset curation and evaluation to efficient fine-tuning and distillation into smaller models you can host privately.",
    featured: true,
    tags: ["Domain adaptation", "Multilingual", "Private models"],
  },
  {
    icon: "refresh",
    title: "Application Modernisation",
    text:
      "Move legacy platforms onto modern, cloud-ready architecture without stopping the business. We untangle monoliths, expose clean APIs and make older systems ready to plug into AI.",
    featured: true,
    tags: ["Re-platforming", "API-first", "Cloud-native"],
  },
  {
    icon: "sparkles",
    title: "AI Product Engineering",
    text: "Turn a promising idea into a feature people use daily — copilots, smart search, document understanding and intelligent workflows inside your products.",
  },
  {
    icon: "bot",
    title: "Agentic Automation",
    text: "Agents that plan, call tools and finish multi-step work, with human checkpoints placed exactly where judgement matters.",
  },
  {
    icon: "library",
    title: "Knowledge & Retrieval Systems",
    text: "Answers grounded in your own policies, records and documents — with citations, access rules and freshness built in.",
  },
  {
    icon: "languages",
    title: "Multilingual Language AI",
    text: "Experiences that work across languages, scripts and dialects — including right-to-left languages — across text and voice.",
  },
  {
    icon: "shield",
    title: "Evaluation, Safety & Governance",
    text: "Measurable quality gates, red-teaming, guardrails and audit-ready records aligned with AI regulations and data-protection laws in the markets you operate in.",
  },
  {
    icon: "server",
    title: "Sovereign & Private Deployment",
    text: "Run AI in-country, on-premises or in your private cloud — with open-weight models where data must never leave your boundary.",
  },
  {
    icon: "database",
    title: "Data Engineering for AI",
    text: "Clean, governed data pipelines and evaluation datasets — the unglamorous foundation every reliable AI system depends on.",
  },
  {
    icon: "activity",
    title: "AI Platform & LLMOps",
    text: "Pipelines, observability, cost controls and release processes that keep AI systems reliable long after launch day.",
  },
]

export const JOURNEY = [
  { step: "01", title: "Frame", text: "Workshop the problem, the users and the value. Agree what success looks like and which data is in play." },
  { step: "02", title: "Prove", text: "A working prototype on real (or representative) data within weeks, so decisions are based on evidence." },
  { step: "03", title: "Harden", text: "Evaluation suites, security review, integration with your systems and the human checkpoints that matter." },
  { step: "04", title: "Launch", text: "Deploy into your environment — cloud, in-country or on-premises — with monitoring from the first request." },
  { step: "05", title: "Sustain", text: "Measure, improve and retrain as usage grows, then hand over cleanly to the team that will own it." },
]

export const SECTORS = {
  public: {
    title: "Government & public sector",
    intro:
      "Ministries, authorities and government-owned entities pursuing digital and AI agendas need partners who understand sovereignty, accountability and scale.",
    points: [
      "Multilingual citizen and employee assistants",
      "Policy, regulation and document intelligence",
      "In-country and on-premises AI deployment",
      "Modernising long-standing government platforms",
      "Knowledge transfer to in-house engineering teams",
    ],
  },
  private: {
    title: "Enterprises & scale-ups",
    intro:
      "Banks, energy majors, telcos, developers and fast-growing startups that want AI in real workflows — not just in pilots.",
    points: [
      "Customer service and operations copilots",
      "Risk, compliance and onboarding automation",
      "Field, asset and maintenance intelligence",
      "Internal knowledge search across departments",
      "Extra engineering capacity while you hire",
    ],
  },
}

export const FAQS = [
  {
    q: "What is mindsintheloop?",
    a: "mindsintheloop (mindsintheloop.dev) is an engineering services company that provides experienced AI and software engineers to organisations around the world. Our engineers either work inside your existing team or deliver a defined outcome independently, helping you take AI ideas from concept to production.",
  },
  {
    q: "What does “minds in the loop” mean?",
    a: "It comes from “human in the loop” — the principle that people stay involved in how AI systems are designed, reviewed and operated. Our engineers are the minds in your loop: they build AI that is useful, measurable and accountable, with human judgement placed where it matters.",
  },
  {
    q: "Do you only provide engineers?",
    a: "Yes. We deliberately focus on engineers — the people who design, build, test and ship software and AI systems. That keeps conversations technical, decisions fast and accountability clear.",
  },
  {
    q: "Can your engineers work together with our hiring team?",
    a: "Yes. In embedded engagements our engineers join your squads and also support your hiring team — helping define roles, run technical assessments and onboard new hires — so you grow permanent capability rather than depending on outside help.",
  },
  {
    q: "Can your engineers work independently?",
    a: "Yes. For independent delivery we agree a scoped outcome and milestones, and our engineer or squad owns architecture, build, testing and deployment, with weekly demos and full documentation at handover.",
  },
  {
    q: "Which regions and sectors do you work with?",
    a: "We work with both public-sector and private-sector organisations worldwide, including North America, Europe, the Middle East, Africa and Asia-Pacific. Our engineers are remote-first and overlap with your working hours. We are comfortable working within government security requirements, procurement processes and data-residency expectations.",
  },
  {
    q: "Can AI systems be deployed in-country or on-premises?",
    a: "Yes. We design for sovereign and private deployment — in-country cloud regions, on-premises infrastructure or private cloud — and use open-weight models when sensitive data must stay inside your boundary.",
  },
  {
    q: "What is the Model Context Protocol (MCP) and how do you use it?",
    a: "The Model Context Protocol is an open standard for connecting AI models to tools, data sources and applications. We build MCP servers and clients that give AI assistants controlled access to your internal systems, with authentication, permission scopes, logging and human approval steps.",
  },
  {
    q: "When should we fine-tune an LLM instead of using retrieval?",
    a: "Retrieval is usually best when answers depend on facts in your documents that change often. Fine-tuning helps when you need a model to adopt a specific style, terminology, output format or dialect, or when you want a smaller, cheaper model to match a larger one on a narrow task. Many production systems combine both, and we help you decide using evaluations rather than guesswork.",
  },
  {
    q: "Can you modernise our legacy applications?",
    a: "Yes. Application modernisation is a core skill: we re-platform legacy systems, break monoliths into maintainable services, introduce APIs and move workloads to modern cloud or private infrastructure — often as the foundation for adding AI features.",
  },
  {
    q: "Do you build multilingual AI solutions?",
    a: "Yes. We build multilingual experiences — including right-to-left languages such as Arabic — with dialect-aware language understanding, document processing and evaluation sets that reflect how your users actually write and speak.",
  },
  {
    q: "How quickly can an engineer start?",
    a: "After a short scoping conversation we propose engineers matched to your stack and goals. Start dates depend on your onboarding and security requirements, and we work to have engineers contributing as early as possible.",
  },
]
