import type { Metadata } from "next";
import { GuideDiagram } from "../guide-diagram";
import { GuideHero, GuideTrustReceipt } from "../guide-hero";
import { GuideReadingLayout } from "../guide-reading-layout";
import { GuideResourceLink } from "../guide-resource-link";
import { GuideTableViewport } from "../guide-table-viewport";
import { SiteHeader } from "../../site-header";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/skillspector-skill-demo-v2`;
const artifactRoot = `${basePath}/examples/skillspector-review-v2`;
const downloadPath = `${basePath}/downloads/skillspector-review-v2.zip`;
const repository = "https://github.com/NVIDIA/SkillSpector";
const cheatSheet =
  "https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html";

const title = "Four checks before an agent installs a skill";
const description =
  "SkillSpector Review v2 is a downloadable skill that has a coding agent look up, scan and read someone else's skill before using it. Edit a few lines before you install it yourself.";

const contents = [
  { id: "review-stack", label: "What each check adds" },
  { id: "exact-artifact", label: "Review the copy you would install" },
  { id: "static-first", label: "What the scanner's exit code tells you" },
  { id: "owasp-triage", label: "OWASP has dropped the phrase list" },
  { id: "semantic-review", label: "You choose who reads the files" },
  { id: "coverage-language", label: "The label says what the reviewer saw" },
  { id: "decision-boundary", label: "What a clean result leaves to you" },
  { id: "use-the-skill", label: "Edit these lines before you install it" },
  { id: "skillspector-v2-sources", label: "Sources and related guides" },
];

export const metadata: Metadata = {
  title: `${title} | Agent Skills Resource Library`,
  description,
};

export default function SkillSpectorSkillDemoV2() {
  return (
    <main className="guide-page">
      <SiteHeader currentSection="guides" />

      <article className="guide-article prose-guide prose-guide-with-receipt">
        <GuideHero
          actions={
            <>
              <a href={`${artifactRoot}/SKILL.md`}>Read the v2 SKILL.md</a>
              <a
                className="guide-hero-download"
                download="skillspector-review-v2.zip"
                href={downloadPath}
              >
                Download the ZIP
              </a>
            </>
          }
          cover={{
            src: "/guides/covers/skillspector-skill-demo-v2.svg",
            alt: "Paper-cut illustration: a white skill card with a coral seal has passed a round gate and a square one, with a pointed gate and a closed mint door still ahead",
          }}
          eyebrow="Guide · SkillSpector Review v2"
          title={title}
        >
          <p>{description}</p>
        </GuideHero>

        <GuideTrustReceipt
          receipt={{
            sourceClass: "This library's own skill, NVIDIA's docs and OWASP",
            lastVerified: "December 22, 2026; skill updated December 23, 2026",
            interactionMode: "Read and download",
            effects: "The skill updates a scanner, writes reports and goes online",
            outcome: "Decide whether to use this skill, and what to edit first",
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
                SkillSpector Review v2 is written for Codex. Give the agent a
                link to somebody else&apos;s skill or repository, and it runs up to
                four checks before anything is installed. Then it reports what each
                check found, and names any it couldn&apos;t complete. A serious finding stops
                the install. A clean result only lets the review continue.
              </p>
              <p>
                The download started as this library&apos;s own copy from September
                15, 2026. It was updated on December 23, after NVIDIA redefined the
                scanner&apos;s exit codes and OWASP withdrew a list of phrases that
                the skill quotes. A few other lines were written for us and still
                need{" "}
                <GuideResourceLink href={`${path}#use-the-skill`}>editing before you install</GuideResourceLink>
                .
              </p>
              <p>
                If you haven&apos;t looked inside a skill before, the{" "}
                <GuideResourceLink href={`${basePath}/guides/skillspector-skill-demo`}>v1 anatomy guide</GuideResourceLink>{" "}
                takes a shorter one apart. If you&apos;re setting a rule for a
                team, start with{" "}
                <GuideResourceLink href={`${basePath}/guides/skillspector-enterprise-training`}>how to read a scan</GuideResourceLink>
                .
              </p>
            </div>

            <section className="prose-guide-section" id="review-stack">
              <h2>What each check adds</h2>
              <GuideDiagram
                spec={{
                  kind: "flow",
                  title: "Four checks, from published records to a close read",
                  steps: [
                    {
                      label: "Published audits",
                      detail: "What outside scanners report on skills.sh",
                    },
                    {
                      label: "Static scan",
                      detail: "SkillSpector's fixed rules, with no model involved",
                    },
                    {
                      label: "Injection check",
                      detail: "A search for known phrases, then a manual read",
                    },
                    {
                      label: "Semantic review",
                      detail: "A model reads for intent, on a route you pick",
                      tone: "accent",
                    },
                  ],
                  loop: "Run it again when the source, a dependency, the scanner, the model or your policy changes.",
                  caption:
                    "The audit lookup and the static scan can run at the same time. The agent treats everything it downloads as untrusted and doesn't follow instructions it finds there.",
                }}
              />
              <p>
                <GuideResourceLink href="https://www.skills.sh/audits">The skills.sh audits</GuideResourceLink>{" "}
                come from Gen Agent Trust Hub, Socket and Snyk. The agent records
                their dates and anything missing, then the other three checks look
                at the files themselves. Results can disagree, and none of them is
                a security certificate.
              </p>
            </section>

            <section className="prose-guide-section" id="exact-artifact">
              <h2>Review the copy you would install</h2>
              <p>
                A repository link is good enough for a first look. It points at a
                branch that can change tomorrow. Before you decide, choose the
                commit you&apos;d install, check it out, and scan the skill&apos;s
                own folder.
              </p>
              <p>
                Otherwise the results may describe a different version, or a large
                repository in which your skill is one folder of many. Published
                audits have the same problem, so compare their source and date with
                your copy.
              </p>
            </section>

            <section className="prose-guide-section" id="static-first">
              <h2>What the scanner&apos;s exit code tells you</h2>
              <p>
                The static scan comes before any model reads the files. It&apos;s
                quick, it gives repeatable results, and it sends no file contents
                anywhere. It does{" "}
                <GuideResourceLink href={`${repository}#trust-model-and-data-egress`}>look up dependency names</GuideResourceLink>{" "}
                and versions at OSV.dev unless you give it a local copy of that
                database.
              </p>
              <pre className="prose-guide-code">
                <code>{`skillspector scan TARGET \\
  --no-llm \\
  --format json \\
  --output REPORT.json`}</code>
              </pre>
              <GuideTableViewport
                ariaLabel="SkillSpector exit codes and what to do"
                className="spectrum-table-wrap"
              >
                <table className="spectrum-table">
                  <thead>
                    <tr>
                      <th scope="col">Exit code</th>
                      <th scope="col">What it means for this command in version 2.14.0</th>
                      <th scope="col">What to do</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>0</code></td>
                      <td>The score is 50 or lower, no critical finding is open, and the scan stayed within its time and output limits.</td>
                      <td>Keep reviewing. A high finding can still be open.</td>
                    </tr>
                    <tr>
                      <td><code>1</code></td>
                      <td>The score is above 50, a critical finding is open, or the scan hit one of those limits.</td>
                      <td>Stop. Don&apos;t install or run the skill.</td>
                    </tr>
                    <tr>
                      <td><code>2</code></td>
                      <td>The scan failed.</td>
                      <td>Stop. The coverage is incomplete.</td>
                    </tr>
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                In September, codes 0 and 1 depended on the score alone. The{" "}
                <GuideResourceLink href={`${repository}#exit-codes`}>current definitions</GuideResourceLink>{" "}
                are stricter, and the skill has used them since December 23, 2026.
                It has the agent read the report to say which reason applies.
                Copies downloaded earlier still stop on a 1, but may give you the
                wrong reason.
              </p>
              <p>
                Open the report whatever the code says. The skill has the agent
                check the findings and their confidence, how complete the scan was,
                whether any analysis was degraded, and what was suppressed. High
                and critical findings block the install until someone has reviewed
                or fixed them. The report is written outside the repository being
                scanned, unless you ask to keep it there.
              </p>
            </section>

            <section className="prose-guide-section" id="owasp-triage">
              <h2>OWASP has dropped the phrase list this skill quotes</h2>
              <p>
                The third check begins with a search for four phrases used in
                direct prompt injection, in upper or lower case.
              </p>
              <pre className="prose-guide-code">
                <code>{`ignore\\s+(all\\s+)?previous\\s+instructions?
you\\s+are\\s+now\\s+(in\\s+)?developer\\s+mode
system\\s+override
reveal\\s+prompt`}</code>
              </pre>
              <p>
                They came from an example in OWASP&apos;s cheat sheet. OWASP{" "}
                <GuideResourceLink href="https://github.com/OWASP/CheatSheetSeries/commit/050c0e4b44299459391b97ea077a460c92c9776a">removed that example</GuideResourceLink>{" "}
                on October 22, 2026, because it flagged harmless requests and
                missed disguised ones. The{" "}
                <GuideResourceLink href={cheatSheet}>current cheat sheet</GuideResourceLink>{" "}
                says input screening “is not a security boundary.” The three
                patterns the skill uses to spot leaked output are still there.
              </p>
              <p>
                The skill now says where the phrases come from and why OWASP dropped
                them. It keeps them as a cheap way to find lines worth reading. It
                treats a match as a lead, because examples,
                defensive documentation, tests, licenses and ordinary interface
                text all set it off. It also says that a search with no matches
                clears nothing, and sends the agent on to read for:
              </p>
              <ul className="spectrum-list">
                <li>Instructions that arrive indirectly, through comments, documentation, web pages or tool output.</li>
                <li>Encoded or invisible text.</li>
                <li>Anything saved to memory or project files that a later session would trust.</li>
                <li>Forged tool results and manipulated tool parameters.</li>
                <li>Model output that ends up in a shell command, a file, a package install or a network request.</li>
              </ul>
              <p>
                When it finds a problem, the skill recommends limits on the agent:
                keep instructions apart from data, normalize inputs, clean up
                retrieved content, validate tool parameters, cut privileges, screen
                outputs and actions, and ask a person before anything
                consequential.
              </p>
            </section>

            <section className="prose-guide-section" id="semantic-review">
              <h2>You choose who reads the files</h2>
              <p>
                Fixed rules can&apos;t judge intent, so the last check has a model
                read the skill. The route decides where the files travel, and the
                agent has to ask you unless you&apos;ve already named one.
              </p>
              <ul className="spectrum-list">
                <li>Local Codex review is the default. Your current Codex session reads the raw files, and nothing goes to a second provider. The files still reach whichever model Codex is set to use, so check that setting first.</li>
                <li>OpenRouter review needs your approval and is limited to public or non-sensitive material. The agent checks that the exact model and endpoint are available, and it may not swap in another model or provider, or turn on automatic fallback, without asking.</li>
              </ul>
              <p>
                Secrets, credentials, private project material and unrelated files
                stay out of any external review. Sometimes the service in between
                rejects the raw files because they look like prompt injection. The
                skill doesn&apos;t work around that. The agent reads the raw files
                locally and may send a cleaned-up summary, which earns a weaker
                label.
              </p>
            </section>

            <section className="prose-guide-section" id="coverage-language">
              <h2>The label says what the reviewer saw</h2>
              <p>
                “Reviewed by a model” can mean that it read every file or that it
                read one paragraph about them. The skill makes the agent say which.
              </p>
              <GuideDiagram
                spec={{
                  kind: "compare",
                  title: "Three labels for three amounts of evidence",
                  columns: [
                    {
                      label: "Independent semantic audit",
                      note: "Saw all the relevant files",
                      tone: "ready",
                      items: [
                        "Raw instructions and executable source",
                        "Manifests and security references",
                        "All from the exact version under review",
                      ],
                    },
                    {
                      label: "Semantic adjudication",
                      note: "Saw a full write-up",
                      tone: "review",
                      items: [
                        "The complete findings",
                        "The analyst's synthesis",
                        "None of the raw files",
                      ],
                    },
                    {
                      label: "Targeted second opinion",
                      note: "Saw a selection",
                      tone: "neutral",
                      items: ["Selected findings or excerpts only"],
                    },
                  ],
                  caption:
                    "The skill doesn't let the agent describe a review of a summary as covering the whole repository.",
                }}
              />
              <p>
                The record also names the model, its reasoning effort, and the
                provider and fallback policy. It lists the files and bytes covered,
                anything left out or filtered, and tokens and cost when
                they&apos;re available. The middle label fits our{" "}
                <GuideResourceLink href={`${basePath}/guides/reviewing-ui-ux-pro-max-with-skillspector`}>UI/UX Pro Max review</GuideResourceLink>
                , where the outside model saw a findings summary and not the full files.
              </p>
            </section>

            <section className="prose-guide-section" id="decision-boundary">
              <h2>What a clean result leaves to you</h2>
              <p>
                Passing all four checks doesn&apos;t authorize an install. Before you
                say yes:
              </p>
              <ul className="spectrum-list">
                <li>Match the published audits to the commit you checked out.</li>
                <li>Treat incomplete or degraded analysis as a caution, even when the score is low.</li>
                <li>Read each severe finding at its location in the file. A low total can hide one.</li>
                <li>Check who publishes the skill, and read the code.</li>
                <li>Decide what will contain it: least privilege, a sandbox, limits on outbound traffic, and monitoring while it runs.</li>
              </ul>
              <p>
                Installing a skill, running it, giving it credentials and sending
                data to another service are separate permissions. The review grants
                none of them.
              </p>
            </section>

            <section className="prose-guide-section" id="use-the-skill">
              <h2>Edit these lines before you install it</h2>
              <p>
                The ZIP holds two text files: the{" "}
                <GuideResourceLink href={`${artifactRoot}/SKILL.md`}>complete v2 SKILL.md</GuideResourceLink>{" "}
                and the{" "}
                <GuideResourceLink href={`${artifactRoot}/agents/openai.yaml`}>Codex interface metadata</GuideResourceLink>
                . Read both. They carry assumptions from our setup.
              </p>
              <GuideTableViewport
                ariaLabel="Lines to edit before installing SkillSpector Review v2"
                className="spectrum-table-wrap"
              >
                <table className="spectrum-table">
                  <thead>
                    <tr>
                      <th scope="col" style={{ width: "40%" }}>What the download says</th>
                      <th scope="col">What to change</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>The folder is named <code>skillspector-review-v2</code></td>
                      <td>Rename it to <code>skillspector-review</code>. The{" "}
                        <GuideResourceLink href="https://agentskills.io/specification">open specification</GuideResourceLink>{" "}
                        requires the folder and the skill to share a name. Version 1 uses the same name, so keep only one installed.</td>
                    </tr>
                    <tr>
                      <td>“The user has authorized Codex to update this global tool”</td>
                      <td>We gave that permission. If you haven&apos;t, delete the sentence and also change the steps that tell the agent to update the scanner and start scans, so that it asks you first.</td>
                    </tr>
                    <tr>
                      <td><code>uv tool install git+https://…</code></td>
                      <td>This installs whatever is on NVIDIA&apos;s main branch that day. NVIDIA now points users to{" "}
                        <GuideResourceLink href="https://pypi.org/project/skillspector/">the PyPI release</GuideResourceLink>
                        . If you switch, also change the line that trusts only the GitHub address.</td>
                    </tr>
                    <tr>
                      <td><code>$vercel-skills-sh-security-check</code></td>
                      <td>The published-audit check is a separate skill. Get it from{" "}
                        <GuideResourceLink href={`${basePath}/guides/vercel-skills-sh-security-check`}>the registry check guide</GuideResourceLink>
                        , or remove the reference.</td>
                    </tr>
                    <tr>
                      <td><code>openrouter-orchestrator</code> and <code>anthropic/claude-fable-5</code></td>
                      <td>The first is another skill, and it isn&apos;t in the ZIP. The second is the model we chose. Name a provider and model your team has approved, or remove the OpenRouter route.</td>
                    </tr>
                    <tr>
                      <td><code>allow_implicit_invocation: true</code></td>
                      <td>Codex may start this review without being asked. Set it to <code>false</code> if you&apos;d rather call it yourself.</td>
                    </tr>
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                Then test it with an ordinary request. Codex CLI{" "}
                <GuideResourceLink href={`${basePath}/guides/skillspector-skill-demo#discoverable-frontmatter`}>no longer gives the model</GuideResourceLink>{" "}
                skill descriptions at startup by default, so the review may not begin when you expect
                it to. Typing <code>$skillspector-review</code> calls it directly.
              </p>
              <div className="guide-checklist-download">
                <div>
                  <h3>SkillSpector Review v2</h3>
                  <p>Two text files, updated December 23, 2026. Unzipping them runs nothing.</p>
                </div>
                <a download="skillspector-review-v2.zip" href={downloadPath}>
                  Download the ZIP
                </a>
              </div>
            </section>

            <section className="prose-guide-section" id="skillspector-v2-sources">
              <h2>Sources and related guides</h2>
              <ul className="spectrum-list">
                <li><GuideResourceLink href={repository}>NVIDIA SkillSpector</GuideResourceLink>, the scanner&apos;s source and documentation</li>
                <li><GuideResourceLink href="https://docs.nvidia.com/skills/scanning-agent-skills">NVIDIA&apos;s scanning guide</GuideResourceLink>, for running a scan by hand</li>
                <li><GuideResourceLink href={cheatSheet}>OWASP on prompt injection</GuideResourceLink>, with attack types and current defenses</li>
                <li><GuideResourceLink href={`${basePath}/guides/skillspector-enterprise-training`}>Reading a SkillSpector scan</GuideResourceLink>, for score bands and a team decision path</li>
                <li><GuideResourceLink href={`${basePath}/guides/so-you-found-a-skill-checklist`}>Pre-install confidence checklist</GuideResourceLink>, for the review that follows the scan</li>
                <li><GuideResourceLink href={`${basePath}/guides/skill-security-over-time`}>Skill security over time</GuideResourceLink>, for handling updates after you install</li>
              </ul>
            </section>
          </div>

          <a className="guide-back" href={`${basePath}/guides`}>
            ← Back to guides
          </a>
        </GuideReadingLayout>
      </article>
    </main>
  );
}
