import type { Metadata } from "next";
import { GuideDiagram } from "../guide-diagram";
import { GuideFigure } from "../guide-figure";
import { GuideHero, GuideTrustReceipt } from "../guide-hero";
import { GuideReadingLayout } from "../guide-reading-layout";
import { GuideResourceLink } from "../guide-resource-link";
import { GuideTableViewport } from "../guide-table-viewport";
import { SiteHeader } from "../../site-header";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/skillspector-enterprise-training`;
const handout = `${basePath}/guides/skillspector-enterprise-training.jpg`;
const repository = "https://github.com/NVIDIA/SkillSpector";
const scanningGuide = "https://docs.nvidia.com/skills/scanning-agent-skills";
const study = "https://arxiv.org/abs/2601.10338";
const ciscoDocs = "https://github.com/cisco-ai-defense/skill-scanner/blob/main/docs/reference/measured-results.md";
const snykDocs = "https://github.com/snyk/agent-scan/blob/main/docs/scanning.md";

const title = "How a team should read a SkillSpector scan";
const description =
  "NVIDIA's scanner finds risky patterns in an agent skill before anyone installs it. It can also answer SAFE while a high-severity finding is still open, so agree in advance what your team does with each result.";

const contents = [
  { id: "choose-a-scanner", label: "When to choose SkillSpector, Cisco or Snyk" },
  { id: "early-gate", label: "One in four published skills had something to review" },
  { id: "preliminary-pass", label: "What each pass can see" },
  { id: "data-boundary", label: "Decide where a skill's contents may go" },
  { id: "runbook", label: "Scan the exact version you would install" },
  { id: "read-completeness", label: "Read coverage before the score" },
  { id: "interpret-score", label: "Why a low score can hide a high finding" },
  { id: "enterprise-decision", label: "A decision path your team can adopt" },
  { id: "training-handout", label: "Run a short training session" },
  { id: "presentation-and-training-sources", label: "Sources and related guides" },
];

export const metadata: Metadata = {
  title: `${title} | Agent Skills Resource Library`,
  description,
  openGraph: { title, description, images: [handout] },
  twitter: { card: "summary_large_image", title, description, images: [handout] },
};

export default function SkillSpectorEnterpriseTrainingGuide() {
  return (
    <main className="guide-page">
      <SiteHeader currentSection="guides" />

      <article className="guide-article prose-guide prose-guide-with-receipt">
        <GuideHero
          actions={
            <>
              <a href={`${path}#enterprise-decision`}>See the decision path</a>
              <a className="guide-hero-download" href={`${path}#training-handout`}>
                Get the training handout
              </a>
            </>
          }
          cover={{
            src: "/guides/covers/skillspector-enterprise-training.svg",
            alt: "Paper-cut illustration: a round lens held over a tidy stack of cards shows the layers cut away beneath the surface, with a small coral piece at the bottom",
          }}
          eyebrow="Guide · Team training"
          title={title}
        >
          <p>{description}</p>
        </GuideHero>

        <GuideTrustReceipt
          receipt={{
            sourceClass: "Vendor documentation and published studies",
            lastVerified: "December 22, 2026, against SkillSpector 2.14.0",
            interactionMode: "Read and plan",
            effects: "Reading only; the scan commands can send data to outside services",
            outcome: "Agree which scan results stop an install, and who decides",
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
                <GuideResourceLink href={repository}>SkillSpector</GuideResourceLink>{" "}
                is NVIDIA&apos;s open-source scanner for agent skills. Give it a
                repository, a ZIP file, a folder or a single{" "}
                <code>SKILL.md</code>, and it reports risky instructions, code
                and dependencies with a score from 0 to 100. It{" "}
                <GuideResourceLink href={`${repository}#trust-model-and-data-egress`}>never runs the skill</GuideResourceLink>{" "}
                it is scanning.
              </p>
              <p>
                Make it the first check before installation. A clean report
                narrows the review that follows. It can&apos;t tell you who
                published the skill, whether your copy is the one that was
                reviewed, or what will happen once an agent runs it.
              </p>
              <p>
                This page is for whoever writes that rule for a team. For a look
                inside a skill first, see{" "}
                <GuideResourceLink href={`${basePath}/guides/skillspector-skill-demo`}>what a skill contains</GuideResourceLink>
                . For a procedure an agent can follow, download{" "}
                <GuideResourceLink href={`${basePath}/guides/skillspector-skill-demo-v2`}>SkillSpector Review v2</GuideResourceLink>
                .
              </p>
              <GuideFigure caption="This handout matches the August 2026 edition of this guide, written for SkillSpector 2.9.2. It lists 68 patterns under static analysis. NVIDIA now advertises 71, and both counts include the check that needs a model. An active critical finding now blocks installation at any score.">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="One-page handout titled NVIDIA SkillSpector for Enterprise Teams, with six panels on the early gate, the three-stage decision path, static analysis, the semantic stage, the two scan commands, and reading completeness and score, above a decision checklist"
                  className="spectrum-image"
                  src={handout}
                />
              </GuideFigure>
            </div>

            <section className="prose-guide-section" id="choose-a-scanner">
              <h2>When to choose SkillSpector, Cisco or Snyk</h2>
              <p>
                SkillSpector fits a team that checks skills before installing
                them and has someone to read what it flags, because it flags a
                lot. Two other scanners do a similar job and suit other
                situations.
              </p>
              <GuideTableViewport
                ariaLabel="SkillSpector, Cisco Skill Scanner and Snyk Agent Scan compared"
                className="spectrum-table-wrap"
              >
                <table className="spectrum-table" style={{ minWidth: 740 }}>
                  <thead>
                    <tr>
                      <th scope="col" style={{ width: "18%" }}>Scanner</th>
                      <th scope="col" style={{ width: "22%" }}>Choose it when</th>
                      <th scope="col" style={{ width: "30%" }}>What leaves the machine</th>
                      <th scope="col">Accuracy its maker reports</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>NVIDIA SkillSpector</strong></td>
                      <td>You check skills before they&apos;re installed, and someone will read every flag.</td>
                      <td>File contents, to your model provider (NVIDIA&apos;s hosted service by default) or a local model. Dependency names and versions go to OSV.dev either way, unless you supply a local copy.</td>
                      <td>None. <GuideResourceLink href="https://arxiv.org/abs/2612.38115">NVIDIA&apos;s December paper</GuideResourceLink> says it claims no precision or recall.</td>
                    </tr>
                    <tr>
                      <td><strong>Cisco Skill Scanner</strong></td>
                      <td>You want published test results, or a shorter list to review.</td>
                      <td>Nothing by default, by Cisco&apos;s account. An optional model judge sends skill contents to your provider or <GuideResourceLink href="https://cisco-ai-defense.github.io/docs/skill-scanner/llm-providers">a local model</GuideResourceLink>. Cloud checks are separate options.</td>
                      <td>Rules alone flagged 8.0% of 839 malicious skills and 4.2% of 545 harmless ones in <GuideResourceLink href={ciscoDocs}>Cisco&apos;s own test</GuideResourceLink>. With Gemma 4 26B as the judge, those rose to 66.7% and 15.4%.</td>
                    </tr>
                    <tr>
                      <td><strong>Snyk Agent Scan</strong></td>
                      <td>You need to find the skills and MCP servers already on people&apos;s machines.</td>
                      <td>Skill files, MCP configurations and client details <GuideResourceLink href={snykDocs}>go to Snyk</GuideResourceLink>, with secrets redacted. Its <code>inspect</code> command takes stock without asking Snyk for an analysis. Either way, reading an MCP server&apos;s tools can start the program in its configuration or contact its address.</td>
                      <td>Its critical checks caught 90% to 100% of confirmed malicious skills and flagged none of 100 popular ones, says <GuideResourceLink href="https://snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub/">a February 2026 article</GuideResourceLink> on an earlier version.</td>
                    </tr>
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                Those figures come from different tests, so they don&apos;t rank the
                three. Cisco&apos;s count findings of medium severity or higher, and
                it hasn&apos;t measured its default model.
              </p>
              <p>
                Cisco also ran{" "}
                <GuideResourceLink href="https://huggingface.co/spaces/Vineethsain/skill-scanner-vs-skillspector">a direct comparison</GuideResourceLink>{" "}
                of SkillSpector 2.11.2 and an earlier setup of its own scanner,
                with the same skills and model. SkillSpector caught more of the
                malicious skills, 80.0% against 49.0%. It also flagged more of the
                harmless ones, 66.5% against 17.6%. Cisco is a competitor, and
                both tools have changed since.
              </p>
              <p>
                Two 2026 papers show how much the setup matters.{" "}
                <GuideResourceLink href="https://arxiv.org/abs/2606.07131">MalSkillBench</GuideResourceLink>{" "}
                used 3,944 malicious skills. Cisco&apos;s scanner caught 35.6% of
                them with rules alone and 92.7% with a model, but the model also
                flagged more than a third of 4,000 harmless skills. Snyk&apos;s
                caught 28.7%, or 77.2% of the 703 collected from real
                marketplaces. The paper didn&apos;t test SkillSpector.
              </p>
              <p>
                <GuideResourceLink href="https://arxiv.org/abs/2612.09027">The Sentinel paper</GuideResourceLink>{" "}
                ran SkillSpector and Cisco&apos;s scanner on skills from the same
                collection, with rules alone. When the attack was written as plain
                instructions, SkillSpector flagged 17.3% as high or worse and
                Cisco&apos;s scanner 28.7%. Either one or the other caught 32%.
              </p>
              <h3>When to add a second scanner</h3>
              <p>
                Add one when a skill ships programs, archives or a lot of code, or
                when it can reach something you can&apos;t afford to lose.
                SkillSpector can&apos;t analyze compiled or encrypted files. If the
                skill is mostly instructions, a second set of rules adds little, so
                use a pass where a model reads the text, or have a person read it.
              </p>
              <p>
                In{" "}
                <GuideResourceLink href="https://arxiv.org/abs/2606.01494">a study of 67,453 skills</GuideResourceLink>{" "}
                by OpenClaw and NVIDIA staff, SkillSpector flagged 14 of the 206 that the
                ClawHub registry had labeled malicious, while VirusTotal flagged
                150. The registry labels skills automatically and uses both
                tools&apos; results to do it. So the gap shows that they look at
                different things, and it doesn&apos;t measure how accurate either
                one is.
              </p>
              <p className="guide-source-note">
                We read these sources on December 24, 2026, when the current
                versions were SkillSpector 2.14.0, Cisco Skill Scanner 2.3.4 and
                Snyk Agent Scan 0.7.5. We didn&apos;t run any scanner for this
                section.
              </p>
            </section>

            <section className="prose-guide-section" id="early-gate">
              <h2>One in four published skills had something to review</h2>
              <p>
                In December 2025, researchers collected skills from two public
                marketplaces and{" "}
                <GuideResourceLink href={study}>analyzed 31,132 of them</GuideResourceLink>{" "}
                with their own detector, SkillScan. It flagged 26.1%. About half
                of those had only low-severity problems, such as dependencies
                with no pinned version.
              </p>
              <GuideDiagram
                spec={{
                  kind: "share",
                  title: "Most skills had nothing flagged, and one in twenty looked hostile",
                  whole: "31,132 skills, each counted once at its highest severity",
                  parts: [
                    { label: "Nothing flagged", value: 73.9, display: "73.9%", tone: "ready" },
                    { label: "Low: insecure habits, probably careless", value: 12.8, display: "12.8%", tone: "neutral" },
                    { label: "Medium: intent unclear", value: 8.1, display: "8.1%", tone: "review" },
                    { label: "High: patterns that suggest malicious intent", value: 5.2, display: "5.2%", tone: "stop" },
                  ],
                  caption:
                    "These are automated screening results. The authors ask readers to treat them as patterns that deserve a review, and they did not confirm that every skill in the high tier was malware.",
                  source: { label: "Agent Skills in the Wild", href: study },
                }}
              />
              <p>
                Skills that bundled scripts were flagged more often: 40.6% of the
                time, against 24.2% for skills with instructions only. The study
                reports an odds ratio of 2.12. On a set of 200 skills labelled by
                hand, 86.7% of the detector&apos;s flags were
                right and it caught 82.5% of the real problems.
              </p>
              <p>
                NVIDIA quotes the same study in SkillSpector&apos;s README. The
                numbers describe the marketplaces. They don&apos;t measure how
                accurate SkillSpector is.
              </p>
            </section>

            <section className="prose-guide-section" id="preliminary-pass">
              <h2>What each pass can see</h2>
              <p>
                SkillSpector works in two passes. The static pass applies fixed
                rules. The optional semantic pass asks a language model what the
                files mean when read together. The rest falls to people.
              </p>
              <p>
                For version 2.14.0, NVIDIA advertises{" "}
                <GuideResourceLink href={`${repository}/blob/v2.14.0/README.md#vulnerability-patterns`}>71 patterns in 17 categories</GuideResourceLink>
                . That count covers the whole scanner. At least one of them, which
                compares an MCP tool&apos;s description with its code,{" "}
                <GuideResourceLink href={`${repository}/blob/v2.14.0/docs/B.3.2-mcp-tool-poisoning.md`}>needs the model</GuideResourceLink>{" "}
                and is skipped in a static-only scan.
              </p>
              <GuideDiagram
                spec={{
                  kind: "compare",
                  title: "Three kinds of review, each with its own blind spots",
                  columns: [
                    {
                      label: "Static pass",
                      note: "Fixed rules, no model",
                      items: [
                        "Hidden text and known injection phrases",
                        "Dangerous calls, and secrets flowing to the network",
                        "Malware signatures (YARA rules)",
                        "Vulnerable or unpinned dependencies",
                        "Permissions for MCP tools that don't match the code",
                      ],
                    },
                    {
                      label: "Semantic pass",
                      note: "A model reads the files",
                      items: [
                        "A description that doesn't match the behavior",
                        "Reworded or indirect prompt injection",
                        "Vague triggers and missing warnings",
                        "Access broader than the purpose needs",
                      ],
                    },
                    {
                      label: "Your reviewers",
                      note: "People and policy",
                      tone: "accent",
                      items: [
                        "Who published it, and which commit",
                        "Whether the access is acceptable here",
                        "Exceptions, with a named owner",
                        "Limits at runtime: sandbox, network, secrets",
                      ],
                    },
                  ],
                  caption:
                    "Neither pass runs the skill. NVIDIA also lists non-English text, text inside images, and compiled or encrypted files as things the scanner can miss.",
                  source: { label: "SkillSpector limitations", href: `${repository}#limitations` },
                }}
              />
              <p>
                Static rules flag quoted attack examples and miss new wordings of
                an old attack. A model reads the context, so it can clear up some
                of those false alarms, but it also misses things. When the
                marketplace researchers added one to their own static rules, the
                share of flags that were right rose from 71.4% to 86.7%, and the
                share of real problems caught fell from 91.2% to 82.5%.
              </p>
              <p>
                SkillSpector{" "}
                <GuideResourceLink href={`${repository}#how-it-works`}>keeps every static finding</GuideResourceLink>
                , whatever the model says. If the model reviewed a finding and
                didn&apos;t confirm it, the report tags it{" "}
                <code>llm-unconfirmed</code>. Treat the model&apos;s opinion about
                intent as evidence for a reviewer, never as a fact about the
                author. It can change between runs, misread legitimate security
                material, and be targeted by text in the skill itself.
              </p>
            </section>

            <section className="prose-guide-section" id="data-boundary">
              <h2>Decide where a skill&apos;s contents may go</h2>
              <p>
                The semantic pass is on by default, and it{" "}
                <GuideResourceLink href={`${repository}#trust-model-and-data-egress`}>sends file contents to a model provider</GuideResourceLink>
                . Choose that provider before anyone scans private work.{" "}
                <GuideResourceLink href={`${repository}#llm-analysis`}>The supported providers</GuideResourceLink>{" "}
                include hosted APIs, cloud platforms and local models.
              </p>
              <p>
                Adding <code>--no-llm</code> stops the model calls, but the scan
                still isn&apos;t offline. SkillSpector sends the names and versions of
                the skill&apos;s dependencies to{" "}
                <GuideResourceLink href="https://osv.dev">OSV.dev</GuideResourceLink>{" "}
                to look up known vulnerabilities. If those names are sensitive,
                point <code>SKILLSPECTOR_OSV_DB_PATH</code> at a local copy of the
                database.
              </p>
              <p>
                Teams that used the Codex CLI as the model provider need another
                one. NVIDIA{" "}
                <GuideResourceLink href={`${repository}/releases/tag/v2.13.0`}>disabled it in 2.13.0</GuideResourceLink>{" "}
                because its read-only sandbox could still reach secrets on the
                host.
              </p>
            </section>

            <section className="prose-guide-section" id="runbook">
              <h2>Scan the exact version you would install</h2>
              <p>
                A default branch can change after you approve it. Pick a commit,
                check it out, and scan the skill&apos;s own folder. Install the
                scanner from{" "}
                <GuideResourceLink href="https://pypi.org/project/skillspector/">its PyPI release</GuideResourceLink>{" "}
                and record the version, because a newer one can score the same
                files differently.
              </p>
              <pre className="prose-guide-code">
                <code>{`uv tool install --python 3.13 skillspector
skillspector --version`}</code>
              </pre>
              <p>Run the static pass first. It needs no model credentials.</p>
              <pre className="prose-guide-code">
                <code>{`skillspector scan ./checked-out-skill --no-llm \\
  --fail-on-incomplete \\
  --format json --output preliminary-static.json`}</code>
              </pre>
              <p>
                Then run the semantic pass, once an approved provider is
                configured.
              </p>
              <pre className="prose-guide-code">
                <code>{`skillspector scan ./checked-out-skill \\
  --fail-on-incomplete \\
  --format json --output semantic-review.json`}</code>
              </pre>
              <p>
                On Windows, leave out <code>--output</code> and redirect the
                report instead. If the skill is part of a plugin, the scan covers
                the bundled skills only. NVIDIA says to{" "}
                <GuideResourceLink href={scanningGuide}>review the other plugin parts</GuideResourceLink>{" "}
                separately: MCP server, hooks, commands and subagents.
              </p>
            </section>

            <section className="prose-guide-section" id="read-completeness">
              <h2>Read coverage before the score</h2>
              <p>
                A low score from a scan that skipped half the files means very
                little. Open the JSON report and check these fields in order.
              </p>
              <GuideTableViewport
                ariaLabel="Report fields to check before the score"
                className="spectrum-table-wrap"
              >
                <table className="spectrum-table">
                  <thead>
                    <tr>
                      <th scope="col" style={{ width: "38%" }}>Field</th>
                      <th scope="col">What to ask</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>skillspector_version</code></td>
                      <td>Which scanner and rules produced this evidence?</td>
                    </tr>
                    <tr>
                      <td><code>analysis_completeness</code></td>
                      <td>Was everything in the skill analyzed? If not, the report lists what was missed and why.</td>
                    </tr>
                    <tr>
                      <td><code>llm_requested</code>, <code>llm_calls_attempted</code>, <code>llm_calls_succeeded</code></td>
                      <td>Did you ask for the semantic pass, and did every model call succeed? <code>llm_available</code> doesn&apos;t answer this. It can be true when no call was made.</td>
                    </tr>
                    <tr>
                      <td><code>llm_degraded</code></td>
                      <td>Is part of the model&apos;s work missing? The field appears only when it is, and SAFE then becomes CAUTION.</td>
                    </tr>
                    <tr>
                      <td><code>meta_analysis_applied</code></td>
                      <td>Did the model review the static findings? False can mean that the review failed or that there was nothing to review.</td>
                    </tr>
                    <tr>
                      <td><code>suppressed</code></td>
                      <td>Which findings were accepted earlier and left out of the score? Who accepted them, and why?</td>
                    </tr>
                    <tr>
                      <td><code>max_issue_severity</code></td>
                      <td>What is the worst single finding, whatever the total says?</td>
                    </tr>
                    <tr>
                      <td><code>issues</code></td>
                      <td>Which line supports each finding, and how confident is the rule? That confidence applies to the finding. It says nothing about the scan as a whole.</td>
                    </tr>
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                Teams that rescan often can store accepted findings in a{" "}
                <GuideResourceLink href={`${repository}/blob/main/docs/SUPPRESSION.md`}>suppression baseline</GuideResourceLink>
                . Give each entry a reason and an owner. Exact baselines stop
                matching when the source or the scanner version changes, so the
                findings come back for another look.
              </p>
            </section>

            <section className="prose-guide-section" id="interpret-score">
              <h2>Why a low score can hide a high finding</h2>
              <p>
                The score adds up findings. A critical one starts at 50 points, a
                high one at 25, a medium one at 10 and a low one at 5, and each is
                then{" "}
                <GuideResourceLink href={`${repository}#risk-scoring`}>scaled by its confidence</GuideResourceLink>
                . In NVIDIA&apos;s own example, a single high finding at 0.4
                confidence in a Markdown file gives a score of 10 and a LOW label.
                In an executable file, a finding counts 1.3 times as much. Repeats
                of the same rule count at half, then a quarter, then nothing, so twenty
                hits on one high rule in a Markdown file add up to 43 at most.
              </p>
              <GuideTableViewport
                ariaLabel="SkillSpector score bands"
                className="spectrum-table-wrap"
              >
                <table className="spectrum-table">
                  <thead>
                    <tr>
                      <th scope="col">Score</th>
                      <th scope="col">Report says</th>
                      <th scope="col">Suggested response</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td style={{ whiteSpace: "nowrap" }}>0–20</td><td>LOW, SAFE</td><td>If no high finding is open, continue with provenance, permission and code review.</td></tr>
                    <tr><td style={{ whiteSpace: "nowrap" }}>21–50</td><td>MEDIUM, CAUTION</td><td>Have a named reviewer decide before installation.</td></tr>
                    <tr><td style={{ whiteSpace: "nowrap" }}>51–80</td><td>HIGH, DO NOT INSTALL</td><td>Block until fixed or formally accepted.</td></tr>
                    <tr><td style={{ whiteSpace: "nowrap" }}>81–100</td><td>CRITICAL, DO NOT INSTALL</td><td>Block and escalate to security.</td></tr>
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                An active critical finding overrides the bands and means DO NOT
                INSTALL at any score. A high finding has no such protection. By
                NVIDIA&apos;s own account, a full scan can end at 20 points and SAFE
                while one is still open.
              </p>
              <p>
                So don&apos;t read the score as the chance that a skill is malicious,
                or as a percentage of safety. And don&apos;t gate on the exit code
                alone, since a CAUTION result can exit with zero.
              </p>
            </section>

            <section className="prose-guide-section" id="enterprise-decision">
              <h2>A decision path your team can adopt</h2>
              <p>
                NVIDIA&apos;s{" "}
                <GuideResourceLink href={`${scanningGuide}#triage-policy`}>triage policy</GuideResourceLink>{" "}
                for publishing says to block critical and high findings until
                they&apos;re fixed or formally accepted. The path below is this
                library&apos;s suggestion for applying that to installs.
              </p>
              <GuideDiagram
                spec={{
                  kind: "decision",
                  title: "What to do with a finished report",
                  questions: [
                    {
                      question: "Did the scan fail, skip files, or lose part of a semantic pass you asked for?",
                      exit: { when: "Yes", outcome: "Hold. Fix the cause and scan again, or have a named reviewer accept the gap in writing.", tone: "review" },
                    },
                    {
                      question: "Is a critical or high finding open, or is the score above 50?",
                      exit: { when: "Yes", outcome: "Block until it's fixed or a named owner accepts the risk in writing.", tone: "stop" },
                    },
                    {
                      question: "Is there a medium finding, a CAUTION result or a suppressed finding?",
                      exit: { when: "Yes", outcome: "Hold. A named reviewer decides and records why.", tone: "review" },
                    },
                  ],
                  otherwise: { outcome: "Move on to provenance, permissions and code review.", tone: "ready" },
                  caption:
                    "The last box still isn't an approval. Whoever signs off should read the scripts, network calls, credential use and destructive actions, even when the score is low.",
                }}
              />
              <p>Write these down before the first install:</p>
              <ul className="spectrum-list">
                <li>Who may accept a critical or high finding, and where that decision is recorded.</li>
                <li>Which model provider may receive skill contents, and which skills must stay local.</li>
                <li>What triggers a new scan: a change to the skill, its dependencies, the scanner, the model or your policy.</li>
                <li>Which controls apply after installation: least privilege, sandboxing, limits on outbound traffic, isolated secrets and monitoring.</li>
              </ul>
              <p>
                For skills it publishes itself, NVIDIA goes further. Its{" "}
                <GuideResourceLink href="https://docs.nvidia.com/skills/agent-skill-trust-pipeline">trust pipeline</GuideResourceLink>{" "}
                adds an evaluation of whether the skill helps, a card naming its
                owner and risks, and a signature that lets you check your copy
                against the one that was released.
              </p>
            </section>

            <section className="prose-guide-section" id="training-handout">
              <h2>Run a short training session</h2>
              <p>
                Use a real result that people can argue about. A static-only scan
                of this library&apos;s own skill in August 2026 scored 7 out of 100,
                LOW and SAFE, with one medium finding on the words “without
                asking.”{" "}
                <GuideResourceLink href={`${basePath}/guides/skillspector-skill-demo#implicit-activation`}>Read that finding</GuideResourceLink>{" "}
                together, walk through the decision path, and ask who in your
                company could accept it.
              </p>
              <p>
                The one-page handout is at the top of this page.{" "}
                <GuideResourceLink href={handout}>Open it full size</GuideResourceLink>{" "}
                to print it or drop it into a slide deck.
              </p>
              <GuideFigure caption="A one-page summary for SkillSpector 2.14.0. The handout at the top of the page covers 2.9.2.">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="A blueprint pairs a checklist, a model reading files and a team with their review roles. Four score bands highlight critical in coral above a warning to check coverage even if the result says SAFE."
                  className="spectrum-image"
                  decoding="async"
                  height={1143}
                  loading="lazy"
                  src={`${basePath}/guides/visuals/scan-handout.webp`}
                  style={{ marginInline: "auto", maxWidth: 620 }}
                  width={1020}
                />
              </GuideFigure>
            </section>

            <section className="prose-guide-section" id="presentation-and-training-sources">
              <h2>Sources and related guides</h2>
              <ul className="spectrum-list">
                <li><GuideResourceLink href={scanningGuide}>NVIDIA&apos;s scanning guide</GuideResourceLink>, with install steps, scan modes and the triage policy</li>
                <li><GuideResourceLink href={`${repository}/releases`}>SkillSpector release notes</GuideResourceLink>, worth checking before you upgrade</li>
                <li><GuideResourceLink href={`${repository}/blob/main/docs/scan-completeness.md`}>Scan completeness notes</GuideResourceLink>, on what counts as a partial scan</li>
                <li><GuideResourceLink href="https://firstgiven.com/blog/agent-skills-security-scanner-skillspector-cisco-snyk">First Given&apos;s scanner comparison</GuideResourceLink>, an October 2026 article that goes further into local models and CI setup</li>
                <li><GuideResourceLink href="https://developer.nvidia.com/blog/nvidia-verified-agent-skills-provide-capability-governance-for-ai-agents/">NVIDIA on verified skills</GuideResourceLink>, the May 2026 article on its signed catalog</li>
                <li><GuideResourceLink href="https://community.owasp.org/attacks/PromptInjection">OWASP on prompt injection</GuideResourceLink>, for people new to the attack</li>
                <li><GuideResourceLink href="https://www.nist.gov/itl/ai-risk-management-framework">NIST&apos;s AI risk framework</GuideResourceLink>, a voluntary framework with a draft update open for comment until February 8, 2027</li>
                <li><GuideResourceLink href={`${basePath}/guides/so-you-found-a-skill-checklist`}>Pre-install confidence checklist</GuideResourceLink>, for the review that follows the scan</li>
                <li><GuideResourceLink href={`${basePath}/guides/reviewing-ui-ux-pro-max-with-skillspector`}>UI/UX Pro Max review</GuideResourceLink>, a full worked example</li>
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
