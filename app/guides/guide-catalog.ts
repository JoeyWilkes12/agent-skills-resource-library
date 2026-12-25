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
      "Rating criteria", "Five equally weighted criteria", "Relevance",
      "Actionability", "Source traceability", "Verification support",
      "Boundaries and limitations", "Per-resource assessment ledger",
      "Editorial usefulness", "Reassess a rating",
    ],
    href: "/guides/resource-ratings",
    title: "Resource library rating methodology",
    summary:
      "Understand the five usefulness criteria, inspect the evidence behind every resource's score, and learn how ratings are reassessed.",
  },
  {
    contentTopics: [
      "Skill security lifecycle",
      "Commit pinning",
      "What a pinned commit doesn't hold still",
      "Write a receipt for each approved version",
      "Decide again before an update goes live",
      "Skillselion",
      "MCP skill loading",
      "Unverified skills",
      "Prompt injection",
      "Impeccable",
      "skills.sh audits",
      "Gen Agent Trust Hub",
      "Socket and Snyk verdicts",
      "Rollback",
      "Skills CLI version pinning",
    ],
    href: "/guides/skill-security-over-time",
    image: {
      alt: "Pinned skill dossiers connected by a branching thread and rollback path",
      src: "/guides/skill-security-over-time.png",
    },
    title: "A skill review covers one version on one day",
    summary:
      "Files, downloads and web pages can all change after you approve a skill. How to pin what you reviewed, record what you checked and decide again when something moves.",
  },
  {
    contentTopics: [
      "AI evals",
      "Product evaluations",
      "Hamel Husain",
      "Shreya Shankar",
      "Human trace review",
      "Error discovery",
      "LLM judges",
      "Held-out human labels",
      "RAG grounding",
      "SkillSpector",
      "skills.sh security audits",
    ],
    href: "/guides/ai-evals-short-guide",
    title: "AI evals: a quick guide",
    summary:
      "Start with human trace review, choose practical evaluation checks, and inspect scoped security results for all nine evals-skills packages.",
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
      "Executive summary",
      "Skill, tool, and plugin",
      "Personalized Skills",
      "Task-matched guidance",
      "Retrieval and context",
      "Plugins and tools",
      "Capability gain is not packaging gain",
      "Evaluation design",
      "Product architecture",
      "Security and cost",
    ],
    href: "/guides/skills-plugins-impact",
    title: "Literature review of Skills Efficacy",
    summary:
      "A research synthesis on personalized Skills, task-matched guidance, retrieval, plugin packaging, cost, and security—with the full supporting notes.",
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
      "Six questions before you add a skill",
      "Primary documentation",
      "Hooks and permission rules",
      "CLAUDE.md and AGENTS.md",
      "Most skills in one test changed nothing measurable",
      "What to check in a third-party skill",
      "Shai-Hulud worm",
      "Data movement and cloud API access",
      "Internal governed workflows",
      "Scan, then still make a judgment",
    ],
    href: "/guides/when-not-to-use-a-skill",
    title: "When not to use a skill",
    summary:
      "Skills suit procedures you repeat. Six questions that point you to official documentation, a hook, a project rule or an internal workflow instead.",
  },
  {
    contentTopics: [
      "Four questions before the full list",
      "How a skill can run code by itself",
      "Use the checklist",
      "Where to find each answer",
      "Provenance and complete contents",
      "Permissions and dependencies",
      "Security and reliability gates",
      "What a clean scan leaves open",
      "Will it update automatically",
      "Evidence record",
      "Rollback plan",
    ],
    href: "/guides/so-you-found-a-skill-checklist",
    title: "So you found a skill: pre-install confidence checklist",
    summary:
      "Thirty-two checks to make before you install someone else's skill, starting with four safety questions. Includes a Markdown download.",
  },
  {
    contentTopics: [
      "NVIDIA SkillSpector",
      "When to choose SkillSpector, Cisco or Snyk",
      "What each pass can see",
      "Static scan and semantic review",
      "Decide where a skill's contents may go",
      "Scan the exact version you would install",
      "Read coverage before the score",
      "Why a low score can hide a high finding",
      "A decision path your team can adopt",
      "Run a short training session",
      "Training handout",
    ],
    href: "/guides/skillspector-enterprise-training",
    title: "How a team should read a SkillSpector scan",
    summary:
      "NVIDIA's scanner can answer SAFE while a high-severity finding is still open. A decision path your team can agree on in advance, plus a one-page training handout.",
  },
  {
    contentTopics: [
      "Review the complete target",
      "Screen every bundled skill",
      "OWASP prompt-injection patterns",
      "Scoped semantic review",
      "Interpret findings, not scores",
      "Constrained installation decision",
      "Static analysis",
    ],
    href: "/guides/reviewing-ui-ux-pro-max-with-skillspector",
    title: "Reviewing UI/UX Pro Max with NVIDIA SkillSpector",
    summary:
      "A case study in reviewing a skill bundle with static analysis, OWASP prompt-injection triage, and a scoped semantic second opinion before installation.",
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
      "Codex skill anatomy",
      "SKILL.md",
      "openai.yaml",
      "Where the folder goes in a project",
      "The name and description decide when it runs",
      "The body is a procedure in a fixed order",
      "Implicit activation",
      "Acting without being asked drew a finding",
      "The skill says where its permission ends",
      "Check your own skill against this one",
      "Codex CLI no longer lists descriptions for the model",
      "NVIDIA SkillSpector",
    ],
    href: "/guides/skillspector-skill-demo",
    title: "What's inside an agent skill",
    summary:
      "A real skill taken apart: the two files it needs, the description that decides when it runs, and the line that drew a scanner finding.",
  },
  {
    contentTopics: [
      "SkillSpector Review v2",
      "What each check adds",
      "skills.sh registry evidence",
      "Gen Agent Trust Hub Socket and Snyk",
      "Review the copy you would install",
      "Scanner exit codes",
      "OWASP prompt-injection triage",
      "OWASP has dropped the phrase list",
      "Local Codex semantic review",
      "OpenRouter authorization boundary",
      "Independent semantic audit",
      "Semantic adjudication",
      "Targeted second opinion",
      "Edit these lines before you install it",
    ],
    href: "/guides/skillspector-skill-demo-v2",
    title: "Four checks before an agent installs a skill",
    summary:
      "A downloadable skill that has a coding agent look up, scan and read someone else's skill before installing it, plus the lines to edit before you use it.",
  },
  {
    contentTopics: [
      "skills.sh security audits",
      "Gen Agent Trust Hub",
      "Socket",
      "Snyk",
      "Open the reports behind the badges",
      "What the scanners missed in December",
      "JFrog campaign report",
      "Decide what a result lets you do",
      "What the skills CLI checks",
      "Match the audit to your files",
      "Unlisted third-party skill",
      "Audit freshness",
      "Downloadable Codex skill",
    ],
    href: "/guides/vercel-skills-sh-security-check",
    title: "Check a skill's published security audits",
    summary:
      "How to read the Gen, Socket and Snyk audits on skills.sh: what each report adds, what they missed in December, and what a pass, a fail or a missing audit lets you do.",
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
      "Planning and design",
      "Testing and iteration",
      "Distribution and sharing",
      "Patterns and troubleshooting",
      "Source attribution",
    ],
    href: "/guides/anthropics-complete-guide-for-building-skills-for-claude",
    title: "Anthropic’s Complete Guide For Building Skills For Claude [VERBATIM]",
    summary:
      "Anthropic’s original 33-page guide, presented through the publisher-hosted PDF with clear source attribution and no editorial rewriting.",
  },
];

export const featuredGuide = guideCatalog.find((guide) => guide.featured);
