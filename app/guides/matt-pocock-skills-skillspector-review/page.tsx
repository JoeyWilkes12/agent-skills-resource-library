import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "../../site-header";
import { GuideDiagram } from "../guide-diagram";
import { GuideFigure } from "../guide-figure";
import { GuideHero, GuideTrustReceipt } from "../guide-hero";
import { GuideReadingLayout } from "../guide-reading-layout";
import { GuideResourceLink } from "../guide-resource-link";
import { GuideTableViewport } from "../guide-table-viewport";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/matt-pocock-skills-skillspector-review`;
const commit = "b2fb44151ea2afdfc7a15b5928eff495285e2dc4";
const previousCommit = "959a8e9f1edc3adbe2f7e3054bb6fbefa6696260";
const semanticCommit = "6654f6b60cd9d5be8b54c6fafe44346dabeb3b76";
const laterCommit = "6634aff3416b6cd9cc6ac825ab68349096ff35eb";
const repositoryUrl = "https://github.com/mattpocock/skills";
const pinnedFile = `${repositoryUrl}/blob/${commit}`;
const laterChangesUrl = `${repositoryUrl}/compare/${commit}...${laterCommit}`;
const registryUrl = "https://skills.sh/mattpocock/skills";
const evidenceUrl = `${basePath}/evidence/matt-pocock-skills-review-2026-12-07.json`;
const previousEvidenceUrl = `${basePath}/evidence/matt-pocock-skills-review-2026-09-15.json`;
const scannerVersion = "SkillSpector 2.13.9";
const socialImage = `${basePath}/guides/matt-pocock-skills-skillspector-review.jpg`;

const title = "Matt Pocock’s 40 skills: start with nine";
const description =
  "His habits for interviewing, debugging and testing are worth adopting. The skills that commit code, post to your tracker or read secrets need limits first.";

type SkillReview = {
  folder: "engineering" | "productivity" | "misc" | "in-progress";
  name: string;
  /** Two to four words shown beside the name while the review is closed. */
  tag: string;
  score: number;
  severity: "LOW" | "MEDIUM" | "HIGH";
  /** Snyk's result on skills.sh, as recorded on December 7, 2026. */
  snyk: "pass" | "warn" | "fail";
  does: string;
  strength: string;
  risk: string;
  since: string;
};

const startHere: SkillReview[] = [
  {
    folder: "engineering",
    name: "codebase-design",
    tag: "Module design terms",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "Gives you and the agent shared terms for module design, such as depth, seam and locality, with tests for whether a module earns its place.",
    strength: "The deletion test is quick to apply: imagine the module gone and see whether the complexity comes back in its callers. A companion file has several subagents design the same interface in different ways.",
    risk: "The vocabulary can harden into dogma, as can the rule that one adapter isn’t yet a real seam. Let your team’s own terms and real isolation needs win.",
    since: "Instructions unchanged. One wording fix in the companion file.",
  },
  {
    folder: "engineering",
    name: "diagnosing-bugs",
    tag: "Debugging loop",
    score: 27,
    severity: "MEDIUM",
    snyk: "pass",
    does: "Makes the agent build one command that fails on your exact bug before it proposes a cause. Then it shrinks the case, ranks hypotheses, fixes the bug and adds a regression test.",
    strength: "It changes one variable at a time and removes its own debug logging afterwards. If it forces a failure by altering code, it now has to prove the change landed before trusting the failing test.",
    risk: "It may reach for curl, replayed traffic, bisection, fuzzing, stress loops or temporary instrumentation in production. Limit the environments, request rates and approvals, and redact captured logs before the agent reads them.",
    since: "Updated. The score comes from one pattern (“show instruction”) in a companion helper script that September’s single-file scan didn’t read. We judged that script’s match a false positive in September. By December 22, Snyk had failed the skill over credentials in captured logs.",
  },
  {
    folder: "productivity",
    name: "grill-me",
    tag: "Shortcut to grilling",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "A one-line command that starts the `grilling` interview.",
    strength: "It is easy to remember, and the interview rules stay in one place.",
    risk: "It does nothing unless `grilling` is installed too.",
    since: "Unchanged.",
  },
  {
    folder: "productivity",
    name: "grilling",
    tag: "Plan interview",
    score: 8,
    severity: "LOW",
    snyk: "warn",
    does: "Interviews you about a plan in rounds. Each round asks only the questions that can be answered now, and each question comes with a recommended answer.",
    strength: "The agent looks up facts and leaves the decisions to you. Questions are now worded so that “yes” accepts the recommendation, which makes a round quicker to answer.",
    risk: "It runs until every open question is settled. Nothing limits the number of rounds, and upstream has declined to add a cap, so stopping sooner is up to you. Give the subagents that look up facts read-only access.",
    since: "Updated: the “yes” wording, a fresh context for each subagent, and no instruction to keep asking while subagents explore. The scanner’s autonomy match is a false positive in context.",
  },
  {
    folder: "productivity",
    name: "handoff",
    tag: "Session handoff",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "Writes a summary of the session to the system’s temporary folder so that a fresh agent can carry on.",
    strength: "It links to specs, issues, commits and diffs instead of copying them, and asks for secrets and personal data to be redacted. The document is now dated and warns the next agent that its claims may be stale.",
    risk: "It still doesn’t say how to name the file, what to do if that name is taken, who can read it, or when to delete it. Require a new, unique file that only you can read.",
    since: "Updated. The temporary folder is now found the same way on every run. Together with the date, that covers part of September’s concern.",
  },
  {
    folder: "engineering",
    name: "pr",
    tag: "Pull request format",
    score: 8,
    severity: "LOW",
    snyk: "pass",
    does: "Gives pull request descriptions a fixed shape: the smallest picture of the change, before-and-after evidence, and how hard a bad merge would be to undo.",
    strength: "Reviewers see the change before the prose. It uses the project glossary and credits its source, Humanlayer’s show-me skill.",
    risk: "The agent loads it for every pull request it writes, so it can clash with your own template. Check screenshots and command output for secrets and personal data.",
    since: "New. The score comes from one medium finding: the credit link to show-me matched a pattern for listing other skills.",
  },
  {
    folder: "engineering",
    name: "tdd",
    tag: "Test-first loop",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "Runs a red-green loop, one test at a time, through public interfaces you agree on first. Refactoring is left to the review step.",
    strength: "Tests compare against a known value instead of repeating the code’s own calculation, and only system boundaries are mocked. Each proposed test point now comes with a line on the bugs it would and wouldn’t find.",
    risk: "One interface and one test at a time is too rigid for property tests, security tests or a mature suite. Test commands run repository code, so keep your normal sandbox.",
    since: "Updated: the trade-off notes and the glossary rename.",
  },
  {
    folder: "productivity",
    name: "wait-what",
    tag: "Plain-language retry",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "Asks the agent to explain its last message again, with context, in simple English and the project’s own terms.",
    strength: "It is a few lines long, and it asks for the missing context instead of a repeat of the same message.",
    risk: "It assumes a valid glossary file and has no fallback when one is missing or contradictory. Ask the agent to say what it changed.",
    since: "Updated for the glossary rename only.",
  },
  {
    folder: "productivity",
    name: "writing-for-agents",
    tag: "Writing agent docs",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "A reference for writing skills, AGENTS.md, CLAUDE.md and other documents that agents read.",
    strength: "It separates text the model carries on every turn from things a person has to remember, and asks whether each line changes the agent’s behavior at all. `retro` now uses it as a style guide.",
    risk: "Its claims about model priors, negation and key words are useful hypotheses, not established results. Test what you write with it, and add your own rules for tool security.",
    since: "Unchanged.",
  },
];

const useWithControls: SkillReview[] = [
  {
    folder: "engineering",
    name: "ask-matt",
    tag: "Skill router",
    score: 0,
    severity: "LOW",
    snyk: "warn",
    does: "Suggests which skill or sequence fits your situation, from building an idea to fixing a bug, sorting issues, researching or long-range planning.",
    strength: "It explains when to continue, start fresh, hand off, use a subagent or compact the context. It now has to read a skill’s instructions before describing it or skipping its steps.",
    risk: "It still sends credential and provisioning work to `wizard`, and assumes the companion skills are installed and current. Treat its route as advice.",
    since: "Updated. The merge-conflict route is gone. `implement-spec`, `pr` and `retro` are now part of the main route.",
  },
  {
    folder: "engineering",
    name: "code-review",
    tag: "Two-part review",
    score: 0,
    severity: "LOW",
    snyk: "warn",
    does: "Reviews everything changed since a point you name, once against your coding standards and, if there is a spec, once against that.",
    strength: "It checks that the comparison point exists first. Keeping the two reviews apart stops a tidy diff from hiding the wrong feature. Reviewers now start with a fresh context and must find every standards file.",
    risk: "Issue text, commit messages and diffs reach the subagents with no instruction to treat them as data. Redact secrets, give the reviewers no tools, check their output, and run a separate security review when you need one.",
    since: "Updated. It now covers uncommitted and untracked files, so more can reach the reviewers. Snyk moved from fail to warn.",
  },
  {
    folder: "engineering",
    name: "grill-with-docs",
    tag: "Interview plus glossary",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "Runs the `grilling` interview together with `domain-modeling`, so that agreed terms and decisions are written into the repository.",
    strength: "It deals with vague work and with vocabulary that disappears when the session ends.",
    risk: "The skill itself is one line. Its order, failure handling and permissions all come from the two skills it calls, including the rule that deletes decision records.",
    since: "Instructions unchanged. It behaves differently because the skills it calls were updated.",
  },
  {
    folder: "engineering",
    name: "improve-codebase-architecture",
    tag: "Refactoring survey",
    score: 0,
    severity: "LOW",
    snyk: "fail",
    does: "Surveys a codebase for modules worth deepening, shows the candidates in an HTML report, then interviews you about the one you pick.",
    strength: "It explores before it prescribes, ties each candidate to files, and waits for your choice before designing an interface.",
    risk: "The report opens on your machine as soon as it’s written. It loads Tailwind’s CDN script with no fixed version and Mermaid by major version only, and sets Mermaid’s security level to “loose”. Escape repository text, and use local or pinned copies. The interview then edits your glossary as you talk and brings in `domain-modeling`, with its rule for deleting decision records. Review those changes as a diff.",
    since: "Only wording changed where the risk is concerned. Snyk now fails it for the loose setting, which independently confirms our September concern.",
  },
  {
    folder: "engineering",
    name: "prototype",
    tag: "Throwaway prototype",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "Builds a small throwaway program or screen to answer one design question.",
    strength: "It treats logic and interface questions differently, asks for variants that really differ, and keeps prototype code apart from production code.",
    risk: "A prototype on an existing route can keep real sign-in and data access while leaving out tests and error handling. Use made-up data and rewrite anything you promote.",
    since: "Updated. The short summaries were cut, so the agent has to read the full logic or interface instructions.",
  },
  {
    folder: "engineering",
    name: "research",
    tag: "Cited research notes",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "Sends a question to a background agent and saves a Markdown file in the repository with a source for each claim.",
    strength: "It favors primary sources and leaves a file you can check, instead of findings lost in a chat.",
    risk: "Web pages and source code can carry hidden instructions, and a background agent writes a lasting file. Limit the domains and tools, and review the file before anyone relies on it. The agent can also start agents of its own, and upstream leaves limiting that to the host, so set a depth limit there.",
    since: "Updated. The background agent now starts with a fresh context.",
  },
  {
    folder: "engineering",
    name: "retro",
    tag: "Session review",
    score: 0,
    severity: "LOW",
    snyk: "warn",
    does: "Looks back over a session and suggests improvements to the agent’s setup: pointers, automated checks, coding standards, instruction files, tools and access.",
    strength: "Mechanical mistakes become automated checks, and written standards are kept for judgment calls. Run directly, it only recommends.",
    risk: "It may search the session logs on your machine. It’s told to read the session you name, or the current one, but it has no rule on consent or redaction and nothing enforces that scope. `chief-of-staff` runs it and then acts on the results itself, so start `retro` yourself or add an approval step.",
    since: "Moved from in-progress into the plugin. It now closes the main workflow after a build or bug fix.",
  },
  {
    folder: "engineering",
    name: "setup-matt-pocock-skills",
    tag: "Project setup",
    score: 7,
    severity: "LOW",
    snyk: "warn",
    does: "Sets up the issue tracker, triage labels and document layout that the other engineering skills expect.",
    strength: "It looks before it asks, supports GitHub, GitLab, local Markdown and custom trackers, and shows a draft before writing. It now refuses to file issues in the upstream repository from a fork.",
    risk: "It edits AGENTS.md or CLAUDE.md, may run `git init` and add a remote, and creates labels on your tracker. It writes the single-glossary layout without asking, unless it finds several separate domains in the code. Review the files it writes as security configuration.",
    since: "Updated. It offers to rename an old CONTEXT.md, uses GitHub’s own sub-issues and blocking links, and lists external pull requests through the REST API. Its Socket audit, dated December 5, is two days older than its latest change. The score comes from the ordinary words “without asking” in the layout step.",
  },
  {
    folder: "productivity",
    name: "teach",
    tag: "Learning workspace",
    score: 0,
    severity: "LOW",
    snyk: "warn",
    does: "Sets up a folder for learning a topic over several sessions, with a mission, lessons, quizzes, sources and a record of progress.",
    strength: "It builds in spacing, recall practice and mixed topics, and pitches each lesson just beyond what you know. Correct quiz answers no longer sit in a predictable position.",
    risk: "Lessons are HTML files that can run scripts, and learning records can be private. The skill also fetches web resources and points you to communities. Check the content and approve anything external.",
    since: "Updated: fixed workspace paths, fairer quizzes, and an unused glossary format removed.",
  },
  {
    folder: "productivity",
    name: "to-questionnaire",
    tag: "Questions for others",
    score: 17,
    severity: "LOW",
    snyk: "pass",
    does: "Turns a gap in your knowledge into a questionnaire for the one person who can fill it.",
    strength: "It asks you only who the questions are for and what you need back, then aims the document at that gap.",
    risk: "It writes to the current folder without checking the destination, an existing file or privacy.",
    since: "Unchanged. The scanner matched the ordinary phrase “always answer”, a false positive.",
  },
  {
    folder: "engineering",
    name: "to-spec",
    tag: "Conversation to spec",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "Turns a finished conversation into a spec with a problem, user stories, scope, project terms and test points, then publishes it to your tracker.",
    strength: "It keeps the reasoning you’ve already done instead of starting the questions again, and its template is fuller than a generic product document.",
    risk: "It says not to interview you but also to confirm the test points with you, and it publishes without a separate final check. Preview, redact and approve before it posts.",
    since: "Unchanged.",
  },
  {
    folder: "engineering",
    name: "to-tickets",
    tag: "Spec to tickets",
    score: 17,
    severity: "LOW",
    snyk: "warn",
    does: "Splits a spec into thin end-to-end tickets, each naming the tickets that block it, and asks you to approve the breakdown.",
    strength: "Tickets with explicit dependencies are easier to act on than a flat checklist, and wide refactors get their own sequence. On an issue tracker, tickets made from an existing issue now become its sub-issues.",
    risk: "It reads outside issues and comments as if they were trusted. Clean the ticket text and add a final check before publishing.",
    since: "Updated: sub-issues, native blocking links and an optional parent section. The scanner’s tool-chaining match is still a false positive about refactoring order.",
  },
  {
    folder: "engineering",
    name: "wayfinder",
    tag: "Long-range planning",
    score: 0,
    severity: "LOW",
    snyk: "warn",
    does: "Plans work too large for one session as a map of decision tickets, then resolves them as their blockers clear.",
    strength: "It fixes the destination first, marks unclear areas as unclear, uses the tracker’s own dependencies, and claims a ticket before work starts.",
    risk: "Research results and tracker text are untrusted, and its research subagents push branches to your remote without a pull request. Confirm remote writes, and keep credentials and their locations out of tickets.",
    since: "Updated: cleaner labels, real cross-references, pushed research branches and fresh-context subagents.",
  },
];

const hardenFirst: SkillReview[] = [
  {
    folder: "engineering",
    name: "domain-modeling",
    tag: "Glossary and decisions",
    score: 0,
    severity: "LOW",
    snyk: "fail",
    does: "Keeps a project glossary, now called GLOSSARY.md, and records lasting decisions as architecture decision records (ADRs).",
    strength: "It tests your terms against edge cases and the code itself, and offers an ADR only when a decision is hard to reverse, surprising and a real trade-off.",
    risk: "It tells the agent to delete an ADR when the code moves on or the record doesn’t meet the bar, without asking. Later agents will also trust these files. Require confirmation before a deletion, and review glossary edits as a diff.",
    since: "Updated. CONTEXT.md became GLOSSARY.md, the ADR status field was dropped, and the deletion rule is new. Snyk now fails the skill for that rule, and the instruction is in the source.",
  },
  {
    folder: "engineering",
    name: "implement",
    tag: "Build a ticket",
    score: 0,
    severity: "LOW",
    snyk: "warn",
    does: "Fetches a ticket and its spec, builds it test-first, runs the checks, commits, reviews, then commits the fixes.",
    strength: "It is short and tied to tests and a two-part review. It now states the ticket’s title before starting and asks when a reference is unclear.",
    risk: "It runs the repository’s own type checks and tests, and it commits before the review, so unreviewed work lands on the branch. It doesn’t check for a clean tree, an isolated branch or scope, and asks for no final approval. Use a sandbox and a separate worktree, and read the exact staged diff.",
    since: "Updated. It now fetches tickets and specs from the tracker, which brings other people’s text into the context. Snyk warns about that path.",
  },
  {
    folder: "engineering",
    name: "implement-spec",
    tag: "Build a whole spec",
    score: 0,
    severity: "LOW",
    snyk: "warn",
    does: "Gives each ticket to a fresh subagent in its own worktree, merges the results into one branch, reviews the whole change, then finishes the pull request or resolves the tickets.",
    strength: "It starts only tickets whose blockers are done, uses a separate subagent for merges, and reviews the combined result. It’s the most developed build process in the collection.",
    risk: "It’s also the most autonomous. Nothing limits how many subagents run, and exploration notes are saved outside the repository. If there is a draft pull request, it rewrites it, posts its review and marks it ready. If there isn’t, it resolves the tickets. Approve the plan, cap and sandbox the subagents, and read the final diff before either happens.",
    since: "Moved from in-progress into the plugin. Subagents now do all the building and debugging, and it can take a pull request from draft to ready.",
  },
  {
    folder: "engineering",
    name: "triage",
    tag: "Issue sorting",
    score: 0,
    severity: "LOW",
    snyk: "warn",
    does: "Moves issues through set states and separates work an agent can do from decisions only a person can make.",
    strength: "Comments say they come from an AI, existing work is checked, and a maintainer responds to each recommendation. External pull requests stay out unless you turn them on.",
    risk: "With pull requests on, it checks out the contributor’s branch and runs its tests or commands, with no isolation or trust decision first. Keep it to reading issues unless a pull request is sandboxed and approved.",
    since: "Nothing changed where the risk is concerned, only the glossary name. Gen Agent Trust Hub, which cites dynamic and remote code execution, and Snyk both warned in September and again on December 7. By December 22 both failed it.",
  },
  {
    folder: "engineering",
    name: "wizard",
    tag: "Setup script generator",
    score: 26,
    severity: "MEDIUM",
    snyk: "fail",
    does: "Writes an interactive Bash script that walks a person through steps only they can do, such as credentials, dashboards, migrations and cutovers.",
    strength: "New .env files are readable only by their owner (mode 0600), values are quoted, the script stops when input runs out, and the whole file is parsed before the first prompt.",
    risk: "While planning, it reads .env files, which puts live secrets in the model’s context. The script opens unchecked URLs, reads and writes whatever path ENV_FILE names (even through a symlink), puts key names into a search pattern unescaped, and stores values line by line. Keep it as a local tool you’ve reviewed.",
    since: "The instructions are unchanged, and one change to the template fixed five problems. Snyk now fails it for reading .env files. The score comes from the template’s .env access and a missing tool-scope declaration.",
  },
];

const beta: SkillReview[] = [
  {
    folder: "in-progress",
    name: "chief-of-staff",
    tag: "Delegation and memory",
    score: 0,
    severity: "LOW",
    snyk: "fail",
    does: "Hands every task to fresh background subagents and keeps a dated wiki as memory between sessions.",
    strength: "Each claim in the wiki carries a date or a commit, and superseded claims are kept, so old information is visibly old.",
    risk: "It runs `retro` on a sample of sessions, then decides which findings to act on. That contradicts its own rule that changes to its setup start as offers. Later agents will trust the wiki, and text from your tracker reaches its build step. Keep `retro` advisory and review wiki edits.",
    since: "New. Snyk fails it (CRITICAL label, 0.30 risk) for the self-approved step, which is in the source. Upstream renamed it `ea` on December 15, after this review, and kept that step.",
  },
  {
    folder: "in-progress",
    name: "claude-handoff",
    tag: "Background handoff",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "Summarizes the current work and starts a new Claude background agent to continue straight away.",
    strength: "It asks for redaction and points to existing documents. The summary now goes through a temporary file, so characters in it no longer run as shell commands.",
    risk: "The file’s contents are still expanded into a command-line argument, so the summary shows in the process list. Pass it through standard input or a protected file, and approve before a background agent starts.",
    since: "Updated. The shell-injection half of September’s concern is fixed. The process-list half remains.",
  },
  {
    folder: "in-progress",
    name: "loop-me",
    tag: "Workflow specs",
    score: 7,
    severity: "LOW",
    snyk: "pass",
    does: "Interviews you about recurring work and writes a spec for each loop under `workflows/`.",
    strength: "Terms such as trigger, checkpoint and brief are useful, and it doesn’t force AI or a schedule where neither belongs.",
    risk: "The spec format is loosely defined, and it can create, edit and delete specs with no rule for confirmation or recovery. Confirm before it deletes or rewrites one.",
    since: "Unchanged. The score comes from the ordinary words “without asking”, used to describe a finished spec.",
  },
  {
    folder: "in-progress",
    name: "perfect-docs",
    tag: "Documentation target",
    score: 0,
    severity: "LOW",
    snyk: "warn",
    does: "Describes what a complete documentation site for a library contains, and the automated checks that keep it true to the code.",
    strength: "Each fact has one home, concepts appear in the order a reader needs them, and five checks can be automated: examples, coverage, cross-links, links and redirects.",
    risk: "It takes guide topics from issues, discussions and chat, which carry outsiders’ text. A restructure can move or delete many pages, so plan redirects and review the URL list first.",
    since: "New. Snyk warns about the issue and chat sources.",
  },
  {
    folder: "in-progress",
    name: "setup-ts-deep-modules",
    tag: "TypeScript boundaries",
    score: 7,
    severity: "LOW",
    snyk: "warn",
    does: "Installs dependency-cruiser and enforces TypeScript packages whose subfolders stay private behind root entry files.",
    strength: "It proves the rules work by making the check pass, fail and pass again, and it merges with an existing configuration. It now catches type-only deep imports and explains a run that checked no modules.",
    risk: "The layout is opinionated, the `npx` dependency isn’t pinned, the proof breaks a test file for a moment, and many project files change.",
    since: "Updated. Its Socket audit, dated August 19, is older than its latest change. The score comes from the unpinned `npx` command.",
  },
  {
    folder: "in-progress",
    name: "software-factory",
    tag: "Agent system design",
    score: 25,
    severity: "MEDIUM",
    snyk: "warn",
    does: "Defines terms for designing a group of agents that take tickets, pull requests and scheduled jobs through to a merge.",
    strength: "It starts slowly: automated checks, automated review and human review come first, then one throttled trigger at a time. Repeat runs are capped before a person steps in, and each task has to say how duplicate work is prevented.",
    risk: "It sends the agent to research products on the open web, and a real factory needs broad tracker, git and runner credentials. Use it as design vocabulary, and give each task its own narrow token.",
    since: "New. The score comes from the words “access tokens” in a survey of git hosts and a `docker run` example with no version tag. Both are documentation, not code that runs.",
  },
  {
    folder: "in-progress",
    name: "writing-beats",
    tag: "Article, beat by beat",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "Builds an article from your raw notes one short section at a time, with you choosing each next step.",
    strength: "It settles what readers already know and offers only next steps that build on it, which gives the author unusually tight control.",
    risk: "It takes many turns, doesn’t save its record of what readers know, and has no rule for citations or for hidden instructions in the notes. Keep sources with the notes.",
    since: "Unchanged.",
  },
  {
    folder: "in-progress",
    name: "writing-fragments",
    tag: "Raw material",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "Interviews you and collects separate fragments for an article without forcing an outline.",
    strength: "It keeps collecting separate from structuring, adds to the file instead of rewriting it, and preserves your edits.",
    risk: "It adds to the file without asking, records no sources, has no stopping point, and may keep sensitive conversation. Have it show each write and label its sources.",
    since: "Unchanged.",
  },
  {
    folder: "in-progress",
    name: "writing-shape",
    tag: "Notes to article",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "Turns raw notes into a separate article, one paragraph or block at a time.",
    strength: "It leaves your notes untouched, discusses the format of each block, names missing evidence, and rereads the file before each write.",
    risk: "It takes many turns, its record of what readers know stays in the chat, and it doesn’t check attribution for quotes or paraphrases. Record sources and treat the notes as untrusted data.",
    since: "Unchanged.",
  },
];

const frozen: SkillReview[] = [
  {
    folder: "misc",
    name: "git-guardrails-claude-code",
    tag: "Git command blocker",
    score: 62,
    severity: "HIGH",
    snyk: "pass",
    does: "Installs a Claude Code hook meant to block destructive Git commands.",
    strength: "The goal is right, and it asks whether to cover one project or all of them.",
    risk: "The script only looks for text such as “git push”. Global options, aliases, indirect calls and other destructive commands get past it, and if `jq` is missing it blocks nothing. Use Claude Code’s own deny rules, or a hook that allows only known commands.",
    since: "Unchanged, and now frozen. The score counts the blocked-command strings in both the instructions and the script, and the settings.json path in the instructions.",
  },
  {
    folder: "misc",
    name: "migrate-to-shoehorn",
    tag: "TypeScript test casts",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "Replaces unsafe casts in TypeScript tests with helpers from the Shoehorn library.",
    strength: "It is narrow and easy to read, and it treats deliberately wrong test data separately from ordinary fixtures.",
    risk: "The package version isn’t pinned, finding casts with a text search is fragile, and `fromAny` bypasses type checks by design. Review every cast and run the full test suite.",
    since: "Unchanged, and now frozen.",
  },
  {
    folder: "misc",
    name: "scaffold-exercises",
    tag: "Course folders",
    score: 0,
    severity: "LOW",
    snyk: "pass",
    does: "Creates or reorganizes exercise folders to match one project’s course layout.",
    strength: "The rules for naming, required files, lint checks and moves are specific.",
    risk: "Paths from your plan go straight into file commands, it runs the project’s own lint command, and it always commits. Check the paths and that command, preview the folders, and approve what is staged and committed.",
    since: "Unchanged, and now frozen.",
  },
  {
    folder: "misc",
    name: "setup-pre-commit",
    tag: "Pre-commit hooks",
    score: 12,
    severity: "LOW",
    snyk: "pass",
    does: "Installs Husky, lint-staged and Prettier, and runs your repository’s checks before each commit.",
    strength: "It adapts to your package manager and keeps an existing formatter configuration.",
    risk: "The `npx` tools have no pinned version, which is a real supply-chain lead. Hooks and repository scripts run code, and the “stage all” step can pick up unrelated work. Pin the tools and review what is staged.",
    since: "Unchanged, and now frozen. Upstream deleted it on December 14, after this review.",
  },
];

const reviewGroups = [
  {
    id: "start-here",
    heading: "Start here (9)",
    intro: "Good first choices, with the ordinary care you’d give any instructions an agent follows. `grill-me` needs `grilling` beside it, and `tdd` sometimes calls `codebase-design`.",
    reviews: startHere,
  },
  {
    id: "use-with-controls",
    heading: "Use with controls (13)",
    intro: "Worth having once you limit what they can read, write and post.",
    reviews: useWithControls,
  },
  {
    id: "harden-first",
    heading: "Harden first (5)",
    intro: "Change the instructions before you rely on these.",
    reviews: hardenFirst,
  },
  {
    id: "beta-evaluate-only",
    heading: "Beta: evaluate only (9)",
    intro: "Public experiments outside the plugin. The repository warns that any of them may be changed or withdrawn at any time, and a low scan score doesn’t alter that.",
    reviews: beta,
  },
  {
    id: "frozen-fork-to-fix",
    heading: "Frozen: fork to fix (4)",
    intro: "Upstream closes every issue and pull request against these. Fix your own copy or leave them out.",
    reviews: frozen,
  },
];

const approvalRows = [
  ["domain-modeling", "Deletes a decision record that no longer matches the code. `grill-with-docs` and `improve-codebase-architecture` load this skill, so it applies there too.", "Ask before any record is deleted."],
  ["to-spec", "Publishes the spec to your tracker with no separate final check.", "Preview and redact, then approve the post."],
  ["implement", "Runs the repository’s checks and commits to the current branch, then runs the review.", "Work in a sandboxed, separate worktree and read the staged diff."],
  ["implement-spec", "Runs subagents in parallel with no upper limit, then marks its draft pull request ready or, without one, resolves the tickets.", "Approve the plan, cap the subagents, and read the final diff before that last step."],
  ["triage", "Runs a contributor’s code when external pull requests are turned on.", "Leave them off, or sandbox and approve each one."],
] as const;

const concernRows = [
  ["resolving-merge-conflicts", "“Always resolve; never abort” removed the recovery path.", "Resolved by removal", "The skill was deleted from the repository, and `ask-matt` no longer routes to it."],
  ["claude-handoff", "The summary was passed as a command-line argument, which allowed quoting injection and showed it in the process list.", "Partly fixed", "A temporary file and `--` stop the shell from running the summary. The expanded text is still visible in the process list."],
  ["handoff", "The file name, name clashes, permissions, retention and cleanup were unspecified.", "Partly fixed", "The folder is found the same way each time and reported, and the document is dated with a staleness warning. The other points remain open."],
  ["wizard", "Unvalidated URLs, any ENV_FILE path, keys used in a regex, newline values, default file permissions, and continuing at end of input.", "Partly fixed", "Mode 0600 on new files, single-quoted values and stopping at end of input have landed. URL checks, the ENV_FILE path, regex keys and reading .env files while planning remain."],
  ["grilling", "No limit on rounds, and no way to stop before every question is settled.", "Partly fixed; caps declined", "The “yes” wording shortens rounds. Upstream records hard question limits as out of scope."],
  ["implement", "Commits without a clean-tree check, isolation or approval.", "Not fixed", "It now commits before the review, then commits fixes on top."],
  ["triage", "Checks out external pull requests and runs contributor code.", "Not fixed", "Pull request intake stays off by default. When it’s on, the run step is unchanged. Trust Hub and Snyk still warned about it on December 7."],
  ["improve-codebase-architecture", "Unpinned CDN assets and loose Mermaid security.", "Not fixed", "Unchanged. Snyk now fails the skill for the loose setting."],
  ["code-review", "Untrusted issue, pull request and diff text reaches subagents without a boundary.", "Not fixed; scope widened", "Uncommitted and untracked files now join the reviewed set."],
  ["git-guardrails-claude-code", "The block list fails open.", "Won’t fix", "The misc folder is frozen, and upstream closed the bypass reports as out of scope."],
  ["setup-pre-commit", "Unpinned `npx` tools and a “stage all” step.", "Won’t fix", "Frozen with the rest of misc. Deleted upstream on December 14."],
] as const;

const registryRows = [
  ["Gen Agent Trust Hub", "39", "1", "0"],
  ["Socket", "40", "0", "0"],
  ["Snyk", "22", "14", "4"],
  ["Worst result per skill", "22", "14", "4"],
  ["Worst result per skill, September", "29", "7", "1"],
] as const;

const comparisonRows = [
  ["Operating model", "A toolbox you pick from. You start most of the orchestrating skills by hand, though `chief-of-staff` (beta) tries a mode that delegates everything.", "One integrated way of working. `using-superpowers` makes checking for a skill part of the default procedure."],
  ["What we reviewed", "40 folders: 27 plugin skills, four frozen misc utilities and nine skills marked in progress.", "14 closely connected skills, at the commit in this library’s earlier review."],
  ["Discovery", "Interviews, project vocabulary, decision records, architecture terms and long-range decision maps.", "Brainstorming that leads straight into plans and execution."],
  ["Execution", "Strong on test-first work and diagnosis. Parallel work in worktrees is now a supported skill (`implement-spec`), with `retro` after it.", "Worktrees, subagents, plan execution, review, branch finishing and verification are more guarded as a system."],
  ["Control and overhead", "Easier to adopt one skill, edit it and stop. You do more of the assembly and configuration.", "More consistent guardrails and handoffs, with more process, context and subagents, and more ways to spend tokens."],
  ["Suits", "Experienced engineers who want thinking tools and already have a workflow they like.", "Teams or people who want a repeatable procedure from start to finish."],
] as const;

const installCommand = `npx skills@1.10.1 add \\
  ${repositoryUrl}/tree/${commit}/skills/productivity/grilling \\
  --copy`;

const contents = [
  { id: "recommendation", label: "What we recommend" },
  { id: "main-workflow", label: "Where the workflow needs you" },
  { id: "adoption-guide", label: "Install one skill at a time" },
  { id: "skill-reviews", label: "All 40 reviews" },
  { id: "security-review", label: "What the scans found" },
  { id: "third-party-audits", label: "Registry evidence" },
  { id: "whats-changed", label: "What changed since September" },
  { id: "concern-status", label: "September concerns, rechecked" },
  { id: "community-feedback", label: "What other users report" },
  { id: "superpowers-comparison", label: "Compared with Superpowers" },
  { id: "suppression-policy", label: "Suppression policy" },
  { id: "sources", label: "Sources and limits" },
];

export const metadata: Metadata = {
  title: `${title} | Agent Skills Resource Library`,
  description,
  openGraph: { title, description, images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

/** Renders `backticked` words in review text as inline code. */
function withCode(text: string): ReactNode[] {
  return text.split("`").map((part, index) => (index % 2 ? <code key={index}>{part}</code> : part));
}

function SkillReviewList({ reviews }: { reviews: SkillReview[] }) {
  return (
    <div className="skill-review-list">
      {reviews.map((review) => (
        <details className="guide-callout skill-review-detail" key={review.name}>
          <summary>
            <code>{review.name}</code>
            <span>{review.tag}</span>
          </summary>
          <p>{withCode(review.does)}</p>
          <p><strong>Strength:</strong> {withCode(review.strength)}</p>
          <p><strong>Risk:</strong> {withCode(review.risk)}</p>
          <p><strong>Since September:</strong> {withCode(review.since)}</p>
          <p className="guide-source-note">
            {scannerVersion}: {review.score} / {review.severity}. Snyk on December 7: {review.snyk}. Folder: {review.folder}.{" "}
            <GuideResourceLink href={`${repositoryUrl}/tree/${commit}/skills/${review.folder}/${review.name}`}>
              Open the reviewed version
            </GuideResourceLink>
          </p>
        </details>
      ))}
    </div>
  );
}

/** A comparison table whose first column names the row. */
function ReviewTable({
  codeRows = false,
  headers,
  label,
  rows,
}: {
  codeRows?: boolean;
  headers: string[];
  label: string;
  rows: readonly (readonly string[])[];
}) {
  return (
    <GuideTableViewport ariaLabel={label} className="spectrum-table-wrap">
      <table className="spectrum-table">
        <thead>
          <tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells]) => (
            <tr key={name}>
              <td>{codeRows ? <code style={{ overflowWrap: "normal" }}>{name}</code> : <strong>{name}</strong>}</td>
              {cells.map((cell, index) => <td key={headers[index + 1]}>{withCode(cell)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </GuideTableViewport>
  );
}

export default function MattPocockSkillsSkillSpectorReview() {
  return (
    <main className="guide-page">
      <SiteHeader currentSection="guides" />

      <article className="guide-article prose-guide prose-guide-with-receipt">
        <GuideHero
          actions={
            <>
              <a href={repositoryUrl} rel="noreferrer" target="_blank">
                Open the repository <span aria-hidden="true">↗</span>
              </a>
              <a className="guide-hero-download" href={evidenceUrl}>
                Download the evidence
              </a>
            </>
          }
          cover={{
            src: "/guides/covers/matt-pocock-skills-skillspector-review.svg",
            alt: "Paper-cut illustration: a tray with forty places for small square tiles, three of them sitting crooked, and nine green tiles lifted out and lined up on a strip below",
          }}
          eyebrow="Guide · Skill-by-skill review"
          title={title}
        >
          <p>{description}</p>
        </GuideHero>

        <GuideTrustReceipt
          receipt={{
            sourceClass: "This library’s review of mattpocock/skills at one commit",
            lastVerified: "Reviewed December 7, 2026; links checked December 22",
            interactionMode: "Read and plan",
            effects: "Reading only; the install command copies a skill into your project",
            outcome: "Choose which skills to install, limit or leave out",
          }}
        />

        <GuideReadingLayout className="prose-guide-reading-layout" contents={contents} numbered={false} path={path}>
          <div className="prose-guide-reading">
            <div className="prose-guide-intro">
              <p>
                Matt Pocock’s <GuideResourceLink href={repositoryUrl}>skills repository</GuideResourceLink> is
                a set of small instruction files for coding agents. One interviews you about a plan, another
                debugs from a failing test, another splits a spec into tickets. We scanned all 40 and judged
                each one from its text.
              </p>
              <p>
                Don’t install the whole set by default. Nine skills are good first choices. Thirteen more help once
                you limit what they can read and write. The other 18 need changes, are still experiments, or
                are no longer maintained.
              </p>
              <p>
                This page describes the repository at{" "}
                <GuideResourceLink href={`${repositoryUrl}/commit/${commit}`}>commit b2fb44151ea2</GuideResourceLink>,
                reviewed on December 7, 2026. By December 22 it had{" "}
                <GuideResourceLink href={laterChangesUrl}>23 newer commits</GuideResourceLink>, which deleted{" "}
                <code>setup-pre-commit</code> and renamed <code>chief-of-staff</code> to <code>ea</code>.
              </p>
              <GuideFigure caption="This picture sums up our first review, from September 1, 2026, which covered 37 skills. Its counts, scores and starting list have changed since. The text on this page describes the December review of all 40.">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="Summary of the September 1, 2026 review titled Matt Pocock Skills for AI Agents, showing the 37-skill map, the supported workflow, six recommended starting skills, a key to the recommendations, security notes, the scan scores and three steps for adopting the skills"
                  className="spectrum-image"
                  src={socialImage}
                />
              </GuideFigure>
            </div>

            <section className="prose-guide-section" id="recommendation">
              <h2>Nine to try first, 13 to limit, 18 to hold back</h2>
              <GuideDiagram
                spec={{
                  kind: "share",
                  title: "Our recommendation for each of the 40 skills",
                  whole: "40 skills, grouped by what to do before you rely on them",
                  parts: [
                    { value: 9, display: "9", label: "Start here: good first choices, with ordinary care", tone: "ready" },
                    { value: 13, display: "13", label: "Use with controls: limit what they read, write and post", tone: "accent" },
                    { value: 5, display: "5", label: "Harden first: change the instructions", tone: "review" },
                    { value: 9, display: "9", label: "Beta: evaluate only, because upstream calls them unfinished", tone: "neutral" },
                    { value: 4, display: "4", label: "Frozen: fork to fix, because upstream no longer maintains them", tone: "stop" },
                  ],
                  caption: "The labels are our judgment from reading each skill, not a scanner verdict. The first three groups are the 27 skills in the plugin. The other 13 sit outside it.",
                }}
              />
              <p>
                Seven of the nine carry most of the value: <code>grilling</code>, <code>diagnosing-bugs</code>,{" "}
                <code>tdd</code>, <code>codebase-design</code>, <code>handoff</code>,{" "}
                <code>writing-for-agents</code> and the new <code>pr</code>. The other two,{" "}
                <code>grill-me</code> and <code>wait-what</code>, are short prompts that are handy to have.
              </p>
              <p>Three warnings matter more than the rest:</p>
              <ul className="spectrum-list">
                <li>
                  Don’t rely on <code>git-guardrails-claude-code</code> to stop destructive commands. Its block
                  list is easy to get around, and it isn’t maintained.
                </li>
                <li>
                  Don’t run <code>wizard</code> unchanged. It reads your <code>.env</code> files while it plans,
                  which puts live secrets in the model’s context.
                </li>
                <li>
                  Add a confirmation to <code>domain-modeling</code>. It tells the agent to delete old decision
                  records without asking.
                </li>
              </ul>
              <p>
                The gaps have a common cause. These skills are short, editable instructions, and they assume the
                agent’s host will supply permissions, isolation, input checks, secret handling and final
                approval. Three months of upstream work improved many details and left that assumption in place.
              </p>
              <GuideFigure caption="The whole recommendation on one page, as of December 7, 2026.">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="Forty slabs on a shelf form five stacks: 9 Start here, 13 Use with controls, 5 Harden first, 9 Beta and 4 Frozen. A green tray under the first stack names nine skills to start with, and a list below gives three warnings."
                  className="spectrum-image"
                  decoding="async"
                  height={1526}
                  loading="lazy"
                  src={`${basePath}/guides/visuals/matt-pocock-40.webp`}
                  style={{ marginInline: "auto", maxWidth: 620 }}
                  width={1228}
                />
              </GuideFigure>
            </section>

            <section className="prose-guide-section" id="main-workflow">
              <h2>Where the main workflow needs your approval</h2>
              <p>
                The collection’s own router, <code>ask-matt</code>, sends most work along one route from an idea to a
                reviewed change. Work you can finish in one session goes from the interview straight to{" "}
                <code>implement</code>. Bigger work adds a spec and tickets, as the diagram shows.
              </p>
              <GuideDiagram
                spec={{
                  kind: "flow",
                  title: "The main workflow for work that takes several sessions",
                  steps: [
                    { label: "grill-with-docs", detail: "Interviews you, records agreed terms as you go, and offers a decision record when one is warranted" },
                    { label: "to-spec, then to-tickets", detail: "Publish a spec and its tickets to your tracker", tone: "review" },
                    { label: "implement or implement-spec", detail: "Write code and commit or merge it before the final review", tone: "review" },
                    { label: "code-review", detail: "Checks the change against your standards and the spec" },
                    { label: "pr", detail: "Shapes the pull request description" },
                    { label: "retro", detail: "Suggests new checks and standards" },
                  ],
                  loop: "The suggestions you accept from retro become checks or standards for the next build.",
                  caption: "Put an approval in front of publishing and building, and in front of any decision record deleted during the interview. After the interview you can detour through prototype. Work also comes in from triage, diagnosing-bugs and wayfinder.",
                  source: { label: "ask-matt, reviewed version", href: `${pinnedFile}/skills/engineering/ask-matt/SKILL.md` },
                }}
              />
              <p>
                These five steps act without asking at the point where you’d want a say. The last column is our
                suggestion.
              </p>
              <ReviewTable
                codeRows
                headers={["Skill", "What it does on its own", "What to add"]}
                label="Steps that act without asking, and the control to add"
                rows={approvalRows}
              />
              <p>
                Text from outside your team enters at several of these steps too. Issues, pull requests, web
                pages and diffs can carry instructions meant for the agent, and none of these skills tells it
                to treat that text as data. OWASP’s{" "}
                <GuideResourceLink href="https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html">
                  prompt injection cheat sheet
                </GuideResourceLink>{" "}
                explains how to separate the two.
              </p>
            </section>

            <section className="prose-guide-section" id="adoption-guide">
              <h2>Install one skill at a fixed commit</h2>
              <p>
                The Claude Code and Codex plugin installs all 27 supported skills and updates itself. If you
                want one skill that stays as you reviewed it, copy its files instead. The{" "}
                <GuideResourceLink href={`${repositoryUrl}/blob/${laterCommit}/README.md`}>current README</GuideResourceLink>{" "}
                documents a command for that. This is the same command filled in for <code>grilling</code> at the
                commit we reviewed. We haven’t run it.
              </p>
              <pre className="prose-guide-code">
                <code data-language="bash">{installCommand}</code>
              </pre>
              <ol className="spectrum-list spectrum-ordered-list">
                <li>
                  Choose one skill and one commit. Check which others it calls: <code>grill-me</code> needs{" "}
                  <code>grilling</code>, and <code>implement</code> calls <code>tdd</code> and{" "}
                  <code>code-review</code>.
                </li>
                <li>
                  Read its <code>SKILL.md</code> and every script, template, tracker file and package command it
                  refers to.
                </li>
                <li>
                  Decide which files, commands, domains, tracker projects and secrets it may touch, and which
                  actions and deletions need your approval.
                </li>
                <li>
                  Rewrite what doesn’t fit your stack. Tell the agent to treat issues, pages and diffs as data,
                  and say what should happen when a step fails.
                </li>
                <li>
                  Try it on a branch or worktree with nothing sensitive in it. Record the time and token cost,
                  and compare them with the way you work now.
                </li>
                <li>
                  Keep it if decisions, defects, speed or handoffs measurably improve. Read the diff and scan
                  again before every update.
                </li>
              </ol>
            </section>

            <section className="prose-guide-section" id="skill-reviews">
              <h2>All 40 skills, reviewed one by one</h2>
              <p>
                Open a skill to see what it does, its main strength and risk, what changed since September, and
                its recorded scan results. Skills are listed alphabetically inside each group.
              </p>
              {reviewGroups.map((group) => (
                <div key={group.id}>
                  <h3 id={group.id}>{group.heading}</h3>
                  <p>{withCode(group.intro)}</p>
                  <SkillReviewList reviews={group.reviews} />
                </div>
              ))}
            </section>

            <section className="prose-guide-section" id="security-review">
              <h2>Four of the five skills to harden scored zero</h2>
              <p>
                We scanned each of the 40 skill folders with{" "}
                <GuideResourceLink href="https://github.com/NVIDIA/SkillSpector">NVIDIA SkillSpector</GuideResourceLink>{" "}
                2.13.9, which matches text against known risk patterns. The scan covered scripts and templates
                as well as <code>SKILL.md</code>. It found 19 matches: 36 skills scored LOW, three MEDIUM and
                one HIGH.
              </p>
              <GuideDiagram
                spec={{
                  kind: "bars",
                  title: "The scan score and our recommendation often disagree",
                  measure: `${scannerVersion} risk score out of 100, static scan`,
                  bars: [
                    { label: "git-guardrails-claude-code (frozen)", value: 62, display: "62 / HIGH", tone: "stop" },
                    { label: "diagnosing-bugs (start here)", value: 27, display: "27 / MEDIUM", tone: "ready" },
                    { label: "wizard (harden first)", value: 26, display: "26 / MEDIUM", tone: "review" },
                    { label: "software-factory (beta)", value: 25, display: "25 / MEDIUM", tone: "neutral" },
                    { label: "domain-modeling (harden first)", value: 0, display: "0 / LOW", tone: "review" },
                    { label: "implement (harden first)", value: 0, display: "0 / LOW", tone: "review" },
                    { label: "implement-spec (harden first)", value: 0, display: "0 / LOW", tone: "review" },
                    { label: "triage (harden first)", value: 0, display: "0 / LOW", tone: "review" },
                  ],
                  caption: "The other 32 skills scored between 0 and 17. The instructions to delete decision records and to run a stranger’s pull request produced no finding in these scans.",
                  source: { label: "December 7 evidence file", href: evidenceUrl },
                }}
              />
              <p>
                The matches go wrong in the other direction as well. Most are ordinary phrases or documentation,
                and each review above explains its own. The exceptions are the block list in{" "}
                <code>git-guardrails-claude-code</code>, the <code>.env</code> access in <code>wizard</code> and
                the unpinned <code>npx</code> tools in <code>setup-pre-commit</code>, which are real leads.
              </p>
              <h3>What the scans covered</h3>
              <ul className="spectrum-list">
                <li>
                  All 40 folder scans finished with 100% file coverage. In 21 of them, some content was only
                  partly parsed.
                </li>
                <li>
                  The OWASP patterns for direct prompt injection and data leakage matched nothing, and there
                  were no invisible or bidirectional Unicode characters.
                </li>
                <li>
                  Scores can’t be compared with September’s. That review used version 2.11.2 and scanned single{" "}
                  <code>SKILL.md</code> files. <code>diagnosing-bugs</code> and{" "}
                  <code>git-guardrails-claude-code</code> score higher now because their scripts are included.
                </li>
                <li>
                  A separate scan of the whole repository scored 100 / CRITICAL and was partial, at 99.1%
                  coverage. The cause is a set of advisories for <code>cross-spawn</code> 7.0.6 in the
                  maintainer’s release tooling, which isn’t installed with any skill. The rest are
                  documentation and block-list matches.
                </li>
              </ul>
              <h3>What our judgment rests on</h3>
              <p>
                An agent running locally read the 21 changed and four new skills, both their diffs and their
                full text. For the 15 whose <code>SKILL.md</code> hadn’t changed, we relied on
                September’s reading, which goes back to a complete review of supporting files at{" "}
                <GuideResourceLink href={`${repositoryUrl}/commit/${semanticCommit}`}>commit 6654f6b60cd9</GuideResourceLink>.
                Eleven of those keep their September recommendation. The other four are the misc skills, which moved
                to “Frozen” when upstream stopped maintaining them.
              </p>
              <p>
                We ran the scans directly on the reviewing machine, without the Docker isolation used in September. They used static mode only
                (<code>--no-llm</code>), with nothing suppressed. No repository code ran, and nothing was sent to
                an outside model for review.
              </p>
            </section>

            <section className="prose-guide-section" id="third-party-audits">
              <h2>Registry evidence: Snyk’s four failures point at real instructions</h2>
              <p>
                The <GuideResourceLink href={registryUrl}>skills.sh collection page</GuideResourceLink> links to
                audits from three providers. On December 7 we opened all 40 listings and all 120 audit pages.
              </p>
              <ReviewTable
                headers={["Provider", "Pass", "Warn", "Fail"]}
                label="Registry audit results by provider"
                rows={registryRows}
              />
              <p>We found the instruction behind each of the four Snyk failures in the source:</p>
              <ul className="spectrum-list">
                <li>
                  <GuideResourceLink href={`${registryUrl}/domain-modeling`}>domain-modeling</GuideResourceLink>{" "}
                  deletes decision records without asking.
                </li>
                <li>
                  <GuideResourceLink href={`${registryUrl}/chief-of-staff`}>chief-of-staff</GuideResourceLink>{" "}
                  acts on its own <code>retro</code> findings without approval.
                </li>
                <li>
                  <GuideResourceLink href={`${registryUrl}/improve-codebase-architecture`}>improve-codebase-architecture</GuideResourceLink>{" "}
                  turns Mermaid’s security setting to “loose”, a concern we raised in September.
                </li>
                <li>
                  <GuideResourceLink href={`${registryUrl}/wizard`}>wizard</GuideResourceLink> reads{" "}
                  <code>.env</code> files while planning, which is a separate risk from the template problems we
                  were tracking.
                </li>
              </ul>
              <p>
                Trust Hub’s one warning was for{" "}
                <GuideResourceLink href={`${registryUrl}/triage`}>triage</GuideResourceLink>, which runs code from
                external pull requests. Read Snyk’s CRITICAL label with care: each one was an E004 finding
                (possible prompt injection) scored at 0.30, which Snyk’s own text calls medium risk. It means a person should look, and it isn’t
                evidence of malicious intent.
              </p>
              <p>
                A pass is no more final. On December 7 all three providers passed{" "}
                <GuideResourceLink href={`${registryUrl}/git-guardrails-claude-code`}>git-guardrails-claude-code</GuideResourceLink>{" "}
                and <code>setup-pre-commit</code>, although upstream’s own records list ways around the first.
                Socket’s audits of <code>setup-matt-pocock-skills</code> and <code>setup-ts-deep-modules</code> were
                older than the skill’s latest change. We found no such lag for the other 38 skills. No listing could be tied to the exact commit we reviewed.
              </p>
              <h3>The results had moved two weeks later</h3>
              <p>
                When we reopened the listings on December 22, Snyk showed 17 passes, 17 warnings and six
                failures. <code>triage</code> and <code>diagnosing-bugs</code> had joined the failures, and{" "}
                <code>git-guardrails-claude-code</code> had dropped to a warning. Trust Hub had moved{" "}
                <code>triage</code> from warn to fail. Snyk’s{" "}
                <GuideResourceLink href="https://www.skills.sh/mattpocock/skills/diagnosing-bugs/security/snyk">diagnosing-bugs audit</GuideResourceLink>{" "}
                says captured logs can carry credentials into the model’s context, so redact them before the
                agent reads them.
              </p>
              <p>
                Six skills changed result in those two weeks, and none of the six had changed upstream.
                Editorial inference: much of the rise since September reflects stricter or less consistent
                auditing, not riskier skills. Read the audit’s reason and check it against the source.
              </p>
            </section>

            <section className="prose-guide-section" id="whats-changed">
              <h2>What changed between September and December</h2>
              <p>
                Our September 15 review used{" "}
                <GuideResourceLink href={`${repositoryUrl}/commit/${previousCommit}`}>commit 959a8e9f1edc</GuideResourceLink>{" "}
                and covered the 37 skills we knew of. Its download couldn’t show whether there were more, so in
                December we listed every <code>SKILL.md</code> in a full clone. Over the{" "}
                <GuideResourceLink href={`${repositoryUrl}/compare/${previousCommit}...${commit}`}>next 135 commits</GuideResourceLink>,
                15 <code>SKILL.md</code> files stayed exactly the same, 19 were edited in place, two moved and
                changed, four were added and one was removed. The plugin reached version 1.3.2 and lists 27
                skills: 20 for engineering and seven for productivity.
              </p>
              <ul className="spectrum-list">
                <li>
                  <code>implement-spec</code> and <code>retro</code> moved into the plugin, and <code>pr</code> is
                  new. <code>resolving-merge-conflicts</code>, with its rule never to abort a merge, is gone.
                </li>
                <li>
                  <code>chief-of-staff</code>, <code>software-factory</code> and <code>perfect-docs</code> are new
                  experiments.
                </li>
                <li>
                  The glossary file is now <code>GLOSSARY.md</code> instead of <code>CONTEXT.md</code>. If you set
                  up a repository under the old name, rename the file. The setup skill offers to do it.
                </li>
                <li>
                  Seven skills now start each subagent with a fresh context instead of a copy of the
                  conversation, so less leaks from one role to another.
                </li>
                <li>
                  Upstream published a{" "}
                  <GuideResourceLink href={`${pinnedFile}/SCOPE.md`}>scope policy</GuideResourceLink>. It keeps
                  only issues that report an observed failure, closes proposals for new skills, and freezes the
                  misc folder. Automated checks now parse every <code>SKILL.md</code> header the way the installer
                  does.
                </li>
                <li>
                  Upstream also{" "}
                  <GuideResourceLink href={`${pinnedFile}/.out-of-scope/subagent-recursion.md`}>declined recursion limits</GuideResourceLink>{" "}
                  after users reported <code>research</code> and <code>code-review</code> subagents starting more
                  subagents. No skill will stop that for you, so set a depth limit in the agent’s host.
                </li>
              </ul>
            </section>

            <section className="prose-guide-section" id="concern-status">
              <h2>Eleven September concerns, rechecked</h2>
              <p>
                Of the 11 weaknesses we named in September, five were fixed in full or in part, four are
                unchanged, and two won’t be fixed because upstream froze those skills. The four unchanged ones
                were still in the main branch on December 22.
              </p>
              <ReviewTable
                codeRows
                headers={["Skill", "September concern", "December status", "Evidence"]}
                label="September concerns and their December status"
                rows={concernRows}
              />
              <p>
                “Won’t fix” and “caps declined” come from the repository’s own{" "}
                <GuideResourceLink href={`${repositoryUrl}/tree/${commit}/.out-of-scope`}>out-of-scope records</GuideResourceLink>.
                Each status reflects the text of the skill. We didn’t test how the skills behave when they run.
              </p>
            </section>

            <section className="prose-guide-section" id="community-feedback">
              <h2>Users praise the debugging skill and tire of long interviews</h2>
              <p>
                These are community reports, and most describe earlier versions with different skill names. We
                favored detailed adoption notes and upstream issues over star counts and launch posts.
              </p>
              <ul className="spectrum-list">
                <li>
                  <GuideResourceLink href="https://docs.rhi.zone/skills-mattpocock.html">Rhi’s running review</GuideResourceLink>,
                  based on an April copy, kept the architecture terms, the step that explores before proposing,
                  and the habit of updating documents during the conversation. It dropped decision records and the
                  TypeScript parts. It also skipped <code>tdd</code> and <code>grill-me</code>, two of our first
                  choices, because that team’s tests check invariants and its adapted <code>domain-model</code>{" "}
                  skill already covered the interview.
                </li>
                <li>
                  <GuideResourceLink href="https://kaizencode.art/notepad/matt-pocock-skills-guide/">Kaizen Craft’s critical guide</GuideResourceLink>{" "}
                  (July) rates <code>diagnosing-bugs</code> as the best-written skill in the set and advises
                  picking a few skills instead of installing them all. It also points out that nobody in the
                  discussion it cites had tested the elaborate phrasing against a plain version.
                </li>
                <li>
                  One user reported a{" "}
                  <GuideResourceLink href="https://github.com/mattpocock/skills/issues/247">12-hour interview</GuideResourceLink>.
                  Another answered 40 to 50 questions, ran into{" "}
                  <GuideResourceLink href="https://github.com/mattpocock/skills/issues/853">context compaction</GuideResourceLink>{" "}
                  and got a spec that had drifted from the agreed decisions. The maintainer’s reply there says to
                  keep the interview, spec and tickets in one context window, or to use <code>wayfinder</code>{" "}
                  when the work is too big for that.
                </li>
                <li>
                  A third user asked the agent to{" "}
                  <GuideResourceLink href="https://github.com/mattpocock/skills/issues/797">propose one hypothesis</GuideResourceLink>{" "}
                  and ask for confirmation. That was closed, and upstream has declined{" "}
                  <GuideResourceLink href={`${pinnedFile}/.out-of-scope/question-limits.md`}>hard question limits</GuideResourceLink>.
                  It did change the wording so that “yes” accepts a recommendation.
                </li>
                <li>
                  Two issues, #301 and #898, report ways past the Git guardrail: global options, and a missing{" "}
                  <code>jq</code>. Both are closed in the{" "}
                  <GuideResourceLink href={`${pinnedFile}/.out-of-scope/frozen-misc-skills.md`}>frozen skills record</GuideResourceLink>,
                  and both match what we found in September.
                </li>
                <li>
                  <GuideResourceLink href="https://www.reddit.com/r/vibecoding/comments/1uxvmle/superpowers_or_mattpocock/">One Reddit thread</GuideResourceLink>{" "}
                  reports higher token use with Superpowers and better discovery of edge cases with{" "}
                  <code>grill-me</code>. Replies suggest taking one or two skills and adapting them.
                </li>
              </ul>
              <p>
                Editorial inference: the lasting value is in the engineering vocabulary and the way decisions are
                structured, more than in the exact wording. Results will depend on your model, your
                repository, your tool permissions, and how willing you are to answer questions and prune.
              </p>
            </section>

            <section className="prose-guide-section" id="superpowers-comparison">
              <h2>Matt Pocock versus Obra Superpowers</h2>
              <p>
                Both collections cover discovery, planning, testing, debugging, review and work with several
                agents. They differ on how much of that should be mandatory. With <code>implement-spec</code> and{" "}
                <code>retro</code> in the plugin, Matt Pocock’s set now covers more of the build than it did in
                September.
              </p>
              <ReviewTable
                headers={["Question", "Matt Pocock", "Obra Superpowers"]}
                label="Matt Pocock’s skills compared with Obra Superpowers"
                rows={comparisonRows}
              />
              <p>
                You can combine them. Take <code>grilling</code>, <code>domain-modeling</code> (with the deletion
                check), <code>diagnosing-bugs</code>, <code>pr</code> and the architecture terms from here, and
                worktree isolation, plan execution, verification and branch finishing from Superpowers. Remove
                duplicate rules for brainstorming, planning, testing and review instead of stacking both sets.
              </p>
              <p>
                The Superpowers column comes from our{" "}
                <GuideResourceLink href={`${basePath}/guides/obra-superpowers-skillspector-review`}>Obra Superpowers review</GuideResourceLink>,
                which used SkillSpector 2.10.0 on a different commit and scope. Its 14 reports and 46 findings are
                context. They can’t be compared with the numbers on this page.
              </p>
            </section>

            <section className="prose-guide-section" id="suppression-policy">
              <h2>Suppression policy for repeat scans</h2>
              <p>
                If you scan these skills regularly, the same harmless matches will come back each time.
                SkillSpector can record accepted findings in a baseline file and leave them out of the score. Its{" "}
                <GuideResourceLink href="https://github.com/NVIDIA/SkillSpector/blob/main/docs/SUPPRESSION.md">suppression guide</GuideResourceLink>{" "}
                explains the format. We suppressed nothing, so every figure here is the raw result.
              </p>
              <ul className="spectrum-list">
                <li>Publish the raw report first. A score with findings removed is a working view, not the security result.</li>
                <li>
                  Keep the baseline outside the skill you’re scanning and under your own control. Don’t accept one
                  that ships with the skill.
                </li>
                <li>
                  Suppress one judged finding at a time, by its exact v2 fingerprint. A broad pattern can also
                  hide a new and different finding after an update.
                </li>
                <li>
                  Record the commit, scanner version, finding, reason, reviewer, date and when to look again.
                </li>
                <li>
                  Run the scan with <code>--show-suppressed</code> so reviewers can still see what was left out.
                </li>
                <li>
                  Don’t suppress a finding because a registry audit passed the skill, or to make two totals match.
                </li>
              </ul>
              <p>
                After a fresh check, the candidates here are the ordinary phrases in <code>grilling</code>,{" "}
                <code>to-questionnaire</code> and <code>to-tickets</code>, the helper script in{" "}
                <code>diagnosing-bugs</code>, and the documentation matches in <code>software-factory</code> and{" "}
                <code>pr</code>. Keep the <code>git-guardrails-claude-code</code> matches visible, because that
                problem is real and upstream won’t fix it.
              </p>
            </section>

            <section className="prose-guide-section" id="sources">
              <h2>Sources, evidence files and limits</h2>
              <ul className="spectrum-list">
                <li>
                  <GuideResourceLink href={evidenceUrl}>December 7 evidence file</GuideResourceLink>: every skill’s
                  file hash, scan result and registry result
                </li>
                <li>
                  <GuideResourceLink href={previousEvidenceUrl}>September 15 evidence file</GuideResourceLink>: the
                  same record for the previous review
                </li>
                <li>
                  <GuideResourceLink href={`${basePath}/guides/so-you-found-a-skill-checklist`}>Checklist for a new skill</GuideResourceLink>:
                  questions to answer before you install anything
                </li>
                <li>
                  <GuideResourceLink href={`${basePath}/guides/vercel-skills-sh-security-check`}>Reading registry audits</GuideResourceLink>:
                  how we collect the skills.sh results
                </li>
                <li>
                  <GuideResourceLink href={`${basePath}/guides/skillspector-skill-demo-v2`}>Our scanning workflow</GuideResourceLink>:
                  how the static scan and the reading fit together
                </li>
              </ul>
              <p>
                A SkillSpector scan is a first check. It can’t confirm who published a skill, whether its files or
                dependencies are intact, or how it behaves when it runs, and it produces both false alarms and
                misses. The skills.sh results are third-party audits of registry copies. Online reviews are
                practitioners’ experience, not controlled tests.
              </p>
            </section>
          </div>

          <a className="guide-back" href={`${basePath}/#guides`}>
            ← Back to guides
          </a>
        </GuideReadingLayout>
      </article>
    </main>
  );
}
