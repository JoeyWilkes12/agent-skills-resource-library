import type { Metadata } from "next";
import { GuideDiagram } from "../guide-diagram";
import { GuideFigure } from "../guide-figure";
import { GuideHero, GuideTrustReceipt } from "../guide-hero";
import { GuideReadingLayout } from "../guide-reading-layout";
import { GuideResourceLink } from "../guide-resource-link";
import { GuideTableViewport } from "../guide-table-viewport";
import { SiteHeader } from "../../site-header";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const guidePath = `${basePath}/guides/when-not-to-use-a-skill`;
const guideImagePath = `${basePath}/guides/shai-hulud-worm-ai-software-engineering-risks.jpg`;
const contents = [
  { id: "six-questions", label: "Six questions before you add a skill" },
  { id: "primary-documentation", label: "Primary documentation is often the safer shortcut" },
  { id: "measured-value", label: "Most skills in one test changed nothing measurable" },
  { id: "third-party-skills", label: "What to check in a third-party skill" },
  { id: "data-and-cloud-access", label: "Skills that move data need clearance" },
  { id: "scan-then-judge", label: "Scan, then still make a judgment" },
  { id: "sources-and-related-guides", label: "Sources and related guides" },
];

const title = "When not to use a skill";
const description =
  "Skills suit procedures you repeat. One-off questions, rules that can't be broken and third-party code near your data call for something else.";

export const metadata: Metadata = {
  title: `${title} | Agent Skills Resource Library`,
  description,
  openGraph: {
    title,
    description,
    images: [guideImagePath],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [guideImagePath],
  },
};

export default function WhenNotToUseASkill() {
  return (
    <main className="guide-page">
      <SiteHeader currentSection="guides" />

      <article className="guide-article prose-guide prose-guide-with-receipt">
        <GuideHero
          cover={{
            src: "/guides/covers/when-not-to-use-a-skill.svg",
            alt: "Paper-cut illustration: an open green toolbox holds a hammer, a wrench and a screwdriver, one slot is left empty, and a single card lies on the ground outside",
          }}
          eyebrow="Decision guide · Security"
          title={title}
        >
          <p>{description}</p>
        </GuideHero>

        <GuideTrustReceipt
          receipt={{
            sourceClass: "Official documentation, two benchmarks and a CISA alert",
            lastVerified: "December 22, 2026",
            interactionMode: "Read and decide",
            effects: "Reading only; nothing here installs or runs a skill",
            outcome: "Choose a skill, an alternative, or neither",
          }}
        />

        <GuideReadingLayout
          className="prose-guide-reading-layout"
          contents={contents}
          numbered={false}
          path={guidePath}
        >
          <div className="prose-guide-reading">
            <div className="prose-guide-intro">
              <p>
                An <GuideResourceLink href="https://agentskills.io/home">agent skill</GuideResourceLink>{" "}
                is a folder of instructions, sometimes with scripts, that an agent
                reads when a task matches its description. It works well for a
                procedure you repeat and have already checked.
              </p>
              <p>
                Choose something else when the provider&apos;s documentation
                already answers the question, or when a rule has to hold every
                time. Be most careful when the skill was written by someone you
                don&apos;t know and would touch your data, credentials or cloud
                accounts.
              </p>
              <GuideFigure caption="Why third-party code near your data needs care. The first panel shows how the Shai-Hulud worm spreads through npm packages. The second lists controls that hold even when the model is fooled, such as a filesystem sandbox, a network allowlist and short-lived credentials.">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="Shai-Hulud worm and AI software engineering risks: a compromised npm package can run install scripts, steal secrets, and propagate to other repositories and packages"
                  className="spectrum-image"
                  decoding="async"
                  height={1280}
                  src={guideImagePath}
                  width={905}
                />
              </GuideFigure>
            </div>

            <section className="prose-guide-section" id="six-questions">
              <h2>Six questions before you add a skill</h2>
              <p>
                Take them in order and stop at the first one that gives you an
                answer.
              </p>
              <GuideDiagram
                spec={{
                  kind: "decision",
                  title: "Is a skill the right tool?",
                  questions: [
                    {
                      question: "Will you do this task again?",
                      exit: { when: "No", outcome: "Write one prompt and point the agent at the provider's docs" },
                    },
                    {
                      question: "Must it happen every time, whatever the model decides?",
                      exit: { when: "Yes", outcome: "Use a hook or a permission rule" },
                    },
                    {
                      question: "Does every session need to know it?",
                      exit: { when: "Yes", outcome: "Put it in CLAUDE.md or AGENTS.md" },
                    },
                    {
                      question: "Is the agent only missing access to another system?",
                      exit: { when: "Yes", outcome: "Connect an MCP server" },
                    },
                    {
                      question: "Is it a side task whose output you won't need again?",
                      exit: { when: "Yes", outcome: "Send it to a subagent" },
                    },
                    {
                      question: "Did someone else write the skill, and is there anything in it you can't account for?",
                      exit: { when: "Yes", outcome: "Don't install it. Use the docs or write your own", tone: "stop" },
                    },
                  ],
                  otherwise: {
                    outcome: "A skill fits. Compare results with and without it before you share it",
                    tone: "ready",
                  },
                  caption:
                    "Questions two to five follow Claude Code's advice on choosing between its features. We added permission rules and AGENTS.md, which Codex reads. The first and last questions are this library's own.",
                  source: {
                    label: "Claude Code feature overview",
                    href: "https://code.claude.com/docs/en/features-overview",
                  },
                }}
              />
              <p>
                The second question matters because a skill can only ask. Claude
                Code&apos;s documentation says a line such as &ldquo;never edit
                .env&rdquo; in a skill or in CLAUDE.md is a request. A{" "}
                <GuideResourceLink href="https://code.claude.com/docs/en/hooks-guide">lifecycle hook</GuideResourceLink>{" "}
                runs when its event happens, whether or not the model remembers the
                rule.{" "}
                <GuideResourceLink href="https://code.claude.com/docs/en/permissions">Permission rules</GuideResourceLink>{" "}
                hold in the same way. Claude Code applies them, and nothing written
                in a prompt changes them.
              </p>
              <p>
                Codex has close equivalents in{" "}
                <GuideResourceLink href="https://learn.chatgpt.com/docs/agent-configuration/agents-md">AGENTS.md files</GuideResourceLink>{" "}
                and <GuideResourceLink href="https://learn.chatgpt.com/docs/hooks">Codex hooks</GuideResourceLink>.
                These features also combine. An{" "}
                <GuideResourceLink href="https://code.claude.com/docs/en/mcp">MCP server</GuideResourceLink>{" "}
                can supply the connection to a database while a skill explains your
                schema, and a <GuideResourceLink href="https://code.claude.com/docs/en/sub-agents">custom subagent</GuideResourceLink>{" "}
                can load a skill of its own.
              </p>
            </section>

            <section className="prose-guide-section" id="primary-documentation">
              <h2>Primary documentation is often the safer shortcut</h2>
              <p>
                For a product question or a one-time setup, give the agent the
                provider&apos;s current documentation before you look for a skill. A
                third-party skill may be out of date, and it can present its
                author&apos;s preferred architecture as if the product required it.
              </p>
              <p>
                This library ran into that while evaluating Replit. Some third-party
                skills suggested adding a CI integration. Replit&apos;s own <GuideResourceLink href="https://docs.replit.com/learn/projects-and-artifacts/replit-deployments">publishing guide</GuideResourceLink>{" "}
                describes a built-in path instead: publish from the project editor,
                then publish again to release changes. CI may still be a good idea
                for your team, but the guide doesn&apos;t ask for it.
              </p>
              <div className="guide-callout">
                <strong>Default decision</strong>
                <p>
                  If the current documentation is enough for the agent to finish
                  the task and check the result, use the documentation. Write or
                  install a skill when the work recurs and needs tested
                  instructions, controls or knowledge specific to your
                  organization.
                </p>
              </div>
              <p>
                Claude Code&apos;s <GuideResourceLink href="https://code.claude.com/docs/en/features-overview">feature overview</GuideResourceLink>{" "}
                offers a simple trigger: make a skill the third time you paste the
                same procedure into chat.
              </p>
            </section>

            <section className="prose-guide-section" id="measured-value">
              <h2>Most skills in one test changed nothing measurable</h2>
              <p>
                <GuideResourceLink href="https://arxiv.org/abs/2603.15401">SWE-Skills-Bench</GuideResourceLink>{" "}
                took 98 public software-engineering skills, paired each with a real
                repository, and ran the same tasks with and without the skill. The
                average share of checks passed went from 76.6% to 76.9%.
              </p>
              <GuideDiagram
                spec={{
                  kind: "share",
                  title: "Six of 98 skills had a clear effect, and two of those did harm",
                  whole: "98 public skills, each tested on ten requirements under four agent and model setups",
                  parts: [
                    { label: "helped (up to 17.7 points)", value: 4, display: "4 skills", tone: "ready" },
                    { label: "had no statistically significant effect", value: 92, display: "92 skills", tone: "neutral" },
                    { label: "hurt (up to 17.0 points)", value: 2, display: "2 skills", tone: "stop" },
                  ],
                  caption:
                    "No significant effect means the test didn't detect one with ten requirements per skill. It doesn't prove the effect is zero. The models were GPT-5.4-mini, Kimi-K2.6 and Claude Haiku 4.5.",
                  source: { label: "SWE-Skills-Bench, version 2", href: "https://arxiv.org/abs/2603.15401v2" },
                }}
              />
              <p>
                The skills that helped supplied a step the agent would have left
                out. The harmful ones pulled it toward their own templates. In one
                setup, a GitHub Actions skill&apos;s example put workflow files in a
                different folder from the one the task named, and the agent followed
                the example.
              </p>
              <p>
                A well-matched skill can do much more. <GuideResourceLink href="https://arxiv.org/abs/2602.12670">SkillsBench</GuideResourceLink>{" "}
                tested curated skills chosen for its 87 tasks and saw the average
                pass rate rise from 33.9% to 50.5%. Before you adopt a skill, run a
                few realistic prompts in fresh sessions with it on and again with it
                off, which is the{" "}
                <GuideResourceLink href="https://code.claude.com/docs/en/skills">baseline comparison</GuideResourceLink>{" "}
                Claude Code&apos;s documentation recommends.
              </p>
              <p>
                Installing skills just in case has a cost too. Claude Code{" "}
                <GuideResourceLink href="https://code.claude.com/docs/en/skills#skill-descriptions-are-cut-short">caps the skill list</GuideResourceLink>{" "}
                at about 1% of the context window by default and drops some
                descriptions when the list grows past that. Without its description,
                a skill is harder for the model to match to your request.
              </p>
            </section>

            <section className="prose-guide-section" id="third-party-skills">
              <h2>What to check in a third-party skill</h2>
              <p>
                Installing a skill means trusting more than its prose. It can tell
                an agent to run scripts, install packages, call services and read
                files. In Claude Code, a{" "}
                <GuideResourceLink href="https://code.claude.com/docs/en/skills">skill file</GuideResourceLink>{" "}
                can also pre-approve tools through its <code>allowed-tools</code>{" "}
                field and contain shell commands that run before the model sees the
                text. Anthropic&apos;s{" "}
                <GuideResourceLink href="https://platform.claude.com/docs/en/agents-and-tools/agent-skills/enterprise">enterprise review guide</GuideResourceLink>{" "}
                says to treat installing one with the same rigor as installing
                software on a production system.
              </p>
              <GuideTableViewport
                ariaLabel="Questions to ask about a third-party skill"
                className="guide-table-wrap"
              >
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Question</th>
                      <th scope="col">Where to look</th>
                      <th scope="col">Don&apos;t install it if</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>What can it reach?</td>
                      <td>Scripts, shell commands, pre-approved tools and the packages it installs</td>
                      <td>It wants files, credentials, network access or permissions the task doesn&apos;t clearly need</td>
                    </tr>
                    <tr>
                      <td>Where does data go?</td>
                      <td>URLs, API calls and the MCP tools it names</td>
                      <td>You can&apos;t name every destination and exactly what is sent there</td>
                    </tr>
                    <tr>
                      <td>Is it more reliable than the docs?</td>
                      <td>The provider&apos;s current page for the same task</td>
                      <td>It repeats the docs, or contradicts them without a reason</td>
                    </tr>
                    <tr>
                      <td>How will you know it worked?</td>
                      <td>A test, diff or log you can read afterwards</td>
                      <td>Nothing shows that it did the intended thing and nothing broader</td>
                    </tr>
                    <tr>
                      <td>Who looks after it?</td>
                      <td>A named owner, a pinned version and a way to remove it</td>
                      <td>Nobody will review updates or respond to findings</td>
                    </tr>
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                Skills are not npm packages, but a skill can tell an agent to install
                one. In September 2025,{" "}
                <GuideResourceLink href="https://content.govdelivery.com/accounts/USDHSCISA/bulletins/3f408db">CISA warned</GuideResourceLink>{" "}
                about Shai-Hulud, a self-replicating worm that had compromised more
                than 500 npm packages. It collected developer and cloud credentials,
                and it used stolen npm tokens to publish infected versions of other
                packages. A second wave in November ran its code{" "}
                <GuideResourceLink href="https://unit42.paloaltonetworks.com/npm-supply-chain-attack/">during pre-install</GuideResourceLink>,
                so starting an install was enough to trigger it.
              </p>
            </section>

            <section className="prose-guide-section" id="data-and-cloud-access">
              <h2>Skills that move data need clearance</h2>
              <p>
                A third-party skill that uploads, downloads or exports anything adds
                another party to the people you trust with your data. Even when the
                feature is described as a convenience, it can send internal data,
                credentials, prompts or outputs to an endpoint your organization
                hasn&apos;t approved.
              </p>
              <div className="guide-callout">
                <strong>Default decision</strong>
                <p>
                  Don&apos;t adopt the skill until someone has understood and
                  approved the destination, the data fields, the credentials,
                  retention, logging and what happens when it fails.
                </p>
              </div>
              <p>
                Agent-assisted requests to approved cloud APIs can still be a good
                use for a skill your own organization writes and maintains. It can
                name the allowed endpoints and parameters, use your managed sign-in,
                and ask for confirmation before a consequential change.
              </p>
              <p>
                Put the limits themselves outside the skill. Give the credential the
                least access the job needs, restrict destinations at the network or
                API gateway, log requests there, and use a hook or permission rule
                for the confirmation. Then a skipped instruction can&apos;t widen
                what the agent is able to do.
              </p>
              <p>
                An internal skill still needs review. Anthropic applies the same{" "}
                <GuideResourceLink href="https://platform.claude.com/docs/en/agents-and-tools/agent-skills/enterprise">review checklist</GuideResourceLink>{" "}
                to third-party and internal authors, and says authors shouldn&apos;t
                review their own work. The advantage of keeping it in-house is that
                you can name the owner, and put its credentials, monitoring and
                incident response under controls you already run.
              </p>
            </section>

            <section className="prose-guide-section" id="scan-then-judge">
              <h2>Scan, then still make a judgment</h2>
              <p>
                Scanners such as{" "}
                <GuideResourceLink href="https://docs.nvidia.com/skills/scanning-agent-skills">NVIDIA SkillSpector</GuideResourceLink>{" "}
                and <GuideResourceLink href="https://github.com/cisco-ai-defense/skill-scanner">Cisco Skill Scanner</GuideResourceLink>{" "}
                look for prompt injection, data exfiltration, dangerous code,
                vulnerable dependencies and behavior that doesn&apos;t match the
                description. Run one, and know how much it can miss. Cisco publishes
                results for its own tool.
              </p>
              <GuideDiagram
                spec={{
                  kind: "bars",
                  title: "How many malicious skills Cisco's scanner flagged",
                  measure: "Share of 839 malicious skills flagged, by scanner setup",
                  bars: [
                    { label: "Rules only, high severity", value: 7.7, display: "7.7%", tone: "neutral" },
                    { label: "Rules and a model, high severity", value: 33.7, display: "33.7%", tone: "neutral" },
                    { label: "Rules and a model, medium or higher", value: 66.7, display: "66.7%", tone: "accent" },
                  ],
                  caption:
                    "The same setups wrongly flagged 4.0%, 6.4% and 15.4% of 545 harmless skills. These are Cisco's own figures for version 2.2.0 on one test set, with Gemma 4 26B as the model.",
                  source: {
                    label: "Cisco's measured results",
                    href: "https://github.com/cisco-ai-defense/skill-scanner/blob/main/docs/reference/measured-results.md",
                  },
                }}
              />
              <p>
                Check what the scan itself sends out. SkillSpector&apos;s semantic
                mode can pass file contents to the model provider you configure. Its
                static mode doesn&apos;t call a model, but it still looks up the
                skill&apos;s dependencies by name and version in the OSV
                vulnerability database.
              </p>
              <p>
                A clean result also can&apos;t tell you whether the skill is needed,
                well designed or right for your organization. If you&apos;ve reached
                this point and still want it, work through the{" "}
                <GuideResourceLink href="/guides/so-you-found-a-skill-checklist">pre-install checklist</GuideResourceLink>{" "}
                before you install.
              </p>
            </section>

            <section className="prose-guide-section" id="sources-and-related-guides">
              <h2>Sources and related guides</h2>
              <ul className="spectrum-list">
                <li>
                  <GuideResourceLink href="https://code.claude.com/docs/en/features-overview">Claude Code feature overview</GuideResourceLink>,
                  which compares skills, hooks, subagents, MCP and CLAUDE.md
                </li>
                <li>
                  <GuideResourceLink href="https://platform.claude.com/docs/en/agents-and-tools/agent-skills/enterprise">Skills for enterprise</GuideResourceLink>,
                  Anthropic&apos;s risk tiers and review checklist
                </li>
                <li>
                  <GuideResourceLink href="https://docs.replit.com/features/agent/skills">Replit Agent Skills</GuideResourceLink>,
                  including the skills Replit supplies itself
                </li>
                <li>
                  <GuideResourceLink href="/guides/skills-plugins-impact">Skills and plugins impact</GuideResourceLink>,
                  the wider evidence on when skills help
                </li>
                <li>
                  <GuideResourceLink href="/guides/vercel-skills-sh-security-check">skills.sh security check</GuideResourceLink>,
                  for reading a public skill&apos;s audit results
                </li>
              </ul>
            </section>
          </div>

          <a className="guide-back" href={`${basePath}/#library`}>
            ← Back to the resource library
          </a>
        </GuideReadingLayout>
      </article>
    </main>
  );
}
