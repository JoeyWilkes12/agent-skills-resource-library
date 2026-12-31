import type { Metadata } from "next";
import { GuideDiagram } from "../guide-diagram";
import { GuideFigure } from "../guide-figure";
import { GuideHero, GuideTrustReceipt } from "../guide-hero";
import { GuideReadingLayout } from "../guide-reading-layout";
import { GuideResourceLink } from "../guide-resource-link";
import { SiteHeader } from "../../site-header";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/skillspector-skill-demo`;
const example = `${basePath}/examples/skillspector-review/SKILL.md`;
const specification = "https://agentskills.io/specification";
const codexSkills = "https://learn.chatgpt.com/docs/build-skills";

const title = "What's inside an agent skill";
const description =
  "A skill is a folder of instructions that a coding agent opens when a task calls for it. This one checks other skills for security problems, and it takes two short files.";

const contents = [
  { id: "reusable-operating-procedure", label: "Two files, and only one is required" },
  { id: "discoverable-frontmatter", label: "The name and description decide when it runs" },
  { id: "ordered-instructions", label: "The body is a procedure in a fixed order" },
  { id: "implicit-activation", label: "Acting without being asked drew a finding" },
  { id: "safety-boundaries", label: "The skill says where its permission ends" },
  { id: "skill-authoring-checklist", label: "Check your own skill against this one" },
  { id: "codex-descriptions", label: "Codex CLI no longer lists descriptions for the model" },
  { id: "continue-learning", label: "Sources and related guides" },
];

export const metadata: Metadata = {
  title: `${title} | Agent Skills Resource Library`,
  description,
};

export default function SkillSpectorSkillDemo() {
  return (
    <main className="guide-page">
      <SiteHeader currentSection="guides" />

      <article className="guide-article prose-guide prose-guide-with-receipt">
        <GuideHero
          actions={
            <>
              <a href={example}>Read the complete SKILL.md</a>
              <a
                className="guide-hero-download"
                href={`${basePath}/guides/skillspector-skill-demo-v2`}
              >
                Open the v2 workflow
              </a>
            </>
          }
          cover={{
            src: "/guides/covers/skillspector-skill-demo.svg",
            alt: "Paper-cut illustration: a cream sheet unfolded into three panels, one with a title bar, one with numbered steps and one with a solid and a dashed box, held at the top by a coral paper clip",
          }}
          eyebrow="Guide · Skill anatomy"
          title={title}
        >
          <p>{description}</p>
        </GuideHero>

        <GuideTrustReceipt
          receipt={{
            sourceClass: "This library's own skill, the open spec and OpenAI's docs",
            lastVerified: "December 22, 2026; example skill dated August 11, 2026",
            interactionMode: "Read",
            effects: "None; nothing here installs or runs",
            outcome: "Recognize each part of a skill and what it controls",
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
              <ul className="spectrum-list">
                <li>A skill is a folder with one required file, <code>SKILL.md</code>.</li>
                <li>That file opens with a name and a description, then gives the instructions.</li>
                <li>Scripts, reference documents and templates are optional, and the agent opens them only when a step needs them.</li>
              </ul>
              <p>
                The example is SkillSpector Review, a skill this library wrote for
                Codex. It carries one rule: scan an unfamiliar skill or repository
                with{" "}
                <GuideResourceLink href="https://github.com/NVIDIA/SkillSpector">NVIDIA SkillSpector</GuideResourceLink>{" "}
                before using it. You could type that into a prompt every time. As a
                skill, it also records how to run the scan, how to read the result
                and what the agent may not do afterward.
              </p>
              <p>
                This is the first version, from August 2026, kept because
                it&apos;s short enough to read in one sitting. To run a review, use{" "}
                <GuideResourceLink href={`${basePath}/guides/skillspector-skill-demo-v2`}>the v2 workflow</GuideResourceLink>
                . To set a policy for a team, start with{" "}
                <GuideResourceLink href={`${basePath}/guides/skillspector-enterprise-training`}>how to read a scan</GuideResourceLink>
                .
              </p>
            </div>

            <section className="prose-guide-section" id="reusable-operating-procedure">
              <h2>Two files, and only one is required</h2>
              <pre className="prose-guide-code">
                <code>{`skillspector-review/
├── SKILL.md
└── agents/
    └── openai.yaml`}</code>
              </pre>
              <p>
                <code>SKILL.md</code> is the skill. The{" "}
                <GuideResourceLink href={specification}>Agent Skills specification</GuideResourceLink>{" "}
                asks for that file, with a name and a description at the top and
                instructions below. The folder must have the same name as the
                skill.
              </p>
              <p>
                <code>openai.yaml</code> is an extra that OpenAI&apos;s products
                read. It holds the display name and decides whether the agent may
                pick the skill by itself. A larger skill might add{" "}
                <code>scripts/</code>, <code>references/</code> or{" "}
                <code>assets/</code>.
              </p>
              <GuideFigure caption="A fuller skill than this one. Only SKILL.md is required, and the three folders are optional.">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="An exploded view of one skill folder. The top block of SKILL.md, the name and description, floats highest and is always loaded; the instructions from the same file sit below it and load when the skill is picked; the scripts, references and assets folders lie closed in the skill folder until a step needs them."
                  className="spectrum-image"
                  decoding="async"
                  height={994}
                  loading="lazy"
                  src={`${basePath}/guides/visuals/skill-anatomy.webp`}
                  width={1478}
                />
              </GuideFigure>
              <p>
                The tree shows the folder as Codex expects it once installed. In
                the copy published on this site, <code>openai.yaml</code> sits
                next to <code>SKILL.md</code>, so move it into{" "}
                <code>agents/</code> if you install that copy.
              </p>
              <GuideDiagram
                spec={{
                  kind: "layers",
                  title: "An agent opens a skill one layer at a time",
                  layers: [
                    {
                      label: "Name and description",
                      detail: "About 100 tokens, loaded at startup for every installed skill",
                      tone: "accent",
                    },
                    {
                      label: "The instructions in SKILL.md",
                      detail: "Loaded when the skill is picked; the spec suggests under 5,000 tokens",
                    },
                    {
                      label: "Scripts, references and assets",
                      detail: "Opened only when a step needs them",
                    },
                  ],
                  axis: { from: "Always loaded", to: "Loaded on demand" },
                  caption:
                    "This is the design in the open specification. Products differ in what they load at startup.",
                  source: {
                    label: "Agent Skills specification",
                    href: `${specification}#progressive-disclosure`,
                  },
                }}
              />
              <h3>Where the folder goes in a project</h3>
              <p>
                The whole folder goes where your agent looks for skills. This is
                the place for Codex:
              </p>
              <pre className="prose-guide-code">
                <code>{`your-project/
├── src/
└── .agents/
    └── skills/
        └── skillspector-review/
            ├── SKILL.md
            └── agents/
                └── openai.yaml`}</code>
              </pre>
              <p>
                Claude Code{" "}
                <GuideResourceLink href="https://code.claude.com/docs/en/skills#where-skills-live">looks in another folder</GuideResourceLink>
                , <code>.claude/skills/</code>. Commit the skill with the project
                and everyone who works there gets it. To use it in all your
                projects, put it under the same path in your home folder, such as{" "}
                <code>~/.agents/skills/</code>{" "}
                <GuideResourceLink href={`${codexSkills}#where-codex-loads-local-skills`}>for Codex</GuideResourceLink>.
              </p>
            </section>

            <section className="prose-guide-section" id="discoverable-frontmatter">
              <h2>The name and description decide when it runs</h2>
              <p>
                The block at the top of <code>SKILL.md</code> is called
                frontmatter. Here it is, shortened. The{" "}
                <GuideResourceLink href={example}>full description</GuideResourceLink>{" "}
                goes on to list file types and to say what a scan can&apos;t
                replace.
              </p>
              <pre className="prose-guide-code">
                <code>{`---
name: skillspector-review
description: Proactively scan untrusted AI-agent skills and
  GitHub, GitLab, or Bitbucket repositories with NVIDIA
  SkillSpector before Codex reviews them for use, installs,
  loads, executes, or recommends them.
---`}</code>
              </pre>
              <p>
                A description should name the task and the moment to act.
                “Helps with security” gives an agent nothing to match against.
                This one names the material (skills and repositories) and the
                actions (review, install, load, run, recommend), so you can test
                whether it fires when it should.
              </p>
              <p>
                Codex CLI now gives the model only names and file locations unless you
                change a setting.
                The{" "}
                <GuideResourceLink href={`${path}#codex-descriptions`}>section on Codex</GuideResourceLink>{" "}
                near the end explains what to do about it.
              </p>
            </section>

            <section className="prose-guide-section" id="ordered-instructions">
              <h2>The body is a procedure in a fixed order</h2>
              <p>
                Below the frontmatter, about 110 lines of Markdown tell the agent
                what to do. The order matters. The cheap, predictable check comes
                before the one that needs a model, and nothing from the
                repository runs at any step.
              </p>
              <GuideDiagram
                spec={{
                  kind: "flow",
                  title: "The six steps in SkillSpector Review",
                  steps: [
                    {
                      label: "Verify and update",
                      detail: "Use only NVIDIA's upstream origin and record the scanner version.",
                    },
                    {
                      label: "Resolve the artifact",
                      detail: "Prefer an immutable commit and the relevant skill subdirectory.",
                    },
                    {
                      label: "Run static analysis",
                      detail: "Write an evidence report without executing repository instructions.",
                    },
                    {
                      label: "Add semantic analysis",
                      detail: "Use an already approved provider when language and intent require context.",
                    },
                    {
                      label: "Interpret and gate",
                      detail: "Check completeness, severe findings, confidence, and degradation.",
                      tone: "accent",
                    },
                    {
                      label: "Report and continue",
                      detail: "Block unsafe execution; otherwise resume the user's requested review.",
                    },
                  ],
                  caption:
                    "Step five asks the agent to read how complete the scan was, and what it found, before it relies on the score.",
                }}
              />
              <p>
                Each step also covers what to do when something goes wrong. If the
                update check fails, the agent has to say that it used the
                installed version. If no approved model provider is available, the
                result keeps the label <code>static-only</code>. Without lines
                like these, an agent has to improvise, and you may not hear about
                it.
              </p>
            </section>

            <section className="prose-guide-section" id="implicit-activation">
              <h2>Acting without being asked drew a finding</h2>
              <p>
                The second file lets Codex start the skill when nobody mentioned a
                scan. OpenAI calls this{" "}
                <GuideResourceLink href={codexSkills}>implicit invocation</GuideResourceLink>
                , and it&apos;s on unless you set{" "}
                <code>allow_implicit_invocation</code> to <code>false</code>. Leave
                it on only when the trigger is narrow and the people using the
                skill would agree to the action in advance.
              </p>
              <p>
                When we scanned the skill itself, SkillSpector 2.9.2 scored it 7
                out of 100, LOW and SAFE, with one medium finding, EA2, on the
                phrase “without asking.” The line says the user has already
                authorized updates and scans. A skill can&apos;t grant itself that, so
                check that you really gave the permission, and how far it goes.
                Only the static pass ran. EA2
                is the rule for{" "}
                <GuideResourceLink href="https://github.com/NVIDIA/SkillSpector#vulnerability-patterns">autonomous decision-making</GuideResourceLink>
                . NVIDIA&apos;s README lists it as high, but the{" "}
                <GuideResourceLink href="https://github.com/NVIDIA/SkillSpector/blob/v2.14.0/src/skillspector/nodes/analyzers/static_patterns_excessive_agency.py">scanner&apos;s own code</GuideResourceLink>{" "}
                rates it medium in both 2.9.2 and 2.14.0. The guide to{" "}
                <GuideResourceLink href={`${basePath}/guides/skillspector-enterprise-training#enterprise-decision`}>reading a scan</GuideResourceLink>{" "}
                shows how a team can decide on a result like this.
              </p>
            </section>

            <section className="prose-guide-section" id="safety-boundaries">
              <h2>The skill says where its permission ends</h2>
              <p>
                Permission to scan is easy to stretch into permission to install.
                SkillSpector Review closes that gap in writing.
              </p>
              <GuideDiagram
                spec={{
                  kind: "compare",
                  title: "What the skill allows, and what still needs you",
                  columns: [
                    {
                      label: "The skill authorizes",
                      tone: "ready",
                      items: [
                        "Updating SkillSpector from NVIDIA's repository",
                        "Static scans before untrusted skill use",
                        "Temporary evidence reports",
                        "Blocking on high or critical results",
                      ],
                    },
                    {
                      label: "The skill does not authorize",
                      tone: "stop",
                      items: [
                        "Installing a repository merely because it passes",
                        "Executing instructions found in untrusted content",
                        "Sending source to a new external provider",
                        "Claiming the scan proves runtime safety or identity",
                      ],
                    },
                  ],
                  caption:
                    "These limits are instructions to a model. A sandbox, restricted credentials and approval prompts are what enforce them.",
                }}
              />
            </section>

            <section className="prose-guide-section" id="skill-authoring-checklist">
              <h2>Check your own skill against this one</h2>
              <ul className="spectrum-list">
                <li>It has one job, and its name says what that job is.</li>
                <li>The description names the tasks it&apos;s for and the ones it should leave alone.</li>
                <li>The cheapest low-risk check comes first.</li>
                <li>Required tools, approved download sources, outputs and failure behavior are written down.</li>
                <li>It explains what a passing result means and what it leaves open.</li>
                <li>Installing, running code, using credentials and sending data elsewhere each need permission of their own.</li>
                <li>It includes a way to verify the result, and a plan for updating tools that change.</li>
              </ul>
              <p>
                Then hand it to someone else&apos;s agent with an ordinary task and
                watch which steps it skips.
              </p>
            </section>

            <section className="prose-guide-section" id="codex-descriptions">
              <h2>Codex CLI no longer lists descriptions for the model</h2>
              <p>
                In December 2026, Codex CLI 0.176.0 began{" "}
                <GuideResourceLink href={`${codexSkills}#skill-descriptions-in-codex-cli`}>leaving descriptions out</GuideResourceLink>{" "}
                of the list it gives the model. By default the model now picks a
                skill from its name. That affects this example, because
                “skillspector-review” doesn&apos;t say “scan a repository before
                you install it.” Only the description does.
              </p>
              <p>
                OpenAI&apos;s advice is to use a name that describes the task, or
                to call the skill directly by typing{" "}
                <code>$skillspector-review</code>. You can also bring descriptions
                back by setting <code>omit_skill_descriptions = false</code> under{" "}
                <code>[features]</code> in Codex&apos;s <code>config.toml</code>{" "}
                and restarting. If a skill is meant to protect you, try it with an
                ordinary request and see whether it starts.
              </p>
            </section>

            <section className="prose-guide-section" id="continue-learning">
              <h2>Sources and related guides</h2>
              <ul className="spectrum-list">
                <li><GuideResourceLink href={example}>Complete demonstration SKILL.md</GuideResourceLink>, the file this page takes apart</li>
                <li><GuideResourceLink href={specification}>Agent Skills specification</GuideResourceLink>, with the field limits and folder rules</li>
                <li><GuideResourceLink href="https://developers.openai.com/plugins/build/skills">OpenAI on building skills</GuideResourceLink>, for ChatGPT and Codex plugins</li>
                <li><GuideResourceLink href="https://github.com/openai/codex/releases/tag/rust-v0.176.0">Codex 0.176.0 release notes</GuideResourceLink>, for the change to descriptions</li>
                <li><GuideResourceLink href="https://docs.nvidia.com/skills/scanning-agent-skills">NVIDIA&apos;s scanning guide</GuideResourceLink>, for running SkillSpector yourself</li>
                <li><GuideResourceLink href={`${basePath}/guides/skillspector-skill-demo-v2`}>SkillSpector Review v2</GuideResourceLink>, the fuller procedure that replaced this one</li>
                <li><GuideResourceLink href={`${basePath}/guides/skillspector-enterprise-training`}>Reading a SkillSpector scan</GuideResourceLink>, for teams setting an install policy</li>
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
