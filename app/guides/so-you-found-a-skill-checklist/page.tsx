import type { Metadata } from "next";
import { Fragment } from "react";
import checklist from "../../../content/guides/so-you-found-a-skill-checklist.json";
import { GuideDiagram } from "../guide-diagram";
import { GuideFigure } from "../guide-figure";
import { GuideHero, GuideTrustReceipt } from "../guide-hero";
import { GuideReadingLayout } from "../guide-reading-layout";
import { GuideResourceLink } from "../guide-resource-link";
import { GuideTableViewport } from "../guide-table-viewport";
import { SiteHeader } from "../../site-header";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const contents = [
  { id: "stop-questions", label: "Four questions before the full list" },
  { id: "runs-by-itself", label: checklist.selfRunning.title },
  { id: "use-the-checklist", label: "Use the checklist" },
  { id: "check-these-sources", label: "Where to find each answer" },
  { id: "what-a-scan-misses", label: "What a clean scan leaves open" },
  { id: "automatic-updates", label: "Will it update automatically?" },
  { id: "primary-references", label: "Sources and related guides" },
];

export const metadata: Metadata = {
  title: "So you found a skill: pre-install checklist | Agent Skills Resource Library",
  description:
    "Work through 32 checks on one exact version of an agent skill before you install it: who published it, what it runs, what it can reach and how it updates.",
};

const sourceChecks = [
  {
    source: "Host and installer documentation",
    answers:
      "Where the skill installs, which copy wins when two share a name, how it is sandboxed, how it gets secrets, and how install hooks, updates and rollback work.",
  },
  {
    source: "Registry listing and audit pages",
    answers:
      "Who publishes it, whether ownership changed, what users have reported, and which version and date each scan covers.",
  },
  {
    source: "Source repository",
    answers:
      "Whether the owner, tag or commit, contents and hashes match the listing. Also its maintenance, security issues, license and release history.",
  },
  {
    source: "The complete package",
    answers:
      "Every command, file, tool, credential, download and network destination, including those in scripts and nested archives.",
  },
  {
    source: "Dependency registries and advisories",
    answers:
      "Known vulnerabilities, checksums for downloaded binaries, and any code or instructions without a fixed version.",
  },
  {
    source: "An independent scanner",
    answers:
      "Findings on the exact version you staged. For a higher-risk skill, compare two different approaches and explain where they disagree.",
  },
  {
    source: "Documentation for the products it controls",
    answers:
      "Whether each command, permission and workflow is real, and whether the task needs that much access.",
  },
  {
    source: "Your own organization",
    answers:
      "Policy, approved endpoints, data classification, earlier reviews and required approvals. Also who owns updates, incidents, the next review and removal.",
  },
];

const updateRoutes = [
  {
    route: "Claude Code plugin",
    change:
      "A background update, if the marketplace has auto-update turned on. It is on by default for most official marketplaces and off for most others.",
    check: "The Marketplaces tab in /plugin",
  },
  {
    route: "ClawHub skill in OpenClaw",
    change: "The openclaw skills update command, which uses the recorded origin.",
    check: "The recorded origin, and who runs the command",
  },
  {
    route: "Git or local skill in OpenClaw",
    change: "Installing it again.",
    check: "The commit or folder it was installed from",
  },
  {
    route: "skills CLI",
    change: "The skills update command.",
    check:
      "skills-lock.json for a project install, or ~/.agents/.skill-lock.json for a global one. Then run skills check, with -p or -g to match.",
  },
  {
    route: "Files copied by hand",
    change: "Someone copying them again.",
    check: "Your own record of the source and hash",
  },
];

const relatedGuides = [
  { label: "Skill security over time", href: "/guides/skill-security-over-time" },
  { label: "Reading skills.sh audit reports", href: "/guides/vercel-skills-sh-security-check" },
  { label: "When not to use a skill", href: "/guides/when-not-to-use-a-skill" },
];

const checklistItemCount =
  checklist.safetyItems.length +
  checklist.sections.reduce((total, section) => total + section.items.length, 0);

/** Turns the `code` and [links](href) in the shared checklist text into page elements. */
function InlineText({ children }: { children: string }) {
  return children.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <GuideResourceLink href={link[2]} key={index}>{link[1]}</GuideResourceLink>;
    if (part.startsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function Command({ lines }: { lines: string[] }) {
  return (
    <pre className="prose-guide-code" style={{ margin: "12px 0 0", padding: "14px 16px" }}>
      <code>{lines.join("\n")}</code>
    </pre>
  );
}

export default function SkillConfidenceChecklist() {
  return (
    <main className="guide-page">
      <SiteHeader currentSection="guides" />

      <article className="guide-article prose-guide prose-guide-with-receipt">
        <GuideHero
          actions={
            <>
              <a href={`${basePath}/guides/so-you-found-a-skill-checklist#use-the-checklist`}>
                Go to the checklist ↓
              </a>
              <a
                className="guide-hero-download"
                href={`${basePath}/guides/so-you-found-a-skill_checklist.md`}
                download="so-you-found-a-skill_checklist.md"
              >
                Download Markdown ↓
              </a>
            </>
          }
          cover={{
            src: "/guides/covers/so-you-found-a-skill-checklist.svg",
            alt: "Paper-cut illustration: a magnifying glass held over a tied parcel shows a coral thread wound around the green strap",
          }}
          eyebrow="Security · Pre-install checklist"
          title="So you found a skill"
        >
          <p>
            Work through {checklistItemCount} checks on one exact version before you install it. They cover who
            published it, what it runs, what it can reach and how it will change later.
          </p>
        </GuideHero>

        <GuideTrustReceipt
          receipt={{
            sourceClass: "Product documentation and vendor reports",
            lastVerified: checklist.lastReviewedLabel,
            interactionMode: "Tick boxes on the page, or download Markdown",
            effects: "None. Ticks aren't saved or sent",
            outcome: "A recorded decision about one exact version",
          }}
        />

        <GuideReadingLayout
          className="prose-guide-reading-layout"
          contents={contents}
          numbered={false}
          path={`${basePath}/guides/so-you-found-a-skill-checklist`}
        >
        <div className="prose-guide-reading">
        <section className="prose-guide-section" id="stop-questions">
          <h2>Four questions before the full list</h2>
          <p>
            A skill&apos;s listing can&apos;t settle whether to install it. On December 21, 2026, a{" "}
            <GuideResourceLink href="https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh">
              Vercel security bulletin
            </GuideResourceLink>{" "}
            reported malicious skills that had reached the Hot and Trending lists of skills.sh by borrowing the
            names of well-known ones. Some of the copies had been through a security audit, and the audits often
            missed them.
          </p>
          <p>A “no” to any of the first three questions stops the review.</p>
          <GuideDiagram
            spec={{
              kind: "decision",
              title: "Should this review continue?",
              caption:
                "A skill's name doesn't identify a copy, so the first question compares the whole source address.",
              questions: [
                {
                  question: "Does the source in the install command match the one the publisher gives?",
                  exit: { when: "No", outcome: "Stop. You may have a copy of another skill", tone: "stop" },
                },
                {
                  question: "Can you read the complete, versioned package before installing it?",
                  exit: { when: "No", outcome: "Don't install it", tone: "stop" },
                },
                {
                  question: "Do you know how it updates and what it downloads when it runs?",
                  exit: { when: "No", outcome: "Don't install it until you do", tone: "stop" },
                },
                {
                  question: "Can it reach sensitive data, money, production, messaging, identity or destructive tools?",
                  exit: {
                    when: "Yes",
                    outcome: "Do the checks, and add a named approver and a second review method",
                    tone: "review",
                  },
                },
              ],
              otherwise: { outcome: `Do the ${checklistItemCount} checks`, tone: "ready" },
            }}
          />
          <GuideFigure caption="Seven things to look for inside the package. The full checklist below covers each one in detail.">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="A cardboard parcel with its front corner cut away sits on a round inspection table. Seven numbered tags point to matching publisher cards, a row of files, a script beside a steel hook, a ring of keys, a cable to a globe, a dashed parcel still to arrive, and an update dial."
              className="spectrum-image"
              decoding="async"
              height={1518}
              loading="lazy"
              src={`${basePath}/guides/visuals/package-inspection.webp`}
              style={{ marginInline: "auto", maxWidth: 620 }}
              width={1228}
            />
          </GuideFigure>
        </section>

        <section className="prose-guide-section" id="runs-by-itself">
          <h2>{checklist.selfRunning.title}</h2>
          <p><InlineText>{checklist.selfRunning.intro}</InlineText></p>
          <GuideTableViewport ariaLabel="Three ways a skill can run code in Claude Code" className="spectrum-table-wrap">
            <table className="spectrum-table">
              <thead>
                <tr>
                  {checklist.selfRunning.columns.map((column) => <th key={column} scope="col">{column}</th>)}
                </tr>
              </thead>
              <tbody>
                {checklist.selfRunning.features.map((feature) => (
                  <tr key={feature.name}>
                    <td><InlineText>{feature.name}</InlineText></td>
                    <td><InlineText>{feature.does}</InlineText></td>
                    <td><InlineText>{feature.limit}</InlineText></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </GuideTableViewport>
          <p><InlineText>{checklist.selfRunning.note}</InlineText></p>
        </section>

        <section
          className="guide-checklist-preview"
          id="use-the-checklist"
          aria-labelledby="checklist-preview-heading"
        >
          <div className="guide-checklist-preview-header">
            <div>
              <h2 id="checklist-preview-heading">Use the checklist</h2>
              <p>
                Work from the top, and write down the evidence as you go. This page doesn&apos;t save your ticks, so
                keep your answers somewhere else.
              </p>
            </div>
            <p className="guide-checklist-count">{checklistItemCount} checks</p>
          </div>

          <div className="guide-checklist-safety">
            <h3>Before you open the files</h3>
            <ul>
              {checklist.safetyItems.map((item, index) => (
                <li key={item}>
                  <label>
                    <input type="checkbox" aria-label={`Safety check ${index + 1}`} />
                    <span>{item}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <div className="prose-guide-section" style={{ paddingBottom: 0, borderBottom: 0 }}>
            <h3 style={{ marginTop: 0 }}>{checklist.copyStep.title}</h3>
            <p><InlineText>{checklist.copyStep.intro}</InlineText></p>
            <Command lines={checklist.copyStep.command} />
            <p style={{ marginTop: 20 }}><InlineText>{checklist.copyStep.warning}</InlineText></p>
            <p><InlineText>{checklist.copyStep.limits}</InlineText></p>
          </div>

          <ol className="guide-working-checklist">
            {checklist.sections.map((section, sectionIndex) => (
              <li id={section.id} key={section.id}>
                <div className="guide-working-checklist-heading">
                  <span aria-hidden="true">
                    {String(sectionIndex + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{section.title}</h3>
                    <p>{section.intro}</p>
                  </div>
                </div>
                <ul>
                  {section.items.map((item, itemIndex) => {
                    const { check, how, command } =
                      typeof item === "string" ? { check: item, how: undefined, command: undefined } : item;
                    return (
                      <li key={check}>
                        <label>
                          <input
                            type="checkbox"
                            aria-label={`${section.title}, check ${itemIndex + 1}`}
                          />
                          <span>{check}</span>
                        </label>
                        {how ? (
                          <div
                            className="prose-guide-section"
                            style={{ padding: "0 0 20px min(38px, 4vw)", borderBottom: 0, fontSize: "0.94rem" }}
                          >
                            <p style={{ margin: 0 }}><InlineText>{how}</InlineText></p>
                            {command ? <Command lines={command} /> : null}
                          </div>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ol>

          <div className="guide-high-risk-note">
            <h3>Raise the bar for high-risk access</h3>
            <p>{checklist.highRiskNote}</p>
          </div>

          <div className="guide-decision-outcomes">
            <h3>Choose one outcome</h3>
            <dl>
              {checklist.outcomes.map((outcome) => (
                <div key={outcome.title}>
                  <dt>{outcome.title}</dt>
                  <dd>{outcome.body}</dd>
                </div>
              ))}
            </dl>
          </div>

          <details className="guide-evidence-record">
            <summary>Copy the evidence record</summary>
            <pre>
              <code>{checklist.evidenceFields.join("\n")}</code>
            </pre>
          </details>

          <div className="guide-checklist-download">
            <div>
              <h3>Take it with you</h3>
              <p>
                The Markdown file has the same checks for a repository, review ticket or notes app. Last reviewed{" "}
                {checklist.lastReviewedLabel}.
              </p>
            </div>
            <a
              href={`${basePath}/guides/so-you-found-a-skill_checklist.md`}
              download="so-you-found-a-skill_checklist.md"
            >
              Download the Markdown checklist ↓
            </a>
          </div>
        </section>

        <section className="prose-guide-section" id="check-these-sources">
          <h2>Where to find each answer</h2>
          <p>
            Check these sources in order. The early ones tell you which files you should be looking at, and the later
            ones tell you what those files do. The{" "}
            <GuideResourceLink href="https://agentskills.io/specification">Agent Skills specification</GuideResourceLink>{" "}
            describes what a package can hold: a SKILL.md file and, optionally, scripts, references and assets.
          </p>
          <GuideTableViewport ariaLabel="Sources to check and what each one answers" className="spectrum-table-wrap">
            <table className="spectrum-table">
              <thead>
                <tr>
                  <th scope="col">Source</th>
                  <th scope="col">What it answers</th>
                </tr>
              </thead>
              <tbody>
                {sourceChecks.map((check, index) => (
                  <tr key={check.source}>
                    <td>
                      <strong>
                        {index + 1}. {check.source}
                      </strong>
                    </td>
                    <td>{check.answers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </GuideTableViewport>
        </section>

        <section className="prose-guide-section" id="what-a-scan-misses">
          <h2>What a clean scan leaves open</h2>
          <p>
            A scan with no findings means the scanner recognized nothing. Cisco says so in the{" "}
            <GuideResourceLink href="https://github.com/cisco-ai-defense/skill-scanner">Skill Scanner README</GuideResourceLink>
            , and it has published how its own scanner did on a set of known malicious and harmless skills.
          </p>
          <GuideDiagram
            spec={{
              kind: "bars",
              title: "Skills Cisco's scanner flagged in its own test",
              caption:
                "Version 2.2.0 on 839 malicious and 545 harmless skills, counting findings of medium severity or higher. The model judge was Gemma 4 26B.",
              measure: "Share of skills flagged, %",
              bars: [
                { label: "Malicious, fixed rules only", value: 8, display: "8.0%", tone: "stop" },
                { label: "Malicious, rules and model judge", value: 66.7, display: "66.7%", tone: "accent" },
                { label: "Harmless, fixed rules only", value: 4.2, display: "4.2%" },
                { label: "Harmless, rules and model judge", value: 15.4, display: "15.4%", tone: "review" },
              ],
              source: {
                label: "Cisco measured results",
                href: "https://github.com/cisco-ai-defense/skill-scanner/blob/main/docs/reference/measured-results.md",
              },
            }}
          />
          <p>
            These are one vendor&apos;s figures for one test set, so they don&apos;t tell you how another scanner will
            do. They do show why the checklist asks you to read the findings yourself, and to add a second approach
            when the skill carries more risk.
          </p>
          <p>
            Check what the scanner sends out, too. NVIDIA&apos;s{" "}
            <GuideResourceLink href="https://docs.nvidia.com/skills/scanning-agent-skills">SkillSpector instructions</GuideResourceLink>{" "}
            say that its semantic analysis can send file contents to the model provider you configure. Even without a
            model, a scan can look up the skill&apos;s dependencies, by name and version, in{" "}
            <GuideResourceLink href="https://osv.dev/">the OSV database</GuideResourceLink>.
          </p>
        </section>

        <section className="prose-guide-section" id="automatic-updates">
          <h2>Will it update automatically?</h2>
          <p>
            That depends on how you installed it. These are the documented routes for three hosts and installers,
            plus files you copy yourself.
          </p>
          <GuideTableViewport ariaLabel="What changes an installed skill, by install route" className="spectrum-table-wrap">
            <table className="spectrum-table">
              <thead>
                <tr>
                  <th scope="col">Install route</th>
                  <th scope="col">What replaces the files</th>
                  <th scope="col">What to check</th>
                </tr>
              </thead>
              <tbody>
                {updateRoutes.map((route) => (
                  <tr key={route.route}>
                    <td>
                      <strong>{route.route}</strong>
                    </td>
                    <td>{route.change}</td>
                    <td>{route.check}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </GuideTableViewport>
          <p>
            The table follows the current documentation for{" "}
            <GuideResourceLink href="https://code.claude.com/docs/en/plugins/install#keep-plugins-updated">
              Claude Code plugins
            </GuideResourceLink>
            , <GuideResourceLink href="https://docs.openclaw.ai/tools/skills">OpenClaw skills</GuideResourceLink>,{" "}
            <GuideResourceLink href="https://github.com/openclaw/clawhub/blob/main/docs/quickstart.md">ClawHub</GuideResourceLink>{" "}
            and{" "}
            <GuideResourceLink href="https://github.com/vercel-labs/skills/blob/main/docs/commands.md">
              the skills CLI
            </GuideResourceLink>
            . Check it again for the version you run.
          </p>
          <p>
            An update command becomes automatic when a startup hook, CI job, scheduler or agent runs it for you, so
            search for those as well. In OpenClaw, the agent can also write and change skills itself through Skill
            Workshop.
          </p>
          <p>
            Downloads at run time are a separate route. A skill can stay the same on disk and still fetch new
            instructions or code each time it runs. Pinning the skill&apos;s own files doesn&apos;t pin those downloads, so
            check them separately. The guide to{" "}
            <GuideResourceLink href={`${basePath}/guides/skill-security-over-time`}>skill security over time</GuideResourceLink>{" "}
            covers what to pin and when to review again.
          </p>
        </section>

        <section className="guide-sources" id="primary-references" aria-labelledby="guide-sources-heading">
          <h2 id="guide-sources-heading">Sources and related guides</h2>
          <ul>
            {checklist.references.map((reference) => (
              <li key={reference.href}>
                <GuideResourceLink href={reference.href}>{reference.label}</GuideResourceLink>
              </li>
            ))}
            {relatedGuides.map((guide) => (
              <li key={guide.href}>
                <GuideResourceLink href={`${basePath}${guide.href}`}>{guide.label}</GuideResourceLink>
              </li>
            ))}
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
