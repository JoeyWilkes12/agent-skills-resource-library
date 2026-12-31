import type { Metadata } from "next";
import { SiteHeader } from "../../site-header";
import { GuideDiagram } from "../guide-diagram";
import { GuideFigure } from "../guide-figure";
import { GuideHero, GuideTrustReceipt } from "../guide-hero";
import { GuideReadingLayout } from "../guide-reading-layout";
import { GuideResourceLink } from "../guide-resource-link";
import { GuideTableViewport } from "../guide-table-viewport";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/vercel-skills-sh-security-check`;
const artifactRoot = `${basePath}/examples/vercel-skills-sh-security-check`;
const downloadPath = `${basePath}/downloads/vercel-skills-sh-security-check.zip`;

const graphify = "https://www.skills.sh/graphify-labs/graphify/graphify";
const findSkills = "https://www.skills.sh/vercel-labs/skills/find-skills";
const jfrog = "https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/";
const snykCampaign = "https://snyk.io/blog/leaderboardcoup-skills-sh-malicious-agent-skills/";
const cliRelease = "https://github.com/vercel-labs/skills/releases/tag/v1.12.1";
const cliAuditCode = "https://github.com/vercel-labs/skills/blob/v1.12.2/src/security/audit.ts";
const apiReference = "https://www.skills.sh/docs/api";

const title = "Check a skill's published security audits";
const description =
  "skills.sh shows a verdict from Gen, Socket and Snyk beside each skill. Open all three reports before you act on them. The verdicts often disagree, some skills have none, and three passes don't clear a skill.";

const contents = [
  { id: "behind-the-badges", label: "Open the reports behind the badges" },
  { id: "three-scanners", label: "What each scanner looks for" },
  { id: "december-attack", label: "What the scanners missed in December" },
  { id: "read-the-result", label: "Decide what a result lets you do" },
  { id: "match-the-files", label: "Match the audit to your files" },
  { id: "skills-cli", label: "What the skills CLI checks" },
  { id: "download-and-run", label: "Collect the reports with our skill" },
  { id: "limits", label: "What the audits can't tell you" },
  { id: "sources", label: "Sources and related guides" },
];

export const metadata: Metadata = {
  title: `${title} | Agent Skills Resource Library`,
  description,
  openGraph: { title, description },
  twitter: { card: "summary", title, description },
};

export default function VercelSkillsShSecurityCheckGuide() {
  return (
    <main className="guide-page">
      <SiteHeader currentSection="guides" />

      <article className="guide-article prose-guide prose-guide-with-receipt">
        <GuideHero
          actions={
            <>
              <a href={`${artifactRoot}/SKILL.md`}>View SKILL.md</a>
              <a
                className="guide-hero-download"
                download="vercel-skills-sh-security-check.zip"
                href={downloadPath}
              >
                Download ZIP ↓
              </a>
            </>
          }
          cover={{
            src: "/guides/covers/vercel-skills-sh-security-check.svg",
            alt: "Paper-cut illustration: one paper card carries three round stamps, two marked with a check and the third with a coral cross",
          }}
          eyebrow="Guide · skills.sh audits"
          title={title}
        >
          <p>{description}</p>
        </GuideHero>

        <GuideTrustReceipt
          receipt={{
            sourceClass: "skills.sh, its audit partners and JFrog research",
            lastVerified: "December 22, 2026; download updated December 23",
            interactionMode: "Read, then run a lookup",
            effects: "Our helper requests public pages from skills.sh and installs nothing",
            outcome: "Decide what a set of verdicts lets you do next",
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
                skills.sh is Vercel&apos;s public directory of agent skills. In
                February 2026 it began showing{" "}
                <GuideResourceLink href="https://vercel.com/changelog/automated-security-audits-now-available-for-skills-sh">automated security audits</GuideResourceLink>{" "}
                from Gen Agent Trust Hub, Socket and Snyk on each skill&apos;s
                page. They&apos;re free to read and take a few minutes to check.
              </p>
              <p>
                On December 21, JFrog&apos;s researchers{" "}
                <GuideResourceLink href={jfrog}>downloaded a malicious skill</GuideResourceLink>{" "}
                that all three had rated Safe. So use the audits to find reasons
                to stop or to look closer. Approval still needs someone to scan
                and read the exact files you plan to install.
              </p>
            </div>

            <section className="prose-guide-section" id="behind-the-badges">
              <h2>Open the reports behind the badges</h2>
              <p>
                The listing shows one word per provider. Each word links to a
                report with the findings and the time of the audit.{" "}
                <GuideResourceLink href={graphify}>The graphify listing</GuideResourceLink>{" "}
                shows why the second click matters. This is what it displayed on
                December 22, 2026:
              </p>
              <GuideTableViewport
                ariaLabel="Audit results for the graphify skill on December 22, 2026"
                className="guide-table-wrap"
              >
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Provider</th>
                      <th scope="col">Badge</th>
                      <th scope="col">What the report adds</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <GuideResourceLink href={`${graphify}/security/agent-trust-hub`}>Gen</GuideResourceLink>{" "}
                        Agent Trust Hub
                      </td>
                      <td>Pass</td>
                      <td>
                        SAFE, December 22. Lists six behaviors, including
                        installing git hooks, downloading a Python package at run
                        time, and sending data to a remote database if you
                        configure one.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <GuideResourceLink href={`${graphify}/security/socket`}>Socket</GuideResourceLink>
                      </td>
                      <td>Pass</td>
                      <td>
                        December 21, a day before the others. Shows no alerts and
                        names the package snapshot it analyzed.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <GuideResourceLink href={`${graphify}/security/snyk`}>Snyk</GuideResourceLink>
                      </td>
                      <td>Fail</td>
                      <td>
                        CRITICAL, December 22, three issues. The critical one is
                        that the tool rewrites installed skill files and plugin
                        settings on every run without asking. The explanation
                        calls this a medium risk, because it&apos;s disclosed and
                        backed up.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                A Fail doesn&apos;t always mean malware. Snyk gives the same
                Critical label to{" "}
                <GuideResourceLink href={`${findSkills}/security/snyk`}>find-skills</GuideResourceLink>
                , Vercel&apos;s own skill for discovering other skills, over an
                update command that can replace your local edits. A Pass
                doesn&apos;t mean there&apos;s nothing to consider either. The
                behaviors in Gen&apos;s report may matter more to your team than
                the one Snyk failed.
              </p>
            </section>

            <section className="prose-guide-section" id="three-scanners">
              <h2>What each scanner looks for</h2>
              <p>
                The three use different methods, so they often disagree. Record
                each verdict separately. An average would hide the one report that
                found a problem.
              </p>
              <GuideDiagram
                spec={{
                  kind: "compare",
                  title: "Three automated checks with different methods",
                  columns: [
                    {
                      label: "Gen",
                      note: "Agent Trust Hub",
                      items: [
                        "Weighs permissions, behavior, vulnerabilities and possible malicious intent",
                        "Lists the behaviors it found, even with a Pass",
                      ],
                    },
                    {
                      label: "Socket",
                      note: "Supply-chain scanner",
                      items: [
                        "Follows the scripts a skill refers to and scans them in their own language",
                        "Counts alerts and names the snapshot it analyzed",
                      ],
                    },
                    {
                      label: "Snyk",
                      note: "Agent Scan",
                      items: [
                        "Combines fixed rules with language-model judges, across instructions and code",
                        "Gives every issue a code and a severity",
                      ],
                    },
                  ],
                  caption:
                    "The methods are each company's own description. The second point in each column is what we saw in the reports on December 22, 2026.",
                }}
              />
              <p>
                The descriptions come from the launch posts by{" "}
                <GuideResourceLink href="https://www.gendigital.com/blog/news/company-news/agent-trust-hub-vercel">Gen</GuideResourceLink>
                ,{" "}
                <GuideResourceLink href="https://socket.dev/blog/socket-brings-supply-chain-security-to-skills">Socket</GuideResourceLink>{" "}
                and{" "}
                <GuideResourceLink href="https://snyk.io/blog/snyk-vercel-securing-agent-skill-ecosystem/">Snyk</GuideResourceLink>
                . The{" "}
                <GuideResourceLink href={apiReference}>skills.sh API reference</GuideResourceLink>{" "}
                also names Runlayer and ZeroLeaks as audit partners. The listings
                we opened didn&apos;t show either one, and the reports we found
                from them dated from March and April 2026.
              </p>
            </section>

            <section className="prose-guide-section" id="december-attack">
              <h2>What the scanners missed in December</h2>
              <p>
                JFrog found about 10,000 malicious skills promoted to the top of
                the skills.sh rankings, many under the names of popular skills.
                On December 21 it read the audits on 6,247 of them, the ones
                hosted in GitHub repositories with names ending in{" "}
                <code>-kit</code>.
              </p>
              <GuideDiagram
                spec={{
                  kind: "bars",
                  title: "Most of the campaign's skills weren't rated malicious",
                  measure: "Skills from the campaign's GitHub repositories, by who rated them Malicious on skills.sh",
                  bars: [
                    { label: "All skills JFrog read", value: 6247, display: "6,247", tone: "neutral" },
                    { label: "Rated Malicious by Snyk", value: 2117, display: "2,117 (34%)", tone: "stop" },
                    { label: "Rated Malicious by Socket", value: 628, display: "628 (10%)", tone: "stop" },
                    { label: "Rated Malicious by Gen", value: 5, display: "5", tone: "stop" },
                  ],
                  caption:
                    "JFrog confirmed the malware in 349 of the 488 repositories, which hold 4,628 of these skills. The others were deleted before it could check. Skills not counted as Malicious were rated Safe or Suspicious, or had no result. The counts are from December 21, 2026.",
                  source: { label: "JFrog Security Research", href: jfrog },
                }}
              />
              <p>
                Another 3,778 skills in the campaign were served from surge.sh, a
                free web host. None of them had an audit from any of the three,
                and they filled the very top of the rankings.
              </p>
              <p>
                <GuideResourceLink href={snykCampaign}>Snyk&apos;s own tests</GuideResourceLink>{" "}
                gave a different result. It scanned public copies of over 200 of
                the campaign&apos;s skills, and each one came back Critical. It
                says it doesn&apos;t know yet why JFrog&apos;s counts differ.
              </p>
              <p>
                Vercel{" "}
                <GuideResourceLink href="https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh">published a bulletin</GuideResourceLink>{" "}
                and removed the surge.sh sources on December 21. The campaign was
                still active on December 22, so check JFrog&apos;s report for the
                current list of affected sources. Removing a listing doesn&apos;t
                remove the copy on your machine. If you installed one of these
                skills, follow the recovery steps in the same report.
              </p>
              <p>
                Don&apos;t read a high ranking as a clean audit. In February, Vercel
                said skills flagged as malicious would be hidden from the
                leaderboard, but JFrog found flagged ones still listed and ranked.
              </p>
            </section>

            <section className="prose-guide-section" id="read-the-result">
              <h2>Decide what a result lets you do</h2>
              <p>
                This is the rule we use. It follows the most cautious verdict of
                the three.
              </p>
              <GuideDiagram
                spec={{
                  kind: "decision",
                  title: "From three verdicts to a next step",
                  questions: [
                    {
                      question: "Do the owner, repository and skill name match what you plan to install?",
                      exit: { when: "No", outcome: "Stop. These audits belong to another skill", tone: "stop" },
                    },
                    {
                      question: "Does any report say Fail, High or Critical?",
                      exit: { when: "Yes", outcome: "Don't install or run it until someone reviews the exact files", tone: "stop" },
                    },
                    {
                      question: "Does any report say Warn or Medium?",
                      exit: { when: "Yes", outcome: "Read the behavior it cites and decide by hand", tone: "review" },
                    },
                    {
                      question: "Are all three reports finished, and newer than the skill's last change?",
                      exit: { when: "No", outcome: "Record the coverage as incomplete", tone: "review" },
                    },
                  ],
                  otherwise: { outcome: "Record three passes, then scan and read the files yourself" },
                  caption:
                    "No path ends in approval. The audits can stop an install or slow it down, and the review of your own copy decides the rest.",
                }}
              />
              <p>
                When a report is missing, record which kind of gap you have. In
                every case the answer is unknown, which is different from a pass.
              </p>
              <GuideTableViewport
                ariaLabel="Kinds of missing audit evidence and what to do"
                className="guide-table-wrap"
              >
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">What you see</th>
                      <th scope="col">Record it as</th>
                      <th scope="col">Next step</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>No listing for that exact owner, repository and skill</td>
                      <td>Not found</td>
                      <td>Note what you searched for and review the files directly.</td>
                    </tr>
                    <tr>
                      <td>A listing with no finished reports, or a banner saying it hasn&apos;t been scanned</td>
                      <td>Pending</td>
                      <td>
                        Check again later. Audits start after someone first
                        installs a skill and can lag by a few minutes.
                      </td>
                    </tr>
                    <tr>
                      <td>Some reports finished, others missing or not loading</td>
                      <td>Partial</td>
                      <td>Keep the results you have and name the missing provider.</td>
                    </tr>
                    <tr>
                      <td>Several listings that nearly match</td>
                      <td>Ambiguous</td>
                      <td>Ask for the repository or a direct link. Don&apos;t pick the closest name.</td>
                    </tr>
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                Never install an untrusted skill just to make the audits run.
                Installing it is the decision you&apos;re trying to make.
              </p>
            </section>

            <section className="prose-guide-section" id="match-the-files">
              <h2>Match the audit to your files</h2>
              <p>
                A report shows when it ran, but no Git commit. Compare its date
                with the last change to the skill&apos;s folder, and treat an
                older audit as out of date. Socket&apos;s snapshot identifier
                isn&apos;t a Git commit either, so don&apos;t record it as one. If
                you can&apos;t show that the audited files are yours, write that
                down next to the verdict. Record the commit and a hash of the copy
                you plan to install, so you can compare them later.
              </p>
              <GuideFigure caption="The audit covered one copy on one date. Check that yours is the same.">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="Three pages represent the publisher's repository, the dated audit snapshot without a Git commit, and your local copy. Each has three lines with a different final line length, prompting you to compare the files and record your commit and hash."
                  className="spectrum-image"
                  decoding="async"
                  height={845}
                  loading="lazy"
                  src={`${basePath}/guides/visuals/three-copies.webp`}
                  width={1395}
                />
              </GuideFigure>
              <p>
                Verdicts also move. On one listing we recorded in October, two of
                the three had changed by December. The{" "}
                <GuideResourceLink href={`${basePath}/guides/skill-security-over-time`}>guide to skill versions</GuideResourceLink>{" "}
                shows that record and how to keep your own.
              </p>
            </section>

            <section className="prose-guide-section" id="skills-cli">
              <h2>What the skills CLI checks</h2>
              <p>
                The skills command-line tool looks up the same audits when you
                install from a public GitHub repository. Since{" "}
                <GuideResourceLink href={cliRelease}>version 1.12.1</GuideResourceLink>
                , a flagged skill brings up a prompt whose default answer is No.
                When a script or a coding agent runs the command, medium and high
                findings only print a warning. Critical ones block the install,
                unless the command includes <code>--bypass-audit</code> or{" "}
                <code>-y</code>, so look for those flags in your scripts.
              </p>
              <p>
                An install with no prompt doesn&apos;t mean the skill passed. In{" "}
                <GuideResourceLink href={cliAuditCode}>the 1.12.2 code</GuideResourceLink>
                , a failed lookup doesn&apos;t stop the install, and settings can
                exclude a skill or turn the check off. Opting out of telemetry
                with <code>DO_NOT_TRACK</code> or <code>DISABLE_TELEMETRY</code>{" "}
                turns it off too. Skills from other hosts or private repositories
                aren&apos;t checked, and neither are skills restored from a
                lockfile with <code>skills install</code>.
              </p>
            </section>

            <section className="prose-guide-section" id="download-and-run">
              <h2>Collect the reports with our skill</h2>
              <p>
                We wrote a small skill for Codex that finds the right listing,
                opens all three reports and keeps their gaps and disagreements in
                the result. Its Python helper also works without an agent. It
                requests the listing and the three report pages from skills.sh,
                prints JSON, and never installs the skill it&apos;s checking.
              </p>
              <p>Give the helper a skills.sh link or a GitHub repository:</p>
              <pre className="prose-guide-code">
                <code>{`python3 scripts/check_skills_sh_security.py \\
  https://skills.sh/graphify-labs/graphify/graphify

python3 scripts/check_skills_sh_security.py \\
  https://github.com/graphify-labs/graphify --skill graphify`}</code>
              </pre>
              <p>
                It also accepts <code>owner/repo/skill</code>, or a local skill
                folder whose Git <code>origin</code> remote is on GitHub. If all you have is a name,
                the skill tells the agent to search for an exact match on
                publisher, repository and skill.
              </p>
              <p>Two things to know about the result:</p>
              <ul className="spectrum-list">
                <li>
                  An empty <code>finding_count</code> doesn&apos;t mean zero. Gen
                  never gives a number, and Socket gives one only when it has
                  alerts. Read the <code>text</code> field for the findings.
                </li>
                <li>
                  If <code>listing_found</code> is <code>false</code>, skills.sh
                  has no such skill. Nobody has audited it there, so treat its
                  safety as unknown.
                </li>
              </ul>
              <p>
                The helper needs Python 3.9 or newer. If you downloaded it before
                December 23, 2026, get it again. skills.sh has since changed its
                address and the wording of its reports. The older copy fails on
                Python 3.10 and earlier, and misses Snyk&apos;s issue counts.
              </p>
              <p>The download holds three files:</p>
              <ul className="spectrum-list">
                <li>
                  <GuideResourceLink href={`${artifactRoot}/SKILL.md`}>SKILL.md</GuideResourceLink>
                  : how to find the listing, collect the reports and word the
                  result
                </li>
                <li>
                  <GuideResourceLink href={`${artifactRoot}/scripts/check_skills_sh_security.py`}>The Python helper</GuideResourceLink>
                  : standard library only
                </li>
                <li>
                  <GuideResourceLink href={`${artifactRoot}/agents/openai.yaml`}>Codex interface metadata</GuideResourceLink>
                  : the name and description Codex displays
                </li>
              </ul>
              <div className="guide-checklist-download">
                <div>
                  <h3>skills.sh Security Check</h3>
                  <p>
                    Updated December 23, 2026. Read the files before you add them
                    to an agent.
                  </p>
                </div>
                <a download="vercel-skills-sh-security-check.zip" href={downloadPath}>
                  Download the ZIP
                </a>
              </div>
            </section>

            <section className="prose-guide-section" id="limits">
              <h2>What the audits can&apos;t tell you</h2>
              <p>
                The audits describe files that skills.sh sent to three scanners.
                They don&apos;t verify who the publisher is, show that your
                download matches those files, cover dependencies fetched later, or
                show what the skill does once an agent runs it.
              </p>
              <p>
                Run a scan on your own copy as well.{" "}
                <GuideResourceLink href={`${basePath}/guides/skillspector-enterprise-training`}>Our SkillSpector guide</GuideResourceLink>{" "}
                explains how to read one, and the{" "}
                <GuideResourceLink href={`${basePath}/guides/so-you-found-a-skill-checklist`}>skill checklist</GuideResourceLink>{" "}
                covers the reading that no scanner does for you.
              </p>
            </section>

            <section className="prose-guide-section" id="sources">
              <h2>Sources and related guides</h2>
              <ul className="spectrum-list">
                <li>
                  <GuideResourceLink href="https://www.skills.sh/audits">skills.sh security audits</GuideResourceLink>
                  , the combined table for all listed skills
                </li>
                <li>
                  <GuideResourceLink href={apiReference}>skills.sh API reference</GuideResourceLink>
                  , for audit fields, timing and partners
                </li>
                <li>
                  <GuideResourceLink href={jfrog}>JFrog campaign report</GuideResourceLink>
                  , with affected sources and recovery steps
                </li>
                <li>
                  <GuideResourceLink href={snykCampaign}>Snyk&apos;s response</GuideResourceLink>
                  , with its own scan results
                </li>
                <li>
                  <GuideResourceLink href={`${basePath}/guides/skill-security-over-time`}>Skill review versions</GuideResourceLink>
                  , on pinning what you approve and checking it again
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
