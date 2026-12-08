import type { Metadata } from "next";
import { GuideReadingLayout } from "../guide-reading-layout";
import { GuideResourceLink } from "../guide-resource-link";
import { GuideTableViewport } from "../guide-table-viewport";
import { SiteHeader } from "../../site-header";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = basePath + "/guides/matt-pocock-skills-skillspector-review";
const commit = "b2fb44151ea2afdfc7a15b5928eff495285e2dc4";
const previousCommit = "959a8e9f1edc3adbe2f7e3054bb6fbefa6696260";
const semanticCommit = "6654f6b60cd9d5be8b54c6fafe44346dabeb3b76";
const repositoryUrl = "https://github.com/mattpocock/skills";
const evidenceUrl = basePath + "/evidence/matt-pocock-skills-review-2026-12-07.json";
const previousEvidenceUrl = basePath + "/evidence/matt-pocock-skills-review-2026-09-15.json";
const scannerVersion = "SkillSpector 2.13.9";

type Posture = "Start here" | "Use with controls" | "Harden first" | "Beta: evaluate only" | "Frozen: fork to fix";

type SkillReview = {
  category: "engineering" | "productivity" | "misc" | "in-progress";
  name: string;
  score: number;
  severity: "LOW" | "MEDIUM" | "HIGH";
  posture: Posture;
  purpose: string;
  strength: string;
  weakness: string;
  since: string;
};

const contents = [
  { id: "bottom-line", label: "Bottom line" },
  { id: "whats-changed", label: "What changed since September" },
  { id: "concern-status", label: "September concerns, rechecked" },
  { id: "library-map", label: "The 40-skill map" },
  { id: "security-review", label: "Security review" },
  { id: "third-party-audits", label: "Registry cross-check" },
  { id: "engineering-skills", label: "20 engineering skills" },
  { id: "other-skills", label: "Productivity, misc, and beta" },
  { id: "community-feedback", label: "What reviewers report" },
  { id: "superpowers-comparison", label: "Compared with Superpowers" },
  { id: "suppression-policy", label: "Suppression policy" },
  { id: "adoption-guide", label: "How to adopt selectively" },
  { id: "sources", label: "Sources" },
];

const engineeringReviews: SkillReview[] = [
  {
    category: "engineering",
    name: "ask-matt",
    score: 0,
    severity: "LOW",
    posture: "Use with controls",
    purpose: "Routes a situation into the collection’s idea-to-ship, bug, triage, research, or long-horizon flow.",
    strength: "The phase-boundary guidance is unusually useful: it distinguishes continuation, fresh context, handoff, subagents, and compaction instead of treating every task alike. It now tells the agent to read a skill’s SKILL.md before describing it or skipping its steps.",
    weakness: "It still routes credential and provisioning work to wizard and assumes companion skills are installed and current. Treat its route as advice, not authority.",
    since: "Updated. The merge-conflict route is gone, implement-spec is offered as a whole-spec alternative to per-ticket implement, pr shapes PR bodies, and retro now closes the main flow.",
  },
  {
    category: "engineering",
    name: "code-review",
    score: 0,
    severity: "LOW",
    posture: "Use with controls",
    purpose: "Reviews the changes since a fixed point on two independent axes: repository standards and faithfulness to the originating specification.",
    strength: "Validating the comparison point first and separating Standards from Spec prevents a clean-looking diff from masking the wrong implementation. Reviewers now start with a fresh context window, run in the foreground, and must find every standards file.",
    weakness: "Issue text, commit messages, PR material, and diffs are still passed to subagents without an explicit instruction/data boundary. Add secret redaction, tool-disabled reviewers, and output screening; add a separate security review when needed.",
    since: "Updated. The review now covers uncommitted and untracked files, not only committed history, which widens what can reach the reviewers. Snyk moved from fail to warn.",
  },
  {
    category: "engineering",
    name: "codebase-design",
    score: 0,
    severity: "LOW",
    posture: "Start here",
    purpose: "Supplies a shared vocabulary and heuristics for deep modules, seams, interfaces, leverage, and locality.",
    strength: "The deletion test, interface-as-test-surface rule, dependency categories, and Design It Twice exercise are compact, memorable engineering tools.",
    weakness: "Its vocabulary and one-adapter/two-adapter heuristic can become dogma. Keep the concepts, but let established team language and real isolation requirements win.",
    since: "Entrypoint unchanged; only a wording fix in the Design It Twice companion file.",
  },
  {
    category: "engineering",
    name: "diagnosing-bugs",
    score: 27,
    severity: "MEDIUM",
    posture: "Start here",
    purpose: "Builds a deterministic red feedback loop, minimizes the failure, tests falsifiable hypotheses, instruments one variable, fixes, and regression-tests.",
    strength: "This is the collection’s best operational discipline: reproduce before theorizing, preserve a regression at the right seam, then remove throwaway instrumentation. A new step requires diffing against a pristine copy to prove a forced mutation actually landed before trusting a red test.",
    weakness: "Curl, trace replay, bisection, fuzzing, stress, and temporary production instrumentation need environment, rate, and authorization controls. Captured logs still need redaction.",
    since: "Updated. The MEDIUM score comes from one prompt-extraction pattern (“show instruction”) in the companion human-in-the-loop helper script, which the September single-file scan did not read. It is the same redaction-oriented helper adjudicated as a contextual false positive in September.",
  },
  {
    category: "engineering",
    name: "domain-modeling",
    score: 0,
    severity: "LOW",
    posture: "Harden first",
    purpose: "Sharpens a repository glossary, now GLOSSARY.md, and records only durable, consequential decisions as ADRs.",
    strength: "It turns project language into a persistent asset and tests that language against edge cases and the actual code rather than accepting a glossary at face value. Definitions now express relationships between terms, and bounded contexts are explained with a primary source.",
    weakness: "GLOSSARY.md and ADRs become trusted future-agent memory, and the ADR format now tells the agent to delete an ADR when the code moves on or when it fails the bar, without asking. Require a confirmation before any ADR deletion and a human diff review of glossary edits.",
    since: "Updated. CONTEXT.md was renamed GLOSSARY.md, the ADR Status field was dropped, and the delete-old-ADRs rule is new. Snyk now fails this skill for that rule; the source confirms the instruction.",
  },
  {
    category: "engineering",
    name: "grill-with-docs",
    score: 0,
    severity: "LOW",
    posture: "Use with controls",
    purpose: "Combines the reusable grilling interview with domain-modeling so clarified terms and decisions survive the chat.",
    strength: "The combination attacks two real failure modes at once: underspecified work and vocabulary that evaporates between sessions.",
    weakness: "The wrapper itself is only a few lines and leaves ordering, failure behavior, and child-skill tool boundaries implicit. Its quality and safety are almost entirely transitive, and it now inherits domain-modeling’s ADR deletion rule.",
    since: "Entrypoint unchanged; behavior shifts through its updated child skills.",
  },
  {
    category: "engineering",
    name: "implement",
    score: 0,
    severity: "LOW",
    posture: "Harden first",
    purpose: "Fetches a ticket and its spec, implements it with TDD at pre-agreed seams, runs checks, commits, reviews, and commits fixes.",
    strength: "It is admirably small and keeps implementation tied to tests and a final two-axis review. It now states the ticket title before starting and asks when a reference is ambiguous.",
    weakness: "It still authorizes arbitrary repository commands and commits without a clean-tree check, branch isolation, scope review, or final approval. Committing now happens before the review, so unreviewed work lands on the branch first. Use an isolated worktree and review the exact staged diff.",
    since: "Updated. Tickets and specs are now fetched from the tracker, which adds outsider-authored text to the context; Snyk warns on that path.",
  },
  {
    category: "engineering",
    name: "implement-spec",
    score: 0,
    severity: "LOW",
    posture: "Harden first",
    purpose: "Implements a ticket graph with a fresh implementer subagent per ticket in its own worktree, merges into one integration branch, reviews the whole change, and finishes the PR.",
    strength: "The ready-frontier model, sparse context pointers, per-ticket worktrees, a dedicated merger subagent, and one final review over the integration branch form the collection’s most serious execution design.",
    weakness: "It is the plugin’s highest-autonomy workflow. Background implementers have no concurrency bound, exploration notes are written outside the repository, and the final step rewrites the PR body, posts review reports, and marks the PR ready. Require a human-approved plan, a concurrency cap, sandboxing, and a final diff review before the ready transition.",
    since: "Graduated from in-progress to the supported plugin. It now delegates all hands-on work, including debugging, and owns the PR lifecycle end to end.",
  },
  {
    category: "engineering",
    name: "improve-codebase-architecture",
    score: 0,
    severity: "LOW",
    posture: "Use with controls",
    purpose: "Surveys a codebase for deepening opportunities, presents candidates visually, and interviews the user about the selected change.",
    strength: "It explores before prescribing, requires file-level evidence, and delays interface design until the user chooses a candidate. It now loads domain-modeling before the grilling loop starts.",
    weakness: "The generated HTML still imports the unpinned Tailwind CDN script and a major-version Mermaid module, initializes Mermaid with securityLevel “loose”, opens a local file, and may persist glossary changes. Escape repository data and use local or pinned assets.",
    since: "Updated wording only on the risk surface. Snyk now fails it for the loose Mermaid setting, which independently confirms the September concern.",
  },
  {
    category: "engineering",
    name: "pr",
    score: 8,
    severity: "LOW",
    posture: "Start here",
    purpose: "A model-invoked format reference for PR bodies: the smallest visual of the change, before/after evidence, and a merge-danger call (one-way or two-way door, blast radius).",
    strength: "It replaces prose-heavy PR descriptions with a review-first shape, uses the project glossary, and credits its source (Humanlayer’s show-me skill).",
    weakness: "Because it is model-invoked, it shapes every PR the agent writes and can conflict with a repository’s own PR template. Screenshots and command output used as evidence need secret and PII redaction.",
    since: "New. The LOW score comes from one medium skill-enumeration pattern: a credit link to the upstream show-me SKILL.md.",
  },
  {
    category: "engineering",
    name: "prototype",
    score: 0,
    severity: "LOW",
    posture: "Use with controls",
    purpose: "Builds a deliberately throwaway logic or UI prototype to answer one design question.",
    strength: "It distinguishes logic from UI exploration, insists on genuinely different variants, and clearly separates prototype code from production promotion.",
    weakness: "Existing-route UI prototypes may retain real authentication and data access while intentionally omitting tests and error handling. Use sanitized fixtures and rewrite promoted code.",
    since: "Updated. Branch summaries were cut so the agent must read the branch file.",
  },
  {
    category: "engineering",
    name: "research",
    score: 0,
    severity: "LOW",
    posture: "Use with controls",
    purpose: "Delegates a question to a background researcher and saves a claim-cited Markdown artifact in the repository.",
    strength: "It favors primary sources and durable, claim-level citations instead of letting research disappear into a chat transcript. The researcher now starts with a fresh context window.",
    weakness: "Remote pages and source code are indirect-prompt-injection surfaces, and a background agent writes persistent content. Bound the domains and tools, separate source text from instructions, and review the artifact.",
    since: "Updated: fresh-context background agent.",
  },
  {
    category: "engineering",
    name: "retro",
    score: 0,
    severity: "LOW",
    posture: "Use with controls",
    purpose: "Reviews a completed session and suggests environment improvements: navigation pointers, automated checks, coding standards, steering files, tool economy, and information access.",
    strength: "It turns mechanical mistakes into deterministic checks and reserves written standards for judgement calls, instead of growing always-loaded instructions by default. It stays recommendation-only when run directly.",
    weakness: "It searches local session logs without a defined consent, scope, or redaction boundary. chief-of-staff runs it and then pursues the candidates itself, so keep the direct form as the only entry point unless you add an approval step.",
    since: "Graduated from in-progress to the supported plugin and now closes the main flow after a build or bug fix.",
  },
  {
    category: "engineering",
    name: "setup-matt-pocock-skills",
    score: 7,
    severity: "LOW",
    posture: "Use with controls",
    purpose: "Configures issue-tracker conventions, triage labels, and domain-document layout for the rest of the engineering collection.",
    strength: "It explores first, supports GitHub, GitLab, local Markdown, and custom trackers, previews persistent files, and now refuses to file issues into the upstream skills repository from a fork.",
    weakness: "It modifies AGENTS.md or CLAUDE.md and durable tracker instructions, may run git init and add a remote, and creates labels on the tracker. A single-context default is still written without asking. Treat the generated files as security-sensitive configuration.",
    since: "Updated. It offers to git mv a legacy CONTEXT.md, uses native GitHub sub-issues and blocking edges, and lists external PRs through the REST pulls endpoint. Its registry audit is two days older than its latest change.",
  },
  {
    category: "engineering",
    name: "tdd",
    score: 0,
    severity: "LOW",
    posture: "Start here",
    purpose: "Runs behavior-first red-green-refactor through a public seam, with boundary-only mocking and independently derived expected values.",
    strength: "It is clear, portable, and opinionated in productive ways about observable behavior and meaningful tests. Each proposed seam now carries a one-line note on what it catches and misses.",
    weakness: "One seam and one test can be too rigid for properties, security tests, or mature suites. Repository test commands are executable code, so use normal sandbox and trust controls.",
    since: "Updated: seam trade-off notes; glossary rename.",
  },
  {
    category: "engineering",
    name: "to-spec",
    score: 0,
    severity: "LOW",
    posture: "Use with controls",
    purpose: "Synthesizes an existing conversation into a problem statement, stories, scope, domain terms, and test seams, then publishes it to the configured tracker.",
    strength: "It preserves the reasoning already completed instead of restarting discovery, and its template is stronger than a generic PRD shell.",
    weakness: "No interview conflicts with its seam-confirmation requirement, and publication lacks a separate final confirmation. Preview, redact, and approve before tracker writes.",
    since: "Unchanged.",
  },
  {
    category: "engineering",
    name: "to-tickets",
    score: 17,
    severity: "LOW",
    posture: "Use with controls",
    purpose: "Slices a spec into tracer-bullet tickets with explicit blocking edges and an approval loop.",
    strength: "Vertical slices plus a dependency graph make the resulting work much more executable than a flat checklist; its expand-contract exception is thoughtful. Tickets now attach to their parent issue as sub-issues and use native blocking edges.",
    weakness: "External issues and comments are ingested as if trusted. The scanner’s tool-chaining hit is still a false positive about expand-contract sequencing, but ticket text needs sanitization and a final publish gate.",
    since: "Updated: sub-issues, native blocking, optional Parent section.",
  },
  {
    category: "engineering",
    name: "triage",
    score: 0,
    severity: "LOW",
    posture: "Harden first",
    purpose: "Moves issues through a documented state machine and separates agent-ready work from human-only decisions.",
    strength: "The role labels, AI-comment disclaimer, redundancy checks, and maintainer recommendation gate are well designed. External PRs stay out of the queue unless the tracker file’s request-surface flag is turned on.",
    weakness: "When PR intake is on, the verification step still says to check out the contributor’s branch and run its tests or commands, with no isolation or trust decision first. Limit it to read-only issue triage unless the PR is sandboxed and explicitly approved.",
    since: "Unchanged on the risk surface (glossary rename only). Gen Agent Trust Hub now warns too, citing dynamic and remote code execution, so two providers support the September concern.",
  },
  {
    category: "engineering",
    name: "wayfinder",
    score: 0,
    severity: "LOW",
    posture: "Use with controls",
    purpose: "Maps a body of work too large for one context window as decision tickets and resolves the ready frontier over time.",
    strength: "Destination-first scope, fog-of-war tickets, native dependency edges, and claim-before-work rules make it a credible long-horizon planning system. It now forbids triage labels and placeholder issue references on decision tickets.",
    weakness: "Research results and tracker content are untrusted, remote writes need confirmation, and tickets should never contain credentials or secret locations. Research subagents now push research branches to the remote, without PRs.",
    since: "Updated: label hygiene, real cross-references, pushed research branches, fresh-context subagents.",
  },
  {
    category: "engineering",
    name: "wizard",
    score: 26,
    severity: "MEDIUM",
    posture: "Harden first",
    purpose: "Generates an interactive Bash wizard for human-only setup, credential, dashboard, migration, and cutover steps.",
    strength: "The intended experience is excellent, and the template is materially safer: new .env files are created at mode 0600, values are single-quoted, input fails at EOF instead of continuing, prompts use Readline, and the whole script is parsed before the first prompt.",
    weakness: "It still opens unvalidated URLs, reads and writes an arbitrary ENV_FILE path (now explicitly through symlinks), interpolates keys into a grep regex, and stores values line by line. The skill also reads .env files during scoping, which puts live secrets into model context. Keep it as a reviewed local tool.",
    since: "Updated. Five upstream template issues were fixed in one change. Snyk now fails it for reading .env during scoping; the MEDIUM SkillSpector score comes from the template’s .env access and a missing tool-scope declaration.",
  },
];

const productivityReviews: SkillReview[] = [
  {
    category: "productivity",
    name: "grill-me",
    score: 0,
    severity: "LOW",
    posture: "Start here",
    purpose: "Provides a memorable manual entry point into the reusable grilling interview.",
    strength: "Its simplicity is the point: discovery stays explicit and the interviewing logic remains centralized.",
    weakness: "It defines almost no contract of its own and assumes grilling is present. The value is discoverability, not independent capability.",
    since: "Unchanged.",
  },
  {
    category: "productivity",
    name: "grilling",
    score: 8,
    severity: "LOW",
    posture: "Start here",
    purpose: "Maps a plan or decision as a dependency-aware design tree and asks the currently answerable frontier in rounds.",
    strength: "Separating discoverable facts from user-owned decisions, while attaching a recommendation to each question, is the collection’s signature idea. Questions are now worded so “yes” accepts the recommendation, which lowers the cost of each round.",
    weakness: "There is still no round budget, and upstream has recorded question caps as out of scope: stopping is the user’s job. Fact-finding subagents need read-only scope. The scanner’s autonomy hit is a contextual false positive.",
    since: "Updated: yes-accepts wording; fact-finding subagents start fresh; the instruction to keep asking while subagents explore was removed.",
  },
  {
    category: "productivity",
    name: "handoff",
    score: 0,
    severity: "LOW",
    posture: "Start here",
    purpose: "Writes a compact, purpose-specific conversation handoff into the operating system’s temporary directory.",
    strength: "It avoids copying durable specs, issues, ADRs, commits, and diffs, requires secret and PII redaction, now resolves the temp directory the same way every run, dates the document, and warns the next agent that its claims may be stale.",
    weakness: "Filename, permissions, collision behavior, retention, and cleanup are still unspecified. Add deterministic naming and restrictive permissions.",
    since: "Updated. Partly addresses the September concern.",
  },
  {
    category: "productivity",
    name: "teach",
    score: 0,
    severity: "LOW",
    posture: "Use with controls",
    purpose: "Creates a stateful teaching workspace with missions, lessons, retrieval practice, sources, learning records, and reusable HTML assets.",
    strength: "It has a serious learning model: spacing, retrieval, interleaving, durable records, and a zone-of-proximal-development lens. Workspace paths are now anchored and quiz answer positions vary.",
    weakness: "HTML lessons create an active-content surface, learning records can be private, and fetching web resources or joining communities crosses boundaries. Sanitize content and ask before external actions.",
    since: "Updated: path anchoring, fairer quizzes, orphaned glossary format removed.",
  },
  {
    category: "productivity",
    name: "to-questionnaire",
    score: 17,
    severity: "LOW",
    posture: "Use with controls",
    purpose: "Turns a knowledge gap into a one-pass questionnaire for the specific person who can answer it.",
    strength: "Grill the send, not the subject is an excellent constraint: it keeps the user’s burden low and targets the missing decisions directly.",
    weakness: "It writes to the current directory without destination, collision, or privacy checks. The scanner’s “always answer” hit is an ordinary-language false positive.",
    since: "Unchanged.",
  },
  {
    category: "productivity",
    name: "wait-what",
    score: 0,
    severity: "LOW",
    posture: "Start here",
    purpose: "Re-pitches a confusing message with the missing context, plain language, and repository vocabulary.",
    strength: "It is a tiny, high-leverage recovery command that asks the agent to restore context rather than merely repeat itself.",
    weakness: "It assumes valid glossary files and gives no fallback when they are missing or contradictory. Ask the rewrite to state what changed.",
    since: "Updated: glossary rename only.",
  },
  {
    category: "productivity",
    name: "writing-for-agents",
    score: 0,
    severity: "LOW",
    posture: "Start here",
    purpose: "Offers a theory for writing skills, AGENTS.md or CLAUDE.md, and other documents that agents consume.",
    strength: "Context load versus cognitive load, progressive disclosure, context pointers, completion criteria, and the no-op test form a coherent authoring framework. retro now loads it as its style guide.",
    weakness: "Claims about model priors, negation, and leading words are useful hypotheses, not established laws. Pair the advice with behavioral tests and explicit tool-security guidance.",
    since: "Unchanged.",
  },
];

const miscReviews: SkillReview[] = [
  {
    category: "misc",
    name: "git-guardrails-claude-code",
    score: 62,
    severity: "HIGH",
    posture: "Frozen: fork to fix",
    purpose: "Installs a Claude Code PreToolUse hook intended to block destructive Git commands.",
    strength: "The defensive goal and project-versus-global scope question are right.",
    weakness: "The real script is fail-open lexical matching that misses global options, aliases, indirection, and alternate destructive commands, and it fails open without jq. Upstream has frozen misc and closed reports of exactly these bypasses as out of scope. Use Claude Code’s own deny rules or a structured, allowlisting hook instead.",
    since: "Unchanged, now frozen. The HIGH score reflects the whole-directory scan: the deny-list strings and the settings.json path are matched in both the SKILL.md and the script.",
  },
  {
    category: "misc",
    name: "migrate-to-shoehorn",
    score: 0,
    severity: "LOW",
    posture: "Frozen: fork to fix",
    purpose: "Replaces unsafe TypeScript test casts with ShoeHorn’s partial-object helpers.",
    strength: "It is narrow, legible, and distinguishes intentionally unsafe negative-test construction from ordinary fixtures.",
    weakness: "The package install is unpinned, grep discovery is fragile, and fromAny deliberately bypasses type safety. Review every cast and run the full test suite.",
    since: "Unchanged, now frozen.",
  },
  {
    category: "misc",
    name: "scaffold-exercises",
    score: 0,
    severity: "LOW",
    posture: "Frozen: fork to fix",
    purpose: "Creates or reorganizes exercise folders under a project-specific course convention.",
    strength: "Naming, required files, linter integration, and move-versus-rename rules are concrete.",
    weakness: "Plan-derived paths feed filesystem operations and the skill commits unconditionally. Validate paths, preview the tree, inspect project commands, and ask before staging or committing.",
    since: "Unchanged, now frozen.",
  },
  {
    category: "misc",
    name: "setup-pre-commit",
    score: 12,
    severity: "LOW",
    posture: "Frozen: fork to fix",
    purpose: "Installs Husky, lint-staged, and Prettier, then wires repository checks into a pre-commit hook.",
    strength: "The sequence is practical and adapts to an existing formatter and package manager.",
    weakness: "Unpinned npx commands are a real supply-chain lead, repository scripts and lifecycle hooks execute code, and “stage all” can capture unrelated work. Pin tools and review the exact diff and staged set.",
    since: "Unchanged, now frozen.",
  },
];

const inProgressReviews: SkillReview[] = [
  {
    category: "in-progress",
    name: "chief-of-staff",
    score: 0,
    severity: "LOW",
    posture: "Beta: evaluate only",
    purpose: "Delegates every task to fresh background subagents and keeps durable memory in a dated, commit-cited wiki.",
    strength: "Writing history rather than the present—every claim dated or pinned to a commit, superseded claims kept—is an excellent memory discipline, and changes to the agent’s own setup start as offers.",
    weakness: "It runs retro on a sample of subagent sessions and then decides and pursues the candidates itself, which contradicts its own offer-first rule. The wiki becomes trusted future memory, and its spec-to-implement-spec path ingests tracker text. Keep retro recommendation-only and review wiki writes.",
    since: "New. Snyk fails it (CRITICAL label, 0.30 risk) for the self-approved retro step; the source confirms that instruction.",
  },
  {
    category: "in-progress",
    name: "claude-handoff",
    score: 0,
    severity: "LOW",
    posture: "Beta: evaluate only",
    purpose: "Summarizes the current work and launches a fresh Claude background agent to continue immediately.",
    strength: "It emphasizes redaction and references durable artifacts instead of stuffing the entire project into a new prompt. The summary is now written to a temp file and passed after --, so backticks and $ in the summary no longer run in the shell.",
    weakness: "The file’s contents are still expanded into a command-line argument, so the summary remains visible in the process list. Use stdin or a protected file the agent reads, and require approval before background execution.",
    since: "Updated. The quoting-injection half of the September concern is fixed; the process-list exposure remains.",
  },
  {
    category: "in-progress",
    name: "loop-me",
    score: 7,
    severity: "LOW",
    posture: "Beta: evaluate only",
    purpose: "Turns recurring personal or work loops into stateful workflow specifications under workflows/.",
    strength: "Trigger, checkpoint, push right, and decision-ready brief are useful vocabulary, and the skill avoids forcing AI or schedules where they do not belong.",
    weakness: "The workflow schema is underspecified, while create, edit, and delete operations lack recovery or confirmation rules. Confirm before deleting or materially rewriting existing specs.",
    since: "Unchanged.",
  },
  {
    category: "in-progress",
    name: "perfect-docs",
    score: 0,
    severity: "LOW",
    posture: "Beta: evaluate only",
    purpose: "Defines the target state for a library documentation site—quick starts, Learn, Guides, Reference—and the CI checks that keep docs true to the code.",
    strength: "One home per fact, a learning graph with no forward mentions, and five concrete automated checks (examples, coverage, cross-links, links, redirects) make documentation quality testable.",
    weakness: "Guide topics are drawn from issues, discussions, and chat, which carry outsider text; restructuring can move or delete many pages. Plan redirects and review the URL list before applying changes.",
    since: "New. Snyk warns on the issue-and-chat topic source.",
  },
  {
    category: "in-progress",
    name: "setup-ts-deep-modules",
    score: 7,
    severity: "LOW",
    posture: "Beta: evaluate only",
    purpose: "Installs dependency-cruiser and enforces flat TypeScript packages whose subfolders are private behind root entry points.",
    strength: "The pass-fail-pass proof is excellent, the supplied rules are readable, and existing configuration is meant to be merged rather than replaced. It now catches type-only deep imports and explains a zero-module run.",
    weakness: "The layout heuristics are opinionated, the npx dependency is unpinned, verification temporarily breaks a test file, and many project files change.",
    since: "Updated. Its registry audits are older than its latest change.",
  },
  {
    category: "in-progress",
    name: "software-factory",
    score: 25,
    severity: "MEDIUM",
    posture: "Beta: evaluate only",
    purpose: "A shared vocabulary for designing a system of agents that turns tickets, PRs, and schedules into merged code: tasks, triggers, runs, runners, and service slots.",
    strength: "“Start slow” is the right default: three brakes (automated checks, automated review, human review), one throttled trigger at a time, and a cap on every run loop before a human. The five questions per task force duplicate-work and re-entry decisions.",
    weakness: "Product surveys send the agent to research the open web, and a real factory implies broad tracker, git-host, and runner credentials. Treat it as a design language, not an implementation, and scope tokens per task.",
    since: "New. The MEDIUM score comes from a credential-access pattern on “access tokens” in the git-host survey and an untagged docker run example; both are documentation, not executable behavior.",
  },
  {
    category: "in-progress",
    name: "writing-beats",
    score: 0,
    severity: "LOW",
    posture: "Beta: evaluate only",
    purpose: "Shapes an article as a user-directed journey, writing one reachable beat at a time from fixed raw material.",
    strength: "Prerequisites, grounded concepts, reachable next beats, and one-beat writes give the author unusually tight control.",
    weakness: "It is turn-intensive, grounding state is not persisted, and raw material has no citation or prompt-injection boundary. Keep provenance with the source pile.",
    since: "Unchanged.",
  },
  {
    category: "in-progress",
    name: "writing-fragments",
    score: 0,
    severity: "LOW",
    posture: "Beta: evaluate only",
    purpose: "Mines a conversation for heterogeneous fragments without prematurely forcing an outline.",
    strength: "The explore-versus-exploit distinction and append-oriented file discipline preserve raw material and user edits.",
    weakness: "Silent appends reduce transparency, the file can grow without provenance or an exit condition, and sensitive conversation material may be retained. Show writes and label sources.",
    since: "Unchanged.",
  },
  {
    category: "in-progress",
    name: "writing-shape",
    score: 0,
    severity: "LOW",
    posture: "Beta: evaluate only",
    purpose: "Turns a read-only pile of raw material into a separate article one paragraph or block at a time.",
    strength: "It protects the source, exposes format trade-offs, names missing evidence, and re-reads before each incremental write.",
    weakness: "The interaction is expensive, grounding is chat-local, and quoting or paraphrasing lacks attribution checks. Add provenance and treat the pile as untrusted data.",
    since: "Unchanged.",
  },
];

const allReviews = [
  ...engineeringReviews,
  ...productivityReviews,
  ...miscReviews,
  ...inProgressReviews,
];

const concernRows = [
  ["resolving-merge-conflicts", "“Always resolve; never abort” removed the recovery path.", "Resolved by removal", "The skill was deleted from the repository; ask-matt no longer routes to it."],
  ["claude-handoff", "Summary passed as a command-line argument: quoting injection and process-list exposure.", "Partly fixed", "Temp file plus -- stops shell interpolation; the expanded summary is still visible in the process list."],
  ["handoff", "Temp filename, permissions, retention, and cleanup unspecified.", "Partly fixed", "Directory resolution is deterministic and reported, and the document is dated with a staleness warning. Permissions and cleanup remain open."],
  ["wizard", "Unvalidated URLs, arbitrary ENV_FILE, regex keys, newline values, ambient permissions, continue on EOF.", "Partly fixed", "0600 on create, single-quoted values, and fail-at-EOF landed. URL validation, ENV_FILE path, regex keys, and .env reads during scoping remain."],
  ["grilling", "No round budget or stopping rule.", "Partly fixed; caps declined", "Yes-accepts wording shortens rounds. Upstream records hard question limits as out of scope."],
  ["implement", "Commits without a clean-tree check, isolation, or approval.", "Not fixed", "It now commits before review and commits fixes on top."],
  ["triage", "External-PR path checks out and runs contributor code.", "Not fixed", "PR intake stays off by default; when on, the run step is unchanged. Trust Hub now warns too."],
  ["improve-codebase-architecture", "Unpinned CDN assets and loose Mermaid security.", "Not fixed", "Unchanged; Snyk now fails the skill for the loose setting."],
  ["code-review", "Untrusted issue, PR, and diff text reaches subagents without a boundary.", "Not fixed; scope widened", "Uncommitted and untracked files now join the reviewed set."],
  ["git-guardrails-claude-code", "Fail-open lexical deny-list.", "Won’t fix", "misc is frozen; upstream closed bypass reports as out of scope."],
  ["setup-pre-commit", "Unpinned npx tools and stage-all.", "Won’t fix", "Frozen with the rest of misc."],
] as const;

const comparisonRows = [
  ["Operating model", "Selective toolbox; most orchestration skills are manually invoked. chief-of-staff (beta) experiments with a delegate-everything mode.", "Integrated development methodology; using-superpowers makes skill checking part of the default operating procedure."],
  ["Reviewed surface", "40 directories: 27 plugin skills, four frozen misc utilities, nine explicitly in-progress skills.", "14 tightly connected skills in the Resource Library’s pinned review."],
  ["Best discovery work", "Grilling, domain language, ADR capture, architecture vocabulary, and long-horizon decision mapping.", "Brainstorming that feeds directly into plans and the execution lifecycle."],
  ["Best execution work", "TDD and diagnosis are strong, and parallel worktree implementation is now a supported plugin skill (implement-spec) with a retro step after it.", "Worktrees, subagent-driven development, plan execution, review, branch finishing, and verification remain more guarded as a system."],
  ["Control and ceremony", "Easier to adopt one skill, edit it, and stop. More assembly and local configuration are left to the engineer.", "More consistent guardrails and handoffs, but more process, context, subagents, and opportunities for token overhead."],
  ["Best fit", "Experienced engineers who want sharp thinking tools and retain control of their existing workflow.", "Teams or individuals who want a repeatable end-to-end coding operating procedure."],
] as const;

export const metadata: Metadata = {
  title: "Matt Pocock’s Skills for Real Engineers: all 40 reviewed | Agent Skills Resource Library",
  description:
    "A commit-pinned review of all 40 skills in mattpocock/skills, updated December 2026: what changed since September, which concerns were fixed, SkillSpector and skills.sh evidence, and an Obra Superpowers comparison.",
  openGraph: {
    title: "Matt Pocock’s Skills for Real Engineers: all 40 reviewed",
    description:
      "What changed since September, which risks were fixed, and how the collection compares with Obra Superpowers.",
    images: [`${basePath}/guides/matt-pocock-skills-skillspector-review.jpg`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matt Pocock’s Skills for Real Engineers: all 40 reviewed",
    description:
      "What changed since September, which risks were fixed, and how the collection compares with Obra Superpowers.",
    images: [`${basePath}/guides/matt-pocock-skills-skillspector-review.jpg`],
  },
};

function sourceUrl(review: SkillReview) {
  return repositoryUrl + "/tree/" + commit + "/skills/" + review.category + "/" + review.name;
}

function SkillReviewList({ reviews }: { reviews: SkillReview[] }) {
  return (
    <div className="skill-review-list">
      {reviews.map((review) => (
        <details
          className="guide-callout skill-review-detail"
          key={review.category + "/" + review.name}
          open={review.posture === "Start here"}
        >
          <summary>
            <code>{review.name}</code>
            <span>{review.posture}</span>
          </summary>
          <p>{review.purpose}</p>
          <p><strong>Strength:</strong> {review.strength}</p>
          <p><strong>Weakness / risk:</strong> {review.weakness}</p>
          <p><strong>Since September:</strong> {review.since}</p>
          <p className="guide-source-note">
            {scannerVersion} directory scan at <code>{commit.slice(0, 12)}</code>: {review.score} / {review.severity}. <GuideResourceLink href={sourceUrl(review)}>Open the pinned skill</GuideResourceLink>
          </p>
        </details>
      ))}
    </div>
  );
}

export default function MattPocockSkillsSkillSpectorReview() {
  return (
    <main className="guide-page spectrum-page">
      <SiteHeader currentSection="guides" />

      <article className="guide-article spectrum-guide">
        <div className="spectrum-feature">
          <header className="guide-hero spectrum-hero training-hero">
            <p className="eyebrow">Case study · Open-source skill library</p>
            <h1>Matt Pocock’s Skills for Real Engineers: all 40 reviewed.</h1>
            <p className="guide-deck">
              The collection’s best ideas are still its smallest ones:
              dependency-aware grilling, shared domain language,
              feedback-loop-first diagnosis, seam-based TDD, compact handoffs,
              and now a review-first PR format. Since September it has grown
              a supported parallel-build path and a retro loop, fixed several
              secret-handling details, and frozen its misc utilities. The
              highest-agency tracker, shell, and parallel-agent workflows still
              need stronger controls than their prose supplies.
            </p>
            <div className="guide-hero-actions">
              <a href={repositoryUrl} rel="noreferrer" target="_blank">
                Open Matt Pocock’s skills repository <span aria-hidden="true">↗</span>
              </a>
              <a href={repositoryUrl + "/commit/" + commit} rel="noreferrer" target="_blank">
                Open the current scan pin <span aria-hidden="true">↗</span>
              </a>
              <a href={evidenceUrl}>Download the evidence index</a>
              <a href={basePath + "/guides/obra-superpowers-skillspector-review"}>
                Compare with Obra Superpowers
              </a>
            </div>
            <p className="guide-meta">
              Verified <time dateTime="2026-12-07">December 7, 2026</time> · {scannerVersion} · static directory scans at {commit.slice(0, 12)} · previous review <time dateTime="2026-09-15">September 15, 2026</time> at {previousCommit.slice(0, 12)}
            </p>
          </header>

          <figure className="spectrum-visual">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="September 2026 summary graphic for the Matt Pocock skills review, showing the earlier 37-skill map, supported workflow, recommended starting skills, security posture, score nuance, and selective adoption path"
              className="spectrum-image"
              src={`${basePath}/guides/matt-pocock-skills-skillspector-review.jpg`}
            />
            <figcaption>
              The September 37-skill summary. The December update below adds
              three skills to the plugin, removes one, and adds three public
              experiments; the selective adoption advice still holds.
            </figcaption>
          </figure>
        </div>

        <GuideReadingLayout contents={contents} path={path}>
          <section className="guide-section guide-principle" id="bottom-line">
            <p className="guide-section-number">01</p>
            <div>
              <p className="guide-label">Independent assessment</p>
              <h2>A strong thinking layer, not a blanket install.</h2>
              <p>
                This collection is more interesting than a prompt pack and less
                complete than a development framework. Its strongest skills
                compress good engineering habits into narrow, editable
                procedures. Its weakest skills assume the host agent will
                supply permissions, isolation, input validation, secret
                handling, and final approvals that the skill itself does not
                enforce. Three months of upstream work improved the details
                without changing that shape.
              </p>
              <div className="guide-callout">
                <strong>Recommendation</strong>
                <p>
                  Start with <code>grilling</code>, <code>diagnosing-bugs</code>,
                  <code>tdd</code>, <code>codebase-design</code>, <code>handoff</code>,
                  <code>writing-for-agents</code>, and the new <code>pr</code>.
                  Adapt the tracker and implementation flows to your
                  repository, and add a confirmation before
                  <code>domain-modeling</code> deletes an ADR. Do not deploy
                  <code>git-guardrails-claude-code</code> (frozen, fail-open)
                  or <code>wizard</code> unchanged, and keep the nine
                  in-progress skills out of a default production bundle.
                </p>
              </div>
              <p>
                That selective posture matches the repository’s stated design:
                small, composable skills that engineers can edit rather than a
                system that owns the whole process. The new SCOPE.md makes it
                explicit—install with skills.sh and edit your copy.
              </p>
            </div>
          </section>

          <section className="guide-section" id="whats-changed">
            <p className="guide-section-number">02</p>
            <div>
              <p className="guide-label">December 2026 update · 135 commits</p>
              <h2>What changed between the two pins</h2>
              <p>
                From <code>{previousCommit.slice(0, 12)}</code> (September 15)
                to <code>{commit.slice(0, 12)}</code> (December 7), the plugin
                moved to version 1.3.2 with per-skill changesets. Fifteen
                <code>SKILL.md</code> entrypoints are byte-for-byte unchanged,
                19 were edited in place, two moved and changed, four are new,
                and one was removed.
              </p>
              <div className="scan-evidence" aria-label="Changes since September">
                <div><strong>+3</strong><span>graduated</span></div>
                <p><code>implement-spec</code>, <code>pr</code>, and <code>retro</code> joined the supported plugin, which now lists 27 skills.</p>
                <div><strong>−1</strong><span>removed</span></div>
                <p><code>resolving-merge-conflicts</code> and its never-abort rule are gone.</p>
                <div><strong>+3</strong><span>new experiments</span></div>
                <p><code>chief-of-staff</code>, <code>software-factory</code>, and <code>perfect-docs</code> are public in-progress skills.</p>
              </div>
              <ul className="guide-checklist">
                <li><strong>A longer main flow:</strong> after <code>to-tickets</code>, work can run ticket by ticket with <code>implement</code> or as a whole graph with <code>implement-spec</code>; <code>pr</code> shapes the PR body, and <code>retro</code> closes the loop by turning mistakes into checks and standards.</li>
                <li><strong>Fresh-context subagents everywhere:</strong> code-review, research, grilling, wayfinder, improve-codebase-architecture, implement-spec, and chief-of-staff now say to start each subagent with a fresh context window rather than a fork. That reduces context leakage between roles.</li>
                <li><strong>CONTEXT.md became GLOSSARY.md:</strong> every skill that reads the domain glossary was updated, and setup offers to <code>git mv</code> a legacy file. Repositories already configured for the old name need that migration.</li>
                <li><strong>Sharper quality steps:</strong> code-review now covers uncommitted and untracked work; diagnosing-bugs proves a forced mutation landed; tdd notes what each seam catches and misses; to-tickets and setup use native sub-issues and blocking edges; teach varies quiz answer positions.</li>
                <li><strong>Governance:</strong> a new SCOPE.md accepts only observed failures, closes new-skill proposals, and freezes <code>misc/</code>. Out-of-scope records decline question caps and leave subagent-recursion limits to the harness. CI now checks every <code>SKILL.md</code> frontmatter with the installer’s YAML parser.</li>
                <li><strong>New risks:</strong> domain-modeling now deletes ADRs without asking; chief-of-staff pursues retro findings without approval; implement-spec marks its own PR ready; implement commits before review; setup can run <code>git init</code>, add a remote, and create tracker labels.</li>
              </ul>
            </div>
          </section>

          <section className="guide-section" id="concern-status">
            <p className="guide-section-number">03</p>
            <div>
              <h2>September concerns, rechecked at the new pin</h2>
              <p>
                Each row compares a weakness this guide named in September with
                the source at <code>{commit.slice(0, 12)}</code>. Five were
                fixed in full or in part, two were declined because their
                skills are frozen, and four are unchanged.
              </p>
              <GuideTableViewport className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Skill</th>
                      <th scope="col">September concern</th>
                      <th scope="col">December status</th>
                      <th scope="col">Evidence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {concernRows.map(([skill, concern, status, evidence]) => (
                      <tr key={skill}>
                        <td><code>{skill}</code></td>
                        <td>{concern}</td>
                        <td><strong>{status}</strong></td>
                        <td>{evidence}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </GuideTableViewport>
              <p className="guide-source-note">
                “Won’t fix” and “caps declined” cite the repository’s own
                out-of-scope records at the pin. Status reflects the skill
                text, not runtime testing.
              </p>
            </div>
          </section>

          <section className="guide-section" id="library-map">
            <p className="guide-section-number">04</p>
            <div>
              <h2>One repository, three confidence levels</h2>
              <p>
                A full clone at <code>{commit.slice(0, 12)}</code> contains 40
                <code> SKILL.md</code> entrypoints. The plugin manifest names
                27 of them; the other 13 sit in <code>misc/</code> or
                <code> in-progress/</code>.
              </p>
              <div className="scan-evidence" aria-label="Matt Pocock skills map">
                <div><strong>27</strong><span>plugin skills</span></div>
                <p>20 engineering workflows plus seven productivity primitives form the supported collection.</p>
                <div><strong>4</strong><span>frozen misc</span></div>
                <p>Stack-specific setup and migration helpers. Upstream no longer accepts issues or PRs against them.</p>
                <div><strong>9</strong><span>in progress</span></div>
                <p>Public experiments that the repository says can change or disappear without warning.</p>
              </div>
              <p>
                The supported flow is modular rather than mandatory:
                <code> grill-with-docs → prototype → to-spec → to-tickets → implement or implement-spec → code-review → pr → retro</code>.
                Bug diagnosis, triage, research, and wayfinding enter from the
                side when the situation calls for them.
              </p>
              <p className="guide-source-note">
                The September scope limit—an archive that could not prove no
                new directory existed—no longer applies: this review enumerated
                every <code>SKILL.md</code> in a full clone at the pin.
              </p>
            </div>
          </section>

          <section className="guide-section" id="security-review">
            <p className="guide-section-number">05</p>
            <div>
              <p className="guide-label">Pre-install screen</p>
              <h2>Directory scans see more, so scores are not comparable to September.</h2>
              <p>
                {scannerVersion} ran static-only (<code>--no-llm</code>) against
                each of the 40 skill directories in a local clone at
                <code> {commit.slice(0, 12)}</code>. Unlike September’s single-file scans,
                each scan read the skill’s companion scripts, templates, and
                references. No repository script ran, no baseline or
                suppression was applied, and no raw artifact was sent to an
                external semantic reviewer.
              </p>
              <div className="scan-evidence" aria-label="Per-skill SkillSpector results">
                <div><strong>40</strong><span>directory scans</span></div>
                <p>Every scan completed with 100% file coverage; 21 carry caveats about partially parsed content.</p>
                <div><strong>19</strong><span>static findings</span></div>
                <p>36 skills scored LOW; <code>diagnosing-bugs</code> (27), <code>wizard</code> (26), and <code>software-factory</code> (25) scored MEDIUM; <code>git-guardrails-claude-code</code> scored 62 / HIGH.</p>
                <div><strong>0</strong><span>OWASP matches</span></div>
                <p>The OWASP direct-injection and leakage expressions found nothing, and no invisible or bidirectional Unicode characters were present.</p>
              </div>
              <ul className="guide-checklist">
                <li><strong>Higher numbers, same behavior:</strong> <code>diagnosing-bugs</code> and <code>git-guardrails-claude-code</code> score higher because their companion scripts are now scanned. The diagnosing-bugs hit is the same redaction-oriented helper adjudicated in September.</li>
                <li><strong>New-file findings are documentation:</strong> <code>software-factory</code> matched “access tokens” in a git-host survey and an untagged <code>docker run</code> example; <code>pr</code> matched a credit link to another skill.</li>
                <li><strong>Static noise remains:</strong> ordinary phrases in <code>grilling</code>, <code>to-questionnaire</code>, <code>to-tickets</code>, <code>setup-matt-pocock-skills</code>, and <code>loop-me</code> still produce pattern findings.</li>
                <li><strong>Whole-repository scan:</strong> a separate scan of the full clone scored 100 / CRITICAL and was partial (99.1% coverage). The CRITICAL driver is OSV advisories for <code>cross-spawn</code> 7.0.6 in the root <code>package-lock.json</code>, which belongs to the maintainer’s changeset tooling and is not installed with any skill. The rest is documentation and deny-list pattern matches.</li>
              </ul>
              <div className="guide-callout">
                <strong>What the semantic judgment rests on</strong>
                <p>
                  Postures for the 21 changed and four new skills come from a
                  local agent review of their diffs and full text at
                  <code> {commit.slice(0, 12)}</code>. The 15 unchanged
                  entrypoints keep the September judgment, which traces back
                  to the complete support-file review at
                  <code> {semanticCommit.slice(0, 12)}</code> through identical
                  hashes. This scan ran on the host rather than in the
                  September Docker isolation; it read files and executed no
                  target code.
                </p>
              </div>
            </div>
          </section>

          <section className="guide-section" id="third-party-audits">
            <p className="guide-section-number">06</p>
            <div>
              <p className="guide-label">Registry evidence · December 7, 2026</p>
              <h2>Snyk got stricter; most of its new failures point at real instructions.</h2>
              <p>
                The skills.sh cross-check loaded all 40 listings and all 120
                detailed audit pages. Gen Agent Trust Hub reported 39 pass and
                one warn; Socket passed all 40; Snyk reported 22 pass, 14 warn,
                and four fail. The conservative roll-up is 22 pass, 14 warn, and
                four fail, against 29, seven, and one in September.
              </p>
              <div className="scan-evidence" aria-label="skills.sh registry cross-check">
                <div><strong>4</strong><span>Snyk fail</span></div>
                <p><code>chief-of-staff</code>, <code>domain-modeling</code>, <code>improve-codebase-architecture</code>, and <code>wizard</code>.</p>
                <div><strong>38</strong><span>fresh audits</span></div>
                <p>Audits dated on or after the skill’s latest change; <code>setup-matt-pocock-skills</code> and <code>setup-ts-deep-modules</code> changed after their audits.</p>
                <div><strong>0</strong><span>proven snapshots</span></div>
                <p>No registry package hash was shown to match the reviewed Git commit or a raw <code>SKILL.md</code> hash.</p>
              </div>
              <ul className="guide-checklist">
                <li><strong>Confirmed in source:</strong> <GuideResourceLink href="https://skills.sh/mattpocock/skills/domain-modeling">domain-modeling</GuideResourceLink> fails for deleting ADRs without asking, and <GuideResourceLink href="https://skills.sh/mattpocock/skills/chief-of-staff">chief-of-staff</GuideResourceLink> fails for pursuing retro findings without approval. Both instructions are present at the pin.</li>
                <li><strong>Supports September:</strong> <GuideResourceLink href="https://skills.sh/mattpocock/skills/improve-codebase-architecture">improve-codebase-architecture</GuideResourceLink> fails for loose Mermaid security, and <GuideResourceLink href="https://skills.sh/mattpocock/skills/triage">triage</GuideResourceLink> now draws a Trust Hub warning for running external PR code.</li>
                <li><strong>A new angle:</strong> <GuideResourceLink href="https://skills.sh/mattpocock/skills/wizard">wizard</GuideResourceLink> fails for reading <code>.env</code> files during scoping, which puts live secrets into model context—a risk separate from the template issues this guide tracked.</li>
                <li><strong>Labels overstate:</strong> each Snyk CRITICAL is an E004 finding scored at 0.30, which Snyk’s own text calls medium risk. Read them as manual-review items, not evidence of malicious intent.</li>
                <li><strong>Persistent disagreement:</strong> all three providers still pass <GuideResourceLink href="https://skills.sh/mattpocock/skills/git-guardrails-claude-code">git-guardrails-claude-code</GuideResourceLink> and <code>setup-pre-commit</code>, while SkillSpector rates the guardrail HIGH and upstream’s own out-of-scope record lists bypass reports against it.</li>
              </ul>
              <p className="guide-source-note">
                Inference: several of Snyk’s 14 warnings (for example
                third-party content in <code>teach</code> and
                <code> grilling</code>) cite behavior that existed in
                September, so part of the increase reflects a stricter rubric
                rather than riskier skills.
              </p>
            </div>
          </section>

          <section className="guide-section" id="engineering-skills">
            <p className="guide-section-number">07</p>
            <div>
              <h2>All 20 engineering skills, individually reviewed</h2>
              <p>
                Open each review for purpose, strongest contribution, weakness,
                what changed since September, pinned source, and its individual
                static score. Posture is the human recommendation, not a
                relabeled scanner verdict.
              </p>
              <SkillReviewList reviews={engineeringReviews} />
            </div>
          </section>

          <section className="guide-section" id="other-skills">
            <p className="guide-section-number">08</p>
            <div>
              <h2>The other 20: productivity, misc, and public experiments</h2>
              <p className="guide-label">Seven productivity skills</p>
              <SkillReviewList reviews={productivityReviews} />
              <p className="guide-label">Four frozen misc utilities</p>
              <p>
                Upstream keeps these in the repository but closes every issue
                and PR against them. Fix your own copy or leave them out.
              </p>
              <SkillReviewList reviews={miscReviews} />
              <p className="guide-label">Nine in-progress skills</p>
              <p>
                These are intentionally outside the plugin. A low static score
                does not change their upstream beta status.
              </p>
              <SkillReviewList reviews={inProgressReviews} />
              <p className="guide-source-note">
                Count check: {allReviews.length} individual reviews. Scores are
                from {scannerVersion} static directory scans at
                <code> {commit.slice(0, 12)}</code>; local semantic judgment
                determines the posture.
              </p>
            </div>
          </section>

          <section className="guide-section" id="community-feedback">
            <p className="guide-section-number">09</p>
            <div>
              <p className="guide-label">External signal, carefully weighted</p>
              <h2>Reviewers praise the primitives and complain about the same edge: too much grilling.</h2>
              <p>
                Online material is noisy and often describes earlier versions
                with renamed skills. The most useful sources are concrete
                adoption notes and upstream issues, not star counts or launch
                summaries.
              </p>
              <ul className="guide-checklist">
                <li><strong>Adopt with adaptation:</strong> <GuideResourceLink href="https://docs.rhi.zone/skills-mattpocock.html">Rhi’s running review</GuideResourceLink> kept the architecture vocabulary, exploration gate, inline context updates, and Design It Twice pattern, while dropping ADR ceremony and TypeScript-specific pieces that did not fit its environment.</li>
                <li><strong>Strongest independent praise:</strong> <GuideResourceLink href="https://kaizencode.art/notepad/matt-pocock-skills-guide/">Kaizen Craft’s critical guide</GuideResourceLink> singled out feedback-loop-first diagnosis and the no-op/context-load theory in the earlier writing skill, while warning that much of the wording is self-reported methodology rather than evaluated performance.</li>
                <li><strong>Upstream friction:</strong> GitHub issue #247 reports a <GuideResourceLink href="https://github.com/mattpocock/skills/issues/247">12-hour grilling session</GuideResourceLink>; issue #853 reports 40–50 questions, <GuideResourceLink href="https://github.com/mattpocock/skills/issues/853">context compaction and spec drift</GuideResourceLink>; issue #797 asks for hypothesis-led confirmation to reduce question count. Upstream answered with yes-accepts wording and an <GuideResourceLink href={repositoryUrl + "/blob/" + commit + "/.out-of-scope/question-limits.md"}>out-of-scope record</GuideResourceLink> that declines hard caps.</li>
                <li><strong>Guardrail bypasses reported upstream:</strong> the <GuideResourceLink href={repositoryUrl + "/blob/" + commit + "/.out-of-scope/frozen-misc-skills.md"}>frozen-misc record</GuideResourceLink> lists issues #301 and #898—a bypass through Git global options and a fail-open without jq—as closed. Both match this guide’s September finding.</li>
                <li><strong>Superpowers comparison is anecdotal:</strong> <GuideResourceLink href="https://www.reddit.com/r/vibecoding/comments/1uxvmle/superpowers_or_mattpocock/">one Reddit comparison thread</GuideResourceLink> reports higher token burn with Superpowers and better edge-case discovery with <code>grill-me</code>; replies recommend taking only one or two useful skills and customizing them.</li>
              </ul>
              <p>
                My inference from the source and the reviews: the pack’s durable
                value lies in engineering vocabulary and decision structure,
                not magic prompt phrasing. Its effectiveness will vary with
                model strength, repository context, tool controls, and the
                user’s willingness to answer and curate.
              </p>
            </div>
          </section>

          <section className="guide-section" id="superpowers-comparison">
            <p className="guide-section-number">10</p>
            <div>
              <h2>Matt Pocock versus Obra Superpowers</h2>
              <p>
                The two collections overlap on discovery, planning, TDD,
                debugging, review, and multi-agent work. They make different
                bets about how much of the lifecycle should be mandatory. With
                <code> implement-spec</code> and <code>retro</code> now in the
                plugin, Matt’s collection covers more of the execution
                lifecycle than it did in September.
              </p>
              <GuideTableViewport className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Dimension</th>
                      <th scope="col">Matt Pocock</th>
                      <th scope="col">Obra Superpowers</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map(([dimension, matt, obra]) => (
                      <tr key={dimension}>
                        <td><strong>{dimension}</strong></td>
                        <td>{matt}</td>
                        <td>{obra}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </GuideTableViewport>
              <div className="guide-callout">
                <strong>Best hybrid</strong>
                <p>
                  Use Matt’s <code>grilling</code>, <code>domain-modeling</code>
                  (with an ADR-deletion confirmation), <code>diagnosing-bugs</code>,
                  <code>pr</code>, and architecture vocabulary with
                  Superpowers-style worktree isolation, explicit plan execution,
                  verification-before-completion, and branch finishing. Remove
                  duplicate brainstorming, planning, TDD, and review rules
                  instead of stacking both collections whole.
                </p>
              </div>
              <p className="guide-source-note">
                The Superpowers column reflects the Resource Library’s earlier
                Obra review, which used SkillSpector 2.10.0 at a different
                commit and scope. Its 14 reports and 46 findings are useful
                context, not a numerical risk benchmark against this review.
              </p>
            </div>
          </section>

          <section className="guide-section" id="suppression-policy">
            <p className="guide-section-number">11</p>
            <div>
              <p className="guide-label">Tertiary recommendation</p>
              <h2>Use suppression to preserve signal, never to manufacture agreement.</h2>
              <p>
                SkillSpector can generate a baseline, remove matching findings
                before scoring, and retain suppressed items in machine-readable
                output. Its <GuideResourceLink href="https://github.com/NVIDIA/SkillSpector/blob/main/docs/SUPPRESSION.md">suppression guide</GuideResourceLink> supports exact v2 fingerprints and broader rule, path, and message globs. This review intentionally applied none, so the figures above remain the raw scanner result.
              </p>
              <ol className="skill-workflow">
                <li><strong>Keep raw</strong><span>Publish the unsuppressed report first. A suppressed score is a triage view, not the canonical security result.</span></li>
                <li><strong>Own the baseline</strong><span>Store a reviewer-controlled baseline outside the third-party artifact. Do not trust or auto-apply a baseline shipped by the skill author.</span></li>
                <li><strong>Suppress narrowly</strong><span>Prefer an exact v2 fingerprint for one adjudicated false positive. Avoid broad rule-family globs, because source drift can turn a benign phrase into a materially different finding.</span></li>
                <li><strong>Record why</strong><span>Each entry should name the pin, scanner version, finding, rationale, reviewer, review date, and expiry or re-review trigger.</span></li>
                <li><strong>Show the record</strong><span>Run the triaged view with <code>--show-suppressed</code>; suppressed findings remain excluded from the score but visible to reviewers.</span></li>
                <li><strong>Reconcile separately</strong><span>Use registry audits to challenge the adjudication. Do not suppress a local finding merely because Socket, Snyk, or Trust Hub passed it, and do not add a suppression to force matching totals.</span></li>
              </ol>
              <div className="guide-callout">
                <strong>Good candidates here</strong>
                <p>
                  The ordinary-language hits in <code>grilling</code>,
                  <code>to-questionnaire</code>, and <code>to-tickets</code>, the
                  redaction-oriented helper in <code>diagnosing-bugs</code>, and
                  the documentation matches in <code>software-factory</code> and
                  <code>pr</code> are candidates for exact, documented
                  fingerprints after a fresh manual check. Keep the
                  <code>git-guardrails-claude-code</code> matches visible: the
                  script’s fail-open behavior is real and will not be fixed
                  upstream.
                </p>
              </div>
            </div>
          </section>

          <section className="guide-section guide-conclusion" id="adoption-guide">
            <p className="guide-section-number">12</p>
            <div>
              <h2>Adopt one behavior at a time.</h2>
              <ol className="skill-workflow">
                <li><strong>Pin</strong><span>Choose an exact commit and one skill directory, not the mutable whole-repo default. Upstream now ships self-updating installs, so pin deliberately.</span></li>
                <li><strong>Read</strong><span>Inspect SKILL.md and every referenced script, template, asset, tracker contract, and package command.</span></li>
                <li><strong>Bound</strong><span>Define allowed files, network domains, tracker targets, commands, secrets, deletions, and approval points.</span></li>
                <li><strong>Adapt</strong><span>Replace assumptions that do not fit your stack. Add instruction/data separation and safe failure behavior.</span></li>
                <li><strong>Trial</strong><span>Use a non-sensitive branch or worktree, record runtime and token cost, and compare with your ordinary workflow.</span></li>
                <li><strong>Keep</strong><span>Retain only behavior that measurably improves decisions, defects, speed, or handoff quality. Re-scan and re-read the diff on every update.</span></li>
              </ol>
              <p className="guide-final">
                The collection is worth reading even if you install none of it.
                Its best contribution is a vocabulary for making agent-assisted
                engineering less vague. Its weakest assumption is that good
                prose can substitute for enforced permissions and runtime
                guardrails. It cannot.
              </p>
            </div>
          </section>

          <section className="guide-sources" id="sources" aria-labelledby="guide-sources-heading">
            <h2 id="guide-sources-heading">Sources</h2>
            <ul>
              <li><GuideResourceLink href={repositoryUrl}>Matt Pocock’s skills repository</GuideResourceLink></li>
              <li><GuideResourceLink href={repositoryUrl + "/commit/" + commit}>{`Current scan pin (December 7, 2026): ${commit}`}</GuideResourceLink></li>
              <li><GuideResourceLink href={repositoryUrl + "/commit/" + previousCommit}>{`Previous scan pin (September 15, 2026): ${previousCommit}`}</GuideResourceLink></li>
              <li><GuideResourceLink href={repositoryUrl + "/commit/" + semanticCommit}>{`Support-file and semantic-review baseline: ${semanticCommit}`}</GuideResourceLink></li>
              <li><GuideResourceLink href={repositoryUrl + "/compare/" + previousCommit + "..." + commit}>Diff between the two scan pins</GuideResourceLink></li>
              <li><GuideResourceLink href={repositoryUrl + "/blob/" + commit + "/SCOPE.md"}>Upstream SCOPE.md</GuideResourceLink></li>
              <li><GuideResourceLink href={repositoryUrl + "/tree/" + commit + "/.out-of-scope"}>Upstream out-of-scope records</GuideResourceLink></li>
              <li><GuideResourceLink href={evidenceUrl}>Machine-readable evidence index (December 7, 2026)</GuideResourceLink></li>
              <li><GuideResourceLink href={previousEvidenceUrl}>Machine-readable evidence index (September 15, 2026)</GuideResourceLink></li>
              <li><GuideResourceLink href="https://github.com/NVIDIA/SkillSpector">NVIDIA SkillSpector</GuideResourceLink></li>
              <li><GuideResourceLink href="https://github.com/NVIDIA/SkillSpector/blob/main/docs/SUPPRESSION.md">SkillSpector suppression documentation</GuideResourceLink></li>
              <li><GuideResourceLink href="https://skills.sh/mattpocock/skills">skills.sh Matt Pocock collection</GuideResourceLink></li>
              <li><GuideResourceLink href="https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html">OWASP LLM Prompt Injection Prevention Cheat Sheet</GuideResourceLink></li>
              <li><GuideResourceLink href="https://docs.rhi.zone/skills-mattpocock.html">Rhi: running skill-by-skill review</GuideResourceLink></li>
              <li><GuideResourceLink href="https://kaizencode.art/notepad/matt-pocock-skills-guide/">Kaizen Craft: critical guide</GuideResourceLink></li>
              <li><GuideResourceLink href="https://github.com/mattpocock/skills/issues/247">Issue #247: grilling severity</GuideResourceLink></li>
              <li><GuideResourceLink href="https://github.com/mattpocock/skills/issues/853">Issue #853: long interviews and context compaction</GuideResourceLink></li>
              <li><GuideResourceLink href="https://github.com/mattpocock/skills/issues/797">Issue #797: hypothesis-led confirmation request</GuideResourceLink></li>
              <li><GuideResourceLink href="https://www.reddit.com/r/vibecoding/comments/1uxvmle/superpowers_or_mattpocock/">Reddit: Superpowers or Matt Pocock discussion</GuideResourceLink></li>
              <li><GuideResourceLink href={basePath + "/guides/obra-superpowers-skillspector-review"}>Resource Library: Obra Superpowers review</GuideResourceLink></li>
            </ul>
            <p className="guide-source-note">
              SkillSpector is a preliminary static precaution. It does not prove
              publisher identity, artifact integrity, dependency resolution,
              runtime safety, model behavior, or the absence of false positives
              and false negatives. skills.sh verdicts are third-party audits of
              registry snapshots. Online reviews are practitioner evidence, not
              controlled benchmarks.
            </p>
          </section>

          <a className="guide-back" href={basePath + "/guides"}>
            ← Back to guides
          </a>
        </GuideReadingLayout>
      </article>
    </main>
  );
}
