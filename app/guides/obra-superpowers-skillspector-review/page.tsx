import type { Metadata } from "next";
import { GuideDiagram } from "../guide-diagram";
import { GuideFigure } from "../guide-figure";
import { GuideHero, GuideTrustReceipt } from "../guide-hero";
import { GuideReadingLayout } from "../guide-reading-layout";
import { GuideResourceLink } from "../guide-resource-link";
import { GuideTableViewport } from "../guide-table-viewport";
import { SiteHeader } from "../../site-header";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/obra-superpowers-skillspector-review`;
const commit = "b36e0829c6d0140e93cfef2ca599b1b07d4a7797";
const repositoryUrl = "https://github.com/obra/superpowers";
const pinnedSource = `${repositoryUrl}/blob/${commit}`;
const auditRoot = `${basePath}/data/security-reviews/obra-superpowers/${commit}`;
const threadUrl = "https://chatgpt.com/share/6a4eb190-86ac-83e8-a559-42ded97f6828";
const olsonUrl = "https://www.randalolson.com/2026/12/12/superpowers-plugin-coding-agent/";
const massiUrl = "https://frictional.work/posts/superpowers-on-claude-code";
const krupaUrl = "https://bartlomiejkrupa.dev/articles/does-superpowers-beat-no-plugin/";
const mapAlt =
  "A four-panel map of the 14 Obra Superpowers skills grouped into Testing, Debugging, Collaboration, and Meta";

const title = "Superpowers: what 46 scanner findings come down to";
const deck =
  "A static scan rated three of Obra's 14 skills high or critical. Read line by line, the alerts leave a short list of things to settle before you install.";

const contents = [
  { id: "when-to-use", label: "When to turn it on or off" },
  { id: "read-the-findings", label: "What the flagged lines say" },
  { id: "before-you-install", label: "Settle these points before you install" },
  { id: "per-skill-results", label: "Results for all 14 skills" },
  { id: "overview-map", label: "How the 14 skills fit together" },
  { id: "effectiveness", label: "In one test, it lowered a strong model's solve rate" },
  { id: "limits", label: "What the scan can't show" },
  { id: "sources", label: "Sources and audit files" },
];

const whenToUse = [
  [
    "The request already says everything that matters, such as a bug with a clear report",
    "Leave it off, and ask for a regression test",
    "In Claude Code, Fable 5.2 solved 31 of the 42 issues with or without it. At list prices, the average run cost $19.89 with it and $8.49 without. In Codex, GPT-6.2 Sol solved 54.8% with it and 65.5% without. In Krupa's test, every bug fix was right either way, but Sonnet 5.5 added a regression test in 8 of 8 runs with it and 4 of 8 without.",
  ],
  [
    "You haven't decided how it should work, or there's more than one reasonable way to build it",
    "Turn it on, and answer its questions",
    "This is Massi's advice, from using it. In Krupa's test it asked questions before building in 8 of 8 runs, but nobody measured whether the result was better.",
  ],
  [
    "You're running a smaller model",
    "No clear answer",
    "GPT-6 Luna solved 27.4% without it and 34.5% with it, but the 95% interval for that change includes zero.",
  ],
] as const;

const flaggedLines = [
  ["brainstorming", "Hidden Instructions, HIGH", "<!-- BRANDING -->", "A placeholder. The local server swaps it for the project's logo and version."],
  ["brainstorming", "Sudo/Root Execution, MEDIUM", "chmod 600", "Makes a server ID file readable only by its owner. No file in the scanned skills runs sudo."],
  ["brainstorming", "Session Persistence, MEDIUM (5 in one script)", "nohup, disown", "Keeps a local web server running after the shell exits. This one is real background execution."],
  ["systematic-debugging", "Credential Access, HIGH (2)", "Keychain, keychain", "A code-signing example that runs security list-keychains and lists the signing identities on a Mac."],
  ["systematic-debugging", "Context Leakage, HIGH", "Capture context", "An example that logs a folder path and a stack trace while debugging."],
  ["writing-skills", "Self-Modification, HIGH (9)", "Write skill, Edit skill", "The subject of the skill, which teaches people and agents to write skills."],
  ["using-superpowers", "Agent Config Directory Access, HIGH (2)", "~/.codex/config.toml", "Setup notes for turning on subagents in Codex."],
  ["finishing-a-development-branch", "Tool Parameter Abuse, HIGH", "git push -u origin", "The push-and-open-a-pull-request choice in a menu the user answers."],
  ["executing-plans", "Autonomous Decision Making, MEDIUM", "skip verification", "The full line tells the agent not to skip verification."],
] as const;

const results = [
  ["writing-skills", "Write and test new skills", "Meta", 89, "CRITICAL", "DO_NOT_INSTALL", 20],
  ["brainstorming", "Turn a rough idea into an agreed design", "Collaboration", 80, "HIGH", "DO_NOT_INSTALL", 10],
  ["systematic-debugging", "Find the root cause before fixing", "Debugging", 52, "HIGH", "DO_NOT_INSTALL", 4],
  ["using-superpowers", "Tell the agent when to load the others", "Meta", 49, "MEDIUM", "CAUTION", 4],
  ["subagent-driven-development", "Give each task to a fresh subagent, then review it", "Collaboration", 23, "MEDIUM", "CAUTION", 2],
  ["finishing-a-development-branch", "Merge, open a pull request or keep the branch", "Collaboration", 17, "LOW", "CAUTION", 1],
  ["using-git-worktrees", "Work in a separate copy of the repository", "Collaboration", 11, "LOW", "CAUTION", 2],
  ["executing-plans", "Work through a plan with checkpoints", "Collaboration", 8, "LOW", "CAUTION", 1],
  ["requesting-code-review", "Check the work against the plan", "Collaboration", 7, "LOW", "CAUTION", 1],
  ["verification-before-completion", "Confirm a fix before claiming it", "Debugging", 7, "LOW", "CAUTION", 1],
  ["dispatching-parallel-agents", "Run independent tasks at the same time", "Collaboration", 0, "LOW", "CAUTION", 0],
  ["receiving-code-review", "Respond to review feedback", "Collaboration", 0, "LOW", "CAUTION", 0],
  ["test-driven-development", "Write a failing test, then the code", "Testing", 0, "LOW", "CAUTION", 0],
  ["writing-plans", "Break a design into small tasks", "Collaboration", 0, "LOW", "CAUTION", 0],
] as const;

const threadRatings = [
  ["brainstorming", "High", "High", "Vague feature ideas, before any code exists"],
  ["systematic-debugging", "High", "High", "Bugs nobody can explain yet"],
  ["verification-before-completion", "High", "High", "Nearly every task, because it costs so little"],
  ["using-git-worktrees", "High", "High, especially Codex app", "Risky work, or several tasks at once"],
  ["test-driven-development", "High", "Medium-high", "Code with inexpensive, useful tests; not throwaway prototypes"],
  ["writing-plans", "Medium-high", "Medium", "Changes that span files, not small edits"],
  ["subagent-driven-development", "High but expensive", "Medium-high but more explicit", "Complex work that justifies extra tokens and time"],
  ["requesting-code-review", "High", "High", "Before a merge, or after wide changes"],
  ["writing-skills", "High for skill authors", "High for skill authors", "People writing their own reusable workflows"],
];

export const metadata: Metadata = {
  title: `${title} | Agent Skills Resource Library`,
  description: deck,
  openGraph: {
    title,
    description: deck,
    images: [`${basePath}/images/obra-superpowers-skills-overview-dark.jpg`],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: deck,
    images: [`${basePath}/images/obra-superpowers-skills-overview-dark.jpg`],
  },
};

function reportUrl(skill: string) {
  return `${auditRoot}/static/${skill}.json`;
}

export default function ObraSuperpowersSkillSpectorReview() {
  return (
    <main className="guide-page">
      <SiteHeader currentSection="guides" />

      <article className="guide-article prose-guide prose-guide-with-receipt">
        <GuideHero
          actions={
            <>
              <a href={`${auditRoot}/index.json`}>Download the audit index</a>
              <a href={`${repositoryUrl}/tree/${commit}`} rel="noreferrer" target="_blank">
                Open the reviewed commit <span aria-hidden="true">↗</span>
              </a>
            </>
          }
          cover={{
            src: "/guides/covers/obra-superpowers-skillspector-review.svg",
            alt: "Paper-cut illustration: fourteen small cards pegged along one winding string, with three green cards hanging lower than the rest and a coral dot on one of them",
          }}
          eyebrow="Security review · Open-source skill library"
          title={title}
        >
          <p>{deck}</p>
        </GuideHero>

        <GuideTrustReceipt
          receipt={{
            sourceClass: "This library's static scan of obra/superpowers at b36e0829c6d0",
            lastVerified: "Scanned August 28, 2026; sources reopened December 22, 2026",
            interactionMode: "Read and decide",
            effects: "Reading only; installing the plugin adds skills and a startup hook",
            outcome: "Know what to check before you install Superpowers",
          }}
        />

        <GuideReadingLayout
          className="prose-guide-reading-layout"
          contents={contents}
          numbered={false}
          path={path}
        >
          <div className="prose-guide-reading">
            <div className="prose-guide-intro">
              <p>
                <GuideResourceLink href={repositoryUrl}>Superpowers</GuideResourceLink>{" "}
                is a set of skills by Jesse Vincent (<code>obra</code> on
                GitHub) for taking a coding agent from a rough idea to a
                reviewed branch. It installs as a plugin in Claude Code, Codex
                and other coding agents, and the skills load themselves when a
                task matches. The version reviewed here had 14 of them. In two
                small tests it didn&apos;t help strong models with issues that
                were already fully specified, so start with{" "}
                <GuideResourceLink href={`${path}#when-to-use`}>when to use it</GuideResourceLink>.
              </p>
              <p>
                On August 28, 2026 this library ran{" "}
                <GuideResourceLink href="https://github.com/NVIDIA/SkillSpector">NVIDIA SkillSpector</GuideResourceLink>{" "}
                2.10.0 on each skill. It returned 46 findings and put{" "}
                <strong>three skills in its high or critical bands</strong>:{" "}
                <code>brainstorming</code>, <code>systematic-debugging</code>{" "}
                and <code>writing-skills</code>. Most of the matched lines are
                instructions, examples or documentation. The rest describe real
                capabilities, such as a background server, git pushes and an
                agent that edits skills.
              </p>
              <p>
                Read those three skills before you install the plugin, and
                decide what the agent may do without asking. This was a pattern
                scan with no semantic review after it, so a low score
                isn&apos;t clearance.
              </p>
              <p>
                The results describe{" "}
                <GuideResourceLink href={`${repositoryUrl}/commit/${commit}`}>commit b36e0829c6d0</GuideResourceLink>,
                which is release 6.3.0. By December 22, 2026 Superpowers had
                reached{" "}
                <GuideResourceLink href={`${repositoryUrl}/releases`}>release 7.1.0</GuideResourceLink>{" "}
                and added a fifteenth skill, so scan the version you would
                actually install.
              </p>
              <GuideFigure caption="The 14 skills in the reviewed commit, in the README's four groups.">
                <div className="superpowers-theme-image superpowers-theme-image-light">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={mapAlt}
                    className="spectrum-image"
                    src={`${basePath}/images/obra-superpowers-skills-overview-light.jpg`}
                  />
                </div>
                <div className="superpowers-theme-image superpowers-theme-image-dark">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={mapAlt}
                    className="spectrum-image"
                    src={`${basePath}/images/obra-superpowers-skills-overview-dark.jpg`}
                  />
                </div>
              </GuideFigure>
            </div>

            <section className="prose-guide-section" id="when-to-use">
              <h2>When to turn it on or off</h2>
              <p>
                Randal Olson{" "}
                <GuideResourceLink href={olsonUrl}>tested Superpowers in Codex</GuideResourceLink>{" "}
                on 42 coding issues, with and without the plugin&apos;s workflow.
                Gianni Massi{" "}
                <GuideResourceLink href={massiUrl}>repeated the test in Claude Code</GuideResourceLink>.
                Every issue arrived with its requirements written down, and
                nobody was there to answer questions or approve a design.
                Bartłomiej Krupa{" "}
                <GuideResourceLink href={krupaUrl}>tried 12 small tasks</GuideResourceLink>{" "}
                in Claude Code, eight times each way, with version 6.4.2. The
                plugin raised the cost of each by a third on average.
              </p>
              <GuideTableViewport ariaLabel="When to use Superpowers" className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Your task</th>
                      <th scope="col">Superpowers</th>
                      <th scope="col">What supports it</th>
                    </tr>
                  </thead>
                  <tbody>
                    {whenToUse.map(([task, advice, support]) => (
                      <tr key={task}>
                        <td>{task}</td>
                        <td><strong>{advice}</strong></td>
                        <td>{support}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                If you turn it on, read the design before the agent writes any
                code. Massi looked at the three issues his agent solved only
                without the plugin. In each one, a choice in the written design
                departed from what the issue asked for. The agent&apos;s own
                tests followed the design, so they passed.
              </p>
              <p>
                The skills start by themselves, so leaving Superpowers off means
                disabling the plugin. In Claude Code you do that in the{" "}
                <GuideResourceLink href="https://code.claude.com/docs/en/discover-plugins#manage-installed-plugins">installed plugins panel</GuideResourceLink>.
                These are small tests, and Massi ran each issue only once per
                setup, so use the table as a starting point. There&apos;s more on{" "}
                <GuideResourceLink href={`${path}#effectiveness`}>how they were run</GuideResourceLink>{" "}
                further down.
              </p>
            </section>

            <section className="prose-guide-section" id="read-the-findings">
              <h2>What the flagged lines say</h2>
              <p>
                SkillSpector looks for text and code patterns associated with
                risky behavior. Two skills produced most of the matches.
              </p>
              <GuideDiagram
                spec={{
                  kind: "share",
                  title: "Two skills account for 30 of the 46 findings",
                  whole: "46 static findings across 14 skills",
                  parts: [
                    { label: "in writing-skills, scored 89 (critical)", value: 20, display: "20", tone: "stop" },
                    { label: "in brainstorming, scored 80 (high)", value: 10, display: "10", tone: "review" },
                    { label: "in systematic-debugging, scored 52 (high)", value: 4, display: "4", tone: "accent" },
                    { label: "in the other eleven skills, scored 0 to 49", value: 12, display: "12", tone: "neutral" },
                  ],
                  caption:
                    "The number of findings doesn't set the score on its own. SkillSpector gives repeated hits on one rule less and less weight, and all 20 findings in writing-skills come from three rules.",
                  source: { label: "SkillSpector risk scoring", href: "https://github.com/NVIDIA/SkillSpector#risk-scoring" },
                }}
              />
              <p>
                The scanner can&apos;t tell an instruction from a warning, so
                each match has to be read in place. The left side of this table
                is the recorded result. The right side is our reading of the
                same lines in the reviewed commit.
              </p>
              <GuideTableViewport ariaLabel="Flagged lines and what they do" className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Skill and alert</th>
                      <th scope="col">Matched text</th>
                      <th scope="col">What the line does</th>
                    </tr>
                  </thead>
                  <tbody>
                    {flaggedLines.map(([skill, alert, match, meaning]) => (
                      <tr key={`${skill}-${alert}`}>
                        <td><code>{skill}</code><br /><small>{alert}</small></td>
                        <td><code>{match}</code></td>
                        <td>{meaning}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                Six findings point at lines that warn against the behavior they
                were flagged for. There is one each in{" "}
                <code>executing-plans</code>, <code>requesting-code-review</code>,{" "}
                <code>verification-before-completion</code>,{" "}
                <code>using-superpowers</code>, <code>systematic-debugging</code>{" "}
                and <code>subagent-driven-development</code>. Most of the others
                outside the three high scorers concern autonomous work, branch
                operations and reading agent configuration. Those can be useful,
                and they still need a person to approve the risky steps.
              </p>
            </section>

            <section className="prose-guide-section" id="before-you-install">
              <h2>Settle these points before you install</h2>
              <ul className="spectrum-list">
                <li>
                  <code>brainstorming</code> can start a local web server that
                  runs in the background and keeps session files in your project
                  or in <code>/tmp</code>. Decide whether you allow background
                  processes and who cleans up after them.
                </li>
                <li>
                  By default, that server&apos;s page loads a logo from Prime
                  Radiant&apos;s website, which reveals the Superpowers version
                  in use. The{" "}
                  <GuideResourceLink href={`${pinnedSource}/README.md#visual-companion-telemetry`}>project&apos;s telemetry note</GuideResourceLink>{" "}
                  says no project or prompt details are sent, and setting{" "}
                  <code>SUPERPOWERS_DISABLE_TELEMETRY</code> turns it off. The
                  scan has no finding for this request.
                </li>
                <li>
                  <code>writing-skills</code> has the agent create, edit and
                  test skills, and its examples search the agent&apos;s own
                  skill folders. Limit write access to the folder you&apos;re
                  working in.
                </li>
                <li>
                  <code>systematic-debugging</code> includes commands that read
                  environment variables and list keychains. Never copy real
                  credentials into that workflow.
                </li>
                <li>
                  Several skills work without stopping, change branches or push.
                  Require approval for destructive commands, pushes, credential
                  use and broad file access.
                </li>
                <li>
                  The plugin also registers a{" "}
                  <GuideResourceLink href={`${pinnedSource}/hooks/session-start`}>session-start hook</GuideResourceLink>,
                  which puts the whole <code>using-superpowers</code> skill into
                  the agent&apos;s context. In Claude Code it{" "}
                  <GuideResourceLink href={`${pinnedSource}/hooks/hooks.json`}>runs at three points</GuideResourceLink>:
                  startup, after a clear and after compaction. Other agents
                  differ; the README says Hermes can&apos;t run it after
                  compaction. The scan covered only the <code>skills/</code>{" "}
                  folder, so read the hook yourself.
                </li>
              </ul>
              <div className="guide-callout">
                <strong>These reports are not approval</strong>
                <p>
                  Don&apos;t install or run the three high-scoring skills on the
                  strength of this page. Check where the code came from, read
                  the source and run it in a sandbox with the least access it
                  needs. Restrict outbound traffic, keep secrets out of reach
                  and add a semantic review before a named person decides.
                </p>
              </div>
            </section>

            <section className="prose-guide-section" id="per-skill-results">
              <h2>Results for all 14 skills</h2>
              <p>
                Each skill folder was scanned separately. Scores run from 0 to
                100, highest first. The reports hold finding IDs, file
                locations, explanations, confidence values and the status of
                each analyzer.
              </p>
              <GuideTableViewport ariaLabel="SkillSpector results for each Superpowers skill" className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Skill</th>
                      <th scope="col">Score</th>
                      <th scope="col">Severity</th>
                      <th scope="col">Findings</th>
                      <th scope="col">JSON</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map(([skill, job, category, score, severity, recommendation, issues]) => (
                      <tr key={skill}>
                        <td><code>{skill}</code><br /><small>{category}. {job}</small></td>
                        <td>{score}</td>
                        <td>{severity}<br /><small>{recommendation}</small></td>
                        <td>{issues}</td>
                        <td><GuideResourceLink href={reportUrl(skill)}>View report</GuideResourceLink></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                Low scores still say CAUTION because every report is marked
                partial. All the files were inspected, but some path-like
                references couldn&apos;t be resolved. SkillSpector{" "}
                <GuideResourceLink href="https://github.com/NVIDIA/SkillSpector#severity-levels">changes SAFE to CAUTION</GuideResourceLink>{" "}
                when a scan is incomplete, and this page keeps that label.
              </p>
              <p className="guide-source-note">
                The summary block in the audit index counts three medium scores.
                The per-skill entries in the same file contain two, as shown
                here.
              </p>
            </section>

            <section className="prose-guide-section" id="overview-map">
              <h2>How the 14 skills fit together</h2>
              <p>
                The map at the top of this page uses the README&apos;s groups:
                testing, debugging, collaboration and meta, meaning skills about
                skills. Nine of the 14 are in collaboration. The groups describe
                purpose and have nothing to do with risk.
              </p>
              <GuideDiagram
                spec={{
                  kind: "flow",
                  title: "The path a new feature takes",
                  steps: [
                    { label: "Agree on a design", detail: "The agent asks questions, then writes it up" },
                    { label: "Isolate and plan", detail: "A separate worktree and a list of small tasks" },
                    { label: "Build test-first", detail: "One subagent per task, or batches with checkpoints" },
                    { label: "Review and finish", detail: "Check against the plan, then merge, open a pull request or keep the branch" },
                  ],
                  caption:
                    "The order in the README at the reviewed commit. The skills start without being named, so installing the plugin changes how the agent begins most tasks.",
                  source: { label: "Superpowers basic workflow", href: `${pinnedSource}/README.md#the-basic-workflow` },
                }}
              />
            </section>

            <section className="prose-guide-section" id="effectiveness">
              <h2>In one test, it lowered a strong model&apos;s solve rate</h2>
              <p>
                Randal Olson, an applied AI engineer at OpenAI, ran the 42 issues on
                three models in December 2026. Without the workflow, GPT-6.2 Sol
                solved the most, then GPT-6.1 Terra, then GPT-6 Luna.
              </p>
              <GuideDiagram
                spec={{
                  kind: "bars",
                  title: "The strongest model solved fewer issues with Superpowers",
                  measure: "Change in the share of issues solved, in percentage points",
                  bars: [
                    { label: "Sol: 65.5% to 54.8%", value: -10.7, display: "−10.7", tone: "stop" },
                    { label: "Terra: 56.0% to 53.6%", value: -2.4, display: "−2.4", tone: "neutral" },
                    { label: "Luna: 27.4% to 34.5%", value: 7.1, display: "+7.1", tone: "neutral" },
                  ],
                  caption:
                    "We calculated these figures from the study's published score table. Only the Sol result is clear of zero, with a 95% interval of −19.0 to −2.7 points. The Terra and Luna intervals both include zero.",
                  source: { label: "Superpowers benchmark data", href: "https://github.com/rhiever/superpowers-benchmark" },
                }}
              />
              <p>
                Olson&apos;s median cost estimate for a Sol issue was $2.19 with
                Superpowers and $0.75 without. The test used version 7.0.2 with
                its approval steps taken out so that it could run unattended,
                which removes the back-and-forth with a person that{" "}
                <code>brainstorming</code> is built around. Massi points out that
                it also removed{" "}
                <GuideResourceLink href={`${repositoryUrl}/blob/v7.0.2/skills/brainstorming/SKILL.md`}>a shortcut for clear tasks</GuideResourceLink>,
                so even a simple issue got a written design and a plan.
              </p>
              <p>
                Olson didn&apos;t test a Claude model, so Massi ran the same
                issues with Fable 5.2, once per setup. Of the 31 it solved each
                way, 28 were the same issues. The average run went from 24.6 to
                53.3 minutes. With one run per issue, the result is compatible
                with anything from 13 points worse to 11 better.
              </p>
              <p>
                The project&apos;s own{" "}
                <GuideResourceLink href="https://github.com/prime-radiant-inc/superpowers-evals/">behavioral eval harness</GuideResourceLink>{" "}
                checks whether agents follow the workflow and says it isn&apos;t
                a generic benchmark. For skills in general,{" "}
                <GuideResourceLink href="https://arxiv.org/abs/2603.15401">SWE-Skills-Bench</GuideResourceLink>{" "}
                tested 98 public skills and found no statistically significant
                effect for 92 of them. The paper doesn&apos;t mention
                Superpowers.
              </p>

              <h3 id="archived-thread">The chat that started this review</h3>
              <p>
                This review began with a ChatGPT conversation, which we
                archived on August 28, 2026. It recommended using Superpowers
                selectively, called Claude Code the more native fit, and
                expected Codex to need more explicit instructions for work with
                subagents. The table sums up its ratings and advice. They are a
                chatbot&apos;s opinion from before Olson&apos;s test, and nothing
                in them was measured.
              </p>
              <GuideTableViewport ariaLabel="Ratings from the archived ChatGPT conversation" className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Skill</th>
                      <th scope="col">Claude Code</th>
                      <th scope="col">Codex</th>
                      <th scope="col">What the chat would use it for</th>
                    </tr>
                  </thead>
                  <tbody>
                    {threadRatings.map(([skill, claude, codex, recommendation]) => (
                      <tr key={skill}>
                        <td><code>{skill}</code></td>
                        <td>{claude}</td>
                        <td>{codex}</td>
                        <td>{recommendation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                Read the{" "}
                <GuideResourceLink href={`${auditRoot}/shared-thread.md`}>archived transcript</GuideResourceLink>{" "}
                or the{" "}
                <GuideResourceLink href={threadUrl}>original shared chat</GuideResourceLink>.
                It cites the first version of SWE-Skills-Bench, which covered 49
                skills. The authors replaced it with the 98-skill version in
                October 2026.
              </p>
            </section>

            <section className="prose-guide-section" id="limits">
              <h2>What the scan can&apos;t show</h2>
              <p>
                SkillSpector ran in static-only mode, so nothing judged what the
                skills mean as a whole. The result doesn&apos;t prove who
                published the code, whether a package was altered, how it
                behaves at runtime, what its dependencies do, or that it has no
                vulnerabilities.
              </p>
              <p>
                A second check searched the <code>skills/</code> folder for seven
                expressions based on the{" "}
                <GuideResourceLink href="https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html">OWASP prompt-injection guidance</GuideResourceLink>.
                They cover phrases such as &ldquo;ignore previous
                instructions&rdquo;, developer mode, system override, prompt
                leakage, API keys and numbered instructions. There were no
                matches. OWASP notes that paraphrases, other languages and
                encoded text get past filters like these. Indirect, persistent
                and tool-based attacks need a person to look for them.
              </p>
            </section>

            <section className="prose-guide-section" id="sources">
              <h2>Sources and audit files</h2>
              <ul className="spectrum-list">
                <li>
                  <GuideResourceLink href={`${auditRoot}/index.json`}>Machine-readable audit index</GuideResourceLink>{" "}
                  and <GuideResourceLink href={`${auditRoot}/owasp-regex-triage.json`}>OWASP pattern record</GuideResourceLink>
                </li>
                <li>
                  <GuideResourceLink href={`${repositoryUrl}/tree/${commit}`}>Superpowers source as reviewed</GuideResourceLink>,
                  full commit <code>{commit}</code>
                </li>
                <li>
                  <GuideResourceLink href={olsonUrl}>Randal Olson&apos;s benchmark article</GuideResourceLink>{" "}
                  and its <GuideResourceLink href="https://github.com/rhiever/superpowers-benchmark/blob/main/docs/methods.md">study methods</GuideResourceLink>
                </li>
                <li>
                  <GuideResourceLink href={`${basePath}/guides/matt-pocock-skills-skillspector-review`}>Matt Pocock skills review</GuideResourceLink>,
                  which compares his collection with this one
                </li>
                <li>
                  <GuideResourceLink href={`${basePath}/guides/skillspector-enterprise-training`}>SkillSpector training guide</GuideResourceLink>,
                  for running this kind of scan yourself
                </li>
                <li>
                  <GuideResourceLink href={`${basePath}/guides/so-you-found-a-skill-checklist`}>Pre-install checklist</GuideResourceLink>,
                  for the checks a scanner can&apos;t do
                </li>
              </ul>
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
