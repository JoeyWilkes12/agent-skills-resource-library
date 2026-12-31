export type GuideCatalogEntry = {
  contentTopics: readonly string[];
  featured?: boolean;
  href: string;
  image?: {
    alt: string;
    src: string;
  };
  summary: string;
  title: string;
};

/**
 * The index's editorial catalog lives here so its display and search metadata
 * stay in one place. contentTopics are short, content-derived phrases rather
 * than a dump of each article; they make the index searchable while keeping
 * the static client bundle focused.
 */
export const guideCatalog: readonly GuideCatalogEntry[] = [
  {
    contentTopics: [
      "Langfuse Skill Management",
      "Langfuse CLI beta",
      "Local Codex security review",
      "Credential handling and host precedence",
      "Skill upload selection",
      "Organization AI data-use opt-out",
      "AI Data Use for Product/Service Improvement",
      "Immutable versions and mutable labels",
      "langfuse-skills.lock.json",
      "SkillSpector static coverage",
      "Scoped pilot and recovery",
    ],
    href: "/guides/langfuse-cli-beta-security-review",
    title: "Langfuse CLI beta: security review",
    summary:
      "Review the Langfuse CLI beta’s file, credential, and update controls, with scoped findings, scanner limitations, and evidence for a constrained pilot.",
  },
  {
    contentTopics: [
      "Rating methodology",
      "What the number means",
      "Five equally weighted criteria",
      "Relevance",
      "Actionability",
      "Source traceability",
      "Verification support",
      "Boundaries and limitations",
      "Per-resource assessment ledger",
      "How to interpret and change a rating",
    ],
    href: "/guides/resource-ratings",
    title: "How this library rates resources",
    summary:
      "How each resource earns its score out of five, the evidence behind all 71 ratings, and how a rating gets changed.",
  },
  {
    contentTopics: [
      "Skillselion", "MCP skill loading", "Unverified skills", "Prompt injection",
      "Skill security lifecycle", "Impeccable", "skills.sh audits",
      "Gen Agent Trust Hub", "Socket warning", "Snyk", "Commit pinning",
      "Most-used commit", "Dependencies and remote references", "Rollback",
    ],
    href: "/guides/skill-security-over-time",
    image: {
      alt: "Pinned skill dossiers connected by a branching thread and rollback path",
      src: "/guides/skill-security-over-time.png",
    },
    title: "Skill security over time",
    summary: "Assess MCP-loaded skills, match audits to exact versions, and keep a practical record of updates, permissions, testing, and rollback.",
  },
  {
    contentTopics: [
      "AI evals",
      "Product evaluations",
      "Start with half an hour of reading",
      "Worked example: an agent that cancels orders",
      "Turn what you read into checks",
      "Pick a starting skill",
      "What the security review found",
      "Hamel Husain",
      "Shreya Shankar",
      "Human trace review",
      "Error discovery",
      "LLM judges",
      "Held-out human labels",
      "Code checks",
      "Synthetic test data",
      "RAG grounding",
      "SkillSpector",
      "skills.sh security audits",
    ],
    href: "/guides/ai-evals-short-guide",
    title: "AI evals: read your traces first",
    summary:
      "Run a first eval in half an hour, with a worked example. Then choose among nine open-source evals skills and see what a security review of them found.",
  },
  {
    contentTopics: [
      "A quick win is a beginning",
      "Professional use creates more handoffs",
      "Where variability enters",
      "Computer science makes conditions repeatable",
      "Data science turns use into evidence",
      "Agentic execution adds useful moving parts",
      "Rigor should match the promise",
      "Trustworthy scale",
      "Prompt variability",
      "Nondeterministic output",
      "Model and provider differences",
      "Memory and runtime complexity",
      "Production-grade reliability",
    ],
    featured: true,
    href: "/guides/spectrum-of-skill-sophistication",
    image: {
      alt: "Illustration of agentic AI skill development as a tightrope",
      src: "/guides/spectrum-of-skill-sophistication.jpeg",
    },
    summary: "A spectrum of speed, variability, rigor, and operational maturity.",
    title: "Spectrum of skill sophistication",
  },
  {
    contentTopics: [
      "Literature review",
      "SkillsBench",
      "Agents often miss the right skill",
      "Personalized skills",
      "Task-matched guidance",
      "Retrieval and context",
      "Plugins and tools",
      "Plugin packaging",
      "Decide whether to add a skill",
      "Test it on your own work",
      "What these studies leave open",
      "Memory and tool-use studies",
      "MCP and plugin standards",
      "Security and cost",
    ],
    href: "/guides/skills-plugins-impact",
    title: "What the research says about agent skills and plugins",
    summary:
      "Skills help most when someone has already matched them to the task. A literature review of the measured gains, the failures and what nobody has tested yet.",
  },
  {
    contentTopics: [
      "Purpose of this guide",
      "What exactly is a skill",
      "Skills, tools, plugins, MCP, RAG, and memory",
      "Business value and fit",
      "Design, reliability, and evaluation",
      "Nondeterministic model outputs",
      "Testing a skill",
      "Security, privacy, and governance",
      "Third-party skill approval",
      "Role-based pressure test",
      "Twenty-minute presentation readiness check",
    ],
    href: "/guides/enterprise-agent-skills-presenter-readiness",
    title: "Enterprise training on skills for AI agents: presenter readiness questions",
    summary:
      "A presenter-facing question bank for preparing a clear, credible 20-minute enterprise introduction to agent skills.",
  },
  {
    contentTopics: [
      "The central idea",
      "The seven levers of agentic performance",
      "Purpose, intelligence, and guidance",
      "Grounding, action, and execution",
      "Assurance and observability",
      "The trust boundary",
      "Eval-driven optimization loop",
      "Measuring the contribution of a Skill",
      "Harness, runtime, and environment",
    ],
    href: "/guides/skills-in-the-agentic-performance-system",
    title: "Skills in the agentic performance system",
    summary:
      "A seven-lever framework for seeing Skills alongside models, data, tools, harnesses, software, evaluation, and trust.",
  },
  {
    contentTopics: [
      "Generative flexibility",
      "Nondeterminism as a system property",
      "Four levels of reproducibility",
      "Repeated-run reliability",
      "Variability budgets",
      "Skills and deterministic scripts",
      "Guardrails and evals",
      "Vendor-risk review example",
      "Constraint violation rates",
      "Accountable human judgment",
    ],
    href: "/guides/controlled-variation-agent-nondeterminism",
    title: "Controlled variation: the capability and control problem of AI agents",
    summary:
      "Why agent flexibility creates both novel problem-solving value and reliability risk—and how Skills, scripts, guardrails, and evals control the tradeoff.",
  },
  {
    contentTopics: [
      "How to use this library",
      "A twelve-resource starting shelf",
      "Agentic AI Foundation and the Linux Foundation",
      "Anthropic, OpenAI, Google, and Microsoft",
      "Research papers and benchmarks",
      "O'Reilly Radar",
      "Independent trust and lifecycle baselines",
      "Reading paths for different audiences",
      "Citation hygiene",
    ],
    href: "/guides/agentic-performance-source-library",
    title: "Agentic performance source library",
    summary:
      "An annotated, source-labeled reading map spanning AAIF, major providers, research papers, and O'Reilly Radar.",
  },
  {
    contentTopics: [
      "Use AI as an editor",
      "A practical editing loop",
      "Authenticity and voice",
      "Patterns worth watching",
      "Four skills, reviewed",
      "Humanizer by blader",
      "Humanizer Skill by Aboudjem",
      "NVIDIA SkillSpector",
      "Static SkillSpector evidence",
      "Prompt injection and profile loading",
      "Test safely before installation",
      "A reusable editor brief",
    ],
    href: "/guides/writing-without-the-ai-sheen",
    title: "Writing without the AI sheen",
    summary:
      "A practical authenticity-first editing workflow, with static safety evidence for four community writing skills.",
  },
  {
    contentTopics: [
      "Ming-Image-0.1",
      "Design layer",
      "Ming layers",
      "Ling UI design",
      "ling-ui-design",
      "image-to-editable-ppt",
      "Editable PowerPoint",
      "Image references",
      "Replit Design",
      "Claude Design",
      "Opus 5.5 Motion",
      "Hugging Face demo",
      "OpenRouter image models",
      "SkillSpector snapshot review",
      "skills.sh security evidence",
      "Writing without the AI sheen",
    ],
    href: "/guides/ming-design-layer-and-editable-design",
    title: "From images to editable design",
    summary:
      "Compare Ming layers, Ling UI, and editable PowerPoint workflows, with scoped security evidence and a practical path from images to editable design.",
  },
  {
    contentTopics: [
      "Start with the trust boundary",
      "Data movement and cloud API access",
      "Primary documentation",
      "Least privilege and approved endpoints",
      "A quick decision test",
      "Scan, then still make a judgment",
      "Internal governed workflows",
    ],
    href: "/guides/when-not-to-use-a-skill",
    title: "When not to use a skill",
    summary:
      "A decision guide for choosing primary documentation or a governed internal workflow instead of a third-party agent skill.",
  },
  {
    contentTopics: [
      "Treat the candidate as untrusted",
      "Check sources in order",
      "Provenance and complete contents",
      "Permissions and dependencies",
      "Security and reliability gates",
      "Will it update automatically",
      "Evidence-backed decision",
      "Confidence gates",
    ],
    href: "/guides/so-you-found-a-skill-checklist",
    title: "So you found a skill: pre-install confidence checklist",
    summary:
      "A source-backed checklist for reviewing a skill's provenance, behavior, dependencies, permissions, reliability, and update path before installation.",
  },
  {
    contentTopics: [
      "An early gate, not a safety certificate",
      "Three-stage decision path",
      "Preliminary static scan",
      "Additional LLM semantic assessment",
      "Exact artifact in two passes",
      "Completeness before the score",
      "Score as triage",
      "Enterprise decision",
      "Presentation and training sources",
    ],
    href: "/guides/skillspector-enterprise-training",
    title: "NVIDIA SkillSpector enterprise training guide",
    summary:
      "A practical guide to screening an agent skill before installation and turning scanner output into a defensible human decision.",
  },
  {
    contentTopics: [
      "UI/UX Pro Max",
      "What it's good for, and when to use something else",
      "Anthropic frontend-design",
      "Impeccable",
      "NVIDIA SkillSpector",
      "Six add-ons, scored from 0 to 83",
      "Shared credential files",
      "Gemini",
      "OWASP prompt-injection patterns",
      "Scoped semantic review",
      "An outside model agreed, from a summary",
      "If you still want the design catalog",
    ],
    href: "/guides/reviewing-ui-ux-pro-max-with-skillspector",
    title: "Why we didn't install UI/UX Pro Max",
    summary:
      "Why a seven-skill design bundle wasn't installed in August 2026: what six static scans flagged, what held up on a closer read, and a narrower way to use it.",
  },
  {
    contentTopics: [
      "The fourteen-skill map",
      "What each category does",
      "Static scan at a glance",
      "Per-skill results and JSON evidence",
      "How to read the findings",
      "Archived ChatGPT thread",
      "Commit-pinned review",
      "NVIDIA SkillSpector",
      "Sources and audit files",
    ],
    href: "/guides/obra-superpowers-skillspector-review",
    title: "Obra Superpowers: 14 skills and a SkillSpector review",
    summary:
      "A commit-pinned map of Obra's 14-skill workflow, with per-skill static findings, JSON evidence, and the archived research thread that started the review.",
  },
  {
    contentTopics: [
      "The 37-skill map",
      "Security review",
      "Engineering skills",
      "Productivity, misc, and beta",
      "Community feedback",
      "Compared with Superpowers",
      "NVIDIA SkillSpector",
      "Adopt selectively",
      "Skill-by-skill static evidence",
    ],
    href: "/guides/matt-pocock-skills-skillspector-review",
    title: "Matt Pocock’s Skills for Real Engineers: all 37 reviewed",
    summary:
      "A commit-pinned, skill-by-skill review of Matt Pocock’s modular engineering collection, with SkillSpector evidence, community feedback, and a direct comparison to Obra Superpowers.",
  },
  {
    contentTopics: [
      "A reusable operating procedure",
      "Frontmatter makes the workflow discoverable",
      "Ordered behavior",
      "Implicit activation",
      "NVIDIA SkillSpector",
      "Safety boundaries",
      "Codex skill anatomy",
      "Skill-authoring checklist",
    ],
    href: "/guides/skillspector-skill-demo",
    title: "What an agent skill looks like: SkillSpector Review",
    summary:
      "An annotated walkthrough of a real Codex skill that turns a security policy into a discoverable, reusable workflow.",
  },
  {
    contentTopics: [
      "SkillSpector Review v2",
      "Layered pre-install security gate",
      "skills.sh registry evidence",
      "Gen Agent Trust Hub Socket and Snyk",
      "Exact artifact and immutable commit",
      "Static analysis before semantic review",
      "OWASP prompt-injection triage",
      "Local Codex semantic review",
      "OpenRouter authorization boundary",
      "Independent semantic audit",
      "Semantic adjudication",
      "Targeted second opinion",
      "Security evidence coverage",
    ],
    href: "/guides/skillspector-skill-demo-v2",
    title: "SkillSpector Review v2: a layered pre-install gate",
    summary:
      "A walkthrough of the current global skill: registry evidence, exact-artifact static analysis, OWASP triage, and authorization-aware semantic review.",
  },
  {
    contentTopics: [
      "skills.sh security audits",
      "Gen Agent Trust Hub",
      "Socket",
      "Snyk",
      "Direct skills.sh URL",
      "Unlisted third-party skill",
      "Audit freshness",
      "Registry evidence",
      "Downloadable Codex skill",
    ],
    href: "/guides/vercel-skills-sh-security-check",
    title: "skills.sh Security Check: collect three audit reports",
    summary:
      "Download a Codex skill that finds the current Gen Agent Trust Hub, Socket, and Snyk evidence for a third-party skill without installing it first.",
  },
  {
    contentTopics: [
      "Optimization loop",
      "Skill definition becomes trainable text",
      "Developer experience",
      "Evaluator and evaluation layer",
      "Research maturity",
      "Total cost",
      "Authority boundary",
      "Agentic self-service",
      "Measured adoption decision",
    ],
    href: "/guides/microsoft-skillopt-third-party-snapshot",
    title: "Microsoft SkillOpt: third-party developer snapshot",
    summary:
      "An independent developer review of SkillOpt's maturity, operating costs, security boundaries, and fit for governed self-service skills.",
  },
  {
    contentTopics: [
      "Headroom context compression",
      "RTK comparison",
      "Completed-task cost",
      "Independent benchmarks",
      "SkillSpector static review",
      "skills.sh security audits",
      "Prompt injection",
      "Cache-aware pricing",
    ],
    href: "/guides/headroom-context-compression-evidence",
    title: "Headroom: effectiveness and security evidence",
    summary:
      "Compare Headroom's token claims with third-party coding-agent tests, a scoped SkillSpector review, and the separate skills.sh community-skill audits.",
  },
  {
    contentTopics: [
      "JetBrains benchmark",
      "Terse agent narration",
      "Advertised 65% token saving",
      "Measured 8.5% saving",
      "Results that generalize",
      "Enterprise FinOps takeaway",
      "Defensible pilot",
    ],
    href: "/guides/jetbrains-caveman-token-benchmark",
    title: "JetBrains tests Caveman: real token savings",
    summary:
      "A reading guide to JetBrains' paired benchmark of terse agent narration, where the advertised 65% saving became 8.5% on real coding-agent work.",
  },
  {
    contentTopics: [
      "rtk command-output compression",
      "60–90% token claim",
      "Token counter and agent bill",
      "What the paired runs measured",
      "What rtk's makers say",
      "Six other tests repeated their runs",
      "Newer versions can reach more than the shell",
      "Why the tool's own counter disagreed",
      "Test a compression tool before you roll it out",
      "What this test doesn't cover",
    ],
    href: "/guides/jetbrains-rtk-token-benchmark",
    title: "rtk compresses output, but rarely lowers the bill",
    summary:
      "JetBrains ran a token-saving hook on 86 agent tasks. It reported 96 million tokens saved while the cost went up. Includes rtk's reply and six other tests.",
  },
  {
    contentTopics: [
      "Ponytail minimal-code guidance",
      "54% code reduction claim",
      "What JetBrains tested",
      "Results and limits",
      "Over-building",
      "Preserve the guardrails",
      "Defensible pilot",
    ],
    href: "/guides/jetbrains-ponytail-code-benchmark",
    title: "JetBrains tests Ponytail: measured minimal code",
    summary:
      "A reading guide to JetBrains' Ponytail benchmark, where minimal-code guidance cut emitted code and cost most on over-built tasks.",
  },
  {
    contentTopics: [
      "About this verbatim edition",
      "Publisher-hosted original PDF",
      "Three routes through the PDF",
      "Planning and design",
      "Testing and iteration",
      "Distribution and sharing",
      "Patterns and troubleshooting",
      "What to check against current docs",
      "Source attribution",
    ],
    href: "/guides/anthropics-complete-guide-for-building-skills-for-claude",
    title: "Anthropic’s Complete Guide For Building Skills For Claude [VERBATIM]",
    summary:
      "Anthropic’s own 33-page PDF on planning, writing, testing and sharing skills, unedited, with page links to the part you need.",
  },
];

export const featuredGuide = guideCatalog.find((guide) => guide.featured);
