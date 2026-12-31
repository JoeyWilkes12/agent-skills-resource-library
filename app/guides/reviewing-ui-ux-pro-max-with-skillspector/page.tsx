import type { Metadata } from "next";
import { GuideDiagram } from "../guide-diagram";
import { GuideFigure } from "../guide-figure";
import { GuideHero, GuideTrustReceipt } from "../guide-hero";
import { GuideReadingLayout } from "../guide-reading-layout";
import { GuideResourceLink } from "../guide-resource-link";
import { GuideTableViewport } from "../guide-table-viewport";
import { SiteHeader } from "../../site-header";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/reviewing-ui-ux-pro-max-with-skillspector`;
const repository = "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill";
const scanner = "https://github.com/NVIDIA/SkillSpector";
const v2Guide = `${basePath}/guides/skillspector-skill-demo-v2`;

const title = "Why we didn't install UI/UX Pro Max";
const description =
  "This design skill for coding agents arrived with six add-ons. One of them searched shared credential files before calling Gemini. In August 2026 we reviewed the bundle and decided not to install it.";

const contents = [
  { id: "when-to-use", label: "What it's good for, and when to use something else" },
  { id: "static-screen", label: "Six add-ons, scored from 0 to 83" },
  { id: "read-results", label: "The finding that mattered most" },
  { id: "owasp-patterns", label: "A phrase search found nothing" },
  { id: "semantic-review", label: "An outside model agreed, from a summary" },
  { id: "decision", label: "If you still want the design catalog" },
  { id: "sources", label: "Sources and related guides" },
];

const findings = [
  {
    skill: "design",
    read: "The material concern. It loads dotenv files broadly and also calls Gemini, and some of its output can be active content.",
  },
  {
    skill: "ui-styling",
    read: "Matches in documentation and tests inflated the count. Package commands that can change underneath you, and dependency upkeep, still mattered.",
  },
  {
    skill: "brand",
    read: "Most alerts depended on context. It doesn't declare the permissions it uses, which is a governance gap.",
  },
  {
    skill: "design-system",
    read: "It starts other programs with a fixed list of arguments, so this wasn't shell injection. Its package commands name no version, which is a supply-chain concern.",
  },
  {
    skill: "slides",
    read: "The only alert was an ordinary HTML comment. The HTML it generates still needs normal output controls.",
  },
  {
    skill: "banner-design",
    read: "No static findings. It overlaps with the larger design workflow, which limited its value.",
  },
];

export const metadata: Metadata = {
  title: `${title} | Agent Skills Resource Library`,
  description,
};

export default function ReviewingUiUxProMaxWithSkillspector() {
  return (
    <main className="guide-page">
      <SiteHeader currentSection="guides" />

      <article className="guide-article prose-guide prose-guide-with-receipt">
        <GuideHero
          cover={{
            src: "/guides/covers/reviewing-ui-ux-pro-max-with-skillspector.svg",
            alt: "Paper-cut illustration: a fan of six plain color swatches with a round magnifier over one of them, showing a small coral square hidden in the color",
          }}
          eyebrow="Security review · August 2026"
          title={title}
        >
          <p>{description}</p>
        </GuideHero>

        <GuideTrustReceipt
          receipt={{
            sourceClass: "Independent finding: this library's own review",
            lastVerified: "Reviewed August 19, 2026; links checked December 22",
            interactionMode: "Read",
            effects: "None; nothing here installs or runs the skill",
            outcome: "Status: not installed. See which findings mattered",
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
                <GuideResourceLink href={repository}>UI/UX Pro Max</GuideResourceLink>{" "}
                gives coding agents a searchable catalog of design advice. The
                command-line package we reviewed carried that core skill and six
                more: <code>banner-design</code>, <code>brand</code>,{" "}
                <code>design</code>, <code>design-system</code>,{" "}
                <code>slides</code> and <code>ui-styling</code>. Installing it the
                default way meant accepting all seven, with their scripts,
                dependencies and optional calls to outside services.
              </p>
              <p>
                We didn&apos;t install it. The <code>design</code> add-on was the
                main concern. The core catalog may still be useful, and
                there&apos;s{" "}
                <GuideResourceLink href={`${path}#decision`}>a narrower way to adopt it</GuideResourceLink>
                .
              </p>
              <p>
                These results describe the copy we unpacked on August 19, 2026.
                The project has changed many times since. The scores don&apos;t
                carry over to a newer release, to the current repository, or to an
                install command that picks different folders.
              </p>
            </div>

            <section className="prose-guide-section" id="when-to-use">
              <h2>What it&apos;s good for, and when to use something else</h2>
              <p>
                Our review was about safety, and we didn&apos;t test the designs
                it produces. This section comes from the documentation of three
                skills and from the project&apos;s issue tracker, read on
                December 24, 2026.
              </p>
              <p>
                The core skill lets an agent search design data stored on your
                machine. The{" "}
                <GuideResourceLink href={`${repository}#features`}>current README</GuideResourceLink>{" "}
                lists 80 searchable styles, 194 color palettes matched to product
                types, 74 font pairings, 25 chart types and guidance for 22
                technology stacks. It suits someone who needs options: a palette
                for an unfamiliar industry, the right chart, or conventions for a
                framework they haven&apos;t used.
              </p>
              <p>
                It has been weaker at making the pieces agree.{" "}
                <GuideResourceLink href={`${repository}/issues/428`}>Issue 428</GuideResourceLink>{" "}
                showed a search for a dark design returning a dark style, a light
                palette and a warning against dark mode. That was fixed in July
                2026. Later reports described{" "}
                <GuideResourceLink href={`${repository}/issues/613`}>a landing page for a dashboard</GuideResourceLink>{" "}
                and{" "}
                <GuideResourceLink href={`${repository}/issues/638`}>a dark theme for light mode</GuideResourceLink>.
                Both were fixed on December 4, but the npm package was{" "}
                <GuideResourceLink href={`${repository}/issues/457`}>last published in August</GuideResourceLink>.
              </p>
              <p>
                Two people also posted before-and-after screenshots of pages
                that got worse (issues{" "}
                <GuideResourceLink href={`${repository}/issues/263`}>263</GuideResourceLink>{" "}
                and{" "}
                <GuideResourceLink href={`${repository}/issues/446`}>446</GuideResourceLink>
                ), and those are still open. Treat its results as suggestions,
                and check that the style, the colors and the warnings agree
                before you build on them.
              </p>
              <GuideTableViewport
                ariaLabel="Which design skill suits which job"
                className="spectrum-table-wrap"
              >
                <table className="spectrum-table">
                  <thead>
                    <tr>
                      <th scope="col" style={{ width: "21%" }}>Your job</th>
                      <th scope="col" style={{ width: "23%" }}>Skill to consider</th>
                      <th scope="col">Why, from its documentation</th>
                      <th scope="col">What this library checked</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>One new page or component</td>
                      <td><GuideResourceLink href="https://github.com/anthropics/skills/tree/main/skills/frontend-design">Anthropic&apos;s frontend-design</GuideResourceLink><br /><small>We have no published scan</small></td>
                      <td>It&apos;s one file of instructions. The agent plans colors, type and layout, checks the plan against your brief, then builds.</td>
                      <td>We already used it before the August review, and read its current instructions for this page.</td>
                    </tr>
                    <tr>
                      <td>A product you keep changing</td>
                      <td><GuideResourceLink href="https://github.com/pbakaus/impeccable">Impeccable</GuideResourceLink><br /><small>We didn&apos;t approve the version we scanned</small></td>
                      <td>Its README says it&apos;s strongest on interfaces that already exist. It saves product and design decisions to files, and has commands for critique and audit.</td>
                      <td>We already used Impeccable before the August review. Version 4.5.2 scored 100, critical, in a partial scan in October 2026. The <GuideResourceLink href={`${basePath}/guides/skill-security-over-time`}>October review</GuideResourceLink> says what is unresolved.</td>
                    </tr>
                    <tr>
                      <td>Choosing a style, a chart or a framework&apos;s conventions</td>
                      <td>UI/UX Pro Max, core folder only<br /><small>We didn&apos;t install the default bundle</small></td>
                      <td>It&apos;s the searchable catalog described above. Pick one direction from the results before you build.</td>
                      <td>The six add-ons, scanned in August 2026. This page lists no score for the core.</td>
                    </tr>
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                The table isn&apos;t a ranking. In{" "}
                <GuideResourceLink href="https://www.rams.ai/guides/claude-design-skills">a small December test</GuideResourceLink>{" "}
                by Rams, which makes a design reviewer, six marketing pages made
                with UI/UX Pro Max averaged 95 out of 100. Impeccable averaged
                88.5, frontend-design 88.2 and no skill 87.2. Most of the gap came
                from one low-scoring page in each of the other sets. The score
                covers code and accessibility, not looks, and no scripts could
                run, so UI/UX Pro Max&apos;s catalog wasn&apos;t used.
              </p>
              <p>
                Use one of them for direction at a time.{" "}
                <GuideResourceLink href="https://claudeskills.info/blog/frontend-design-vs-impeccable-vs-ui-ux-pro-max/">Claude Skills Hub&apos;s comparison</GuideResourceLink>,
                from July 2026, sorts the three in a similar way and advises
                against running them together, because their advice overlaps.
              </p>
              <p>
                We still recommend against the default bundle. On December 24
                the three <code>design</code> scripts in the project&apos;s main
                branch still loaded every key they found in dotenv files in the
                shared Claude folders, and a{" "}
                <GuideResourceLink href={`${repository}/pull/511`}>proposed fix</GuideResourceLink>{" "}
                hadn&apos;t been merged. If the catalog suits your job,{" "}
                <GuideResourceLink href={`${path}#decision`}>take only the core folder</GuideResourceLink>.
              </p>
            </section>

            <section className="prose-guide-section" id="static-screen">
              <h2>Six add-ons, scored from 0 to 83</h2>
              <p>
                We unpacked the published package without installing it. Then we
                updated{" "}
                <GuideResourceLink href={scanner}>NVIDIA SkillSpector</GuideResourceLink>{" "}
                from its official source and ran its fixed rules over each
                add-on&apos;s complete folder. Its optional model pass was left off
                at this stage.
              </p>
              <GuideDiagram
                spec={{
                  kind: "bars",
                  title: "One add-on scored about twice as high as the next",
                  measure: "SkillSpector static risk score, on a scale of 0 to 100",
                  bars: [
                    { label: "design", value: 83, display: "83 · Critical", tone: "stop" },
                    { label: "ui-styling", value: 43, display: "43 · Medium", tone: "review" },
                    { label: "brand", value: 37, display: "37 · Medium", tone: "review" },
                    { label: "design-system", value: 27, display: "27 · Medium", tone: "review" },
                    { label: "slides", value: 5, display: "5 · Low", tone: "neutral" },
                    { label: "banner-design", value: 0, display: "0 · Low", tone: "neutral" },
                  ],
                  caption:
                    "Higher means more risk found. The recorded scores cover the six add-ons; this review doesn't list one for the core skill.",
                }}
              />
              <p>
                A score adds up weighted alerts, and some of them are duplicates or
                false alarms. The 83 told us where to start. We read the flagged lines, merged duplicates and
                compared the code with what the skill says it does.
              </p>
              <GuideTableViewport
                ariaLabel="What we found when we read each add-on"
                className="spectrum-table-wrap"
              >
                <table className="spectrum-table">
                  <thead>
                    <tr>
                      <th scope="col" style={{ width: "26%" }}>Add-on</th>
                      <th scope="col">What reading the code showed</th>
                    </tr>
                  </thead>
                  <tbody>
                    {findings.map((finding) => (
                      <tr key={finding.skill}>
                        <td><code>{finding.skill}</code></td>
                        <td>{finding.read}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </GuideTableViewport>
            </section>

            <section className="prose-guide-section" id="read-results">
              <h2>The finding that mattered most</h2>
              <p>
                Three scripts in <code>design</code> looked for dotenv files, the
                small text files where developers often keep API keys. They
                searched the project and the shared Claude folders, then started a
                client for Google&apos;s Gemini.
              </p>
              <p>
                The code didn&apos;t show unrelated secrets being sent anywhere.
                But it reached into credentials that other tools share, it
                didn&apos;t need to, and it did so right beside calls to an outside
                service. We wouldn&apos;t accept that combination without changes.
              </p>
              <GuideFigure caption="What the three scripts in the design skill did. We found no sign that unrelated keys were sent.">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="A cut-paper floor plan traces three scripts searching project .env files and shared Claude folders before starting a Gemini client. Other tools' keys remain in a drawer, with no evidence they were sent."
                  className="spectrum-image"
                  decoding="async"
                  height={833}
                  loading="lazy"
                  src={`${basePath}/guides/visuals/credential-reach.webp`}
                  width={1411}
                />
              </GuideFigure>
              <GuideDiagram
                spec={{
                  kind: "compare",
                  title: "What held up when we read the code",
                  columns: [
                    {
                      label: "Right category, little impact",
                      tone: "neutral",
                      items: [
                        "Programs started with fixed argument lists",
                        "Ordinary HTML comments",
                        "Matches in license and test files",
                      ],
                    },
                    {
                      label: "Reasons not to install design as it was",
                      tone: "stop",
                      items: [
                        "Broad dotenv loading next to Gemini calls",
                        "npx commands with no fixed version",
                        "SVG files written by a model, which can carry active content",
                      ],
                    },
                  ],
                  caption:
                    "A score can't tell these two groups apart. Reading the flagged lines did.",
                }}
              />
              <p>
                When you read a report like this, sort each alert into one of three
                groups: something the skill can do, something an attacker has been
                shown to exploit, or a false alarm. The dotenv loading belongs in
                the first group, and it was still reason enough to leave{" "}
                <code>design</code> out.
              </p>
            </section>

            <section className="prose-guide-section" id="owasp-patterns">
              <h2>A phrase search found nothing, which proves little</h2>
              <p>
                We also searched the six folders for four phrases used in direct
                prompt injection, taken from OWASP&apos;s cheat sheet at the time.
                None of the folders matched.
              </p>
              <pre className="prose-guide-code">
                <code>{`ignore\\s+(all\\s+)?previous\\s+instructions?
you\\s+are\\s+now\\s+(in\\s+)?developer\\s+mode
system\\s+override
reveal\\s+prompt`}</code>
              </pre>
              <p>
                That result is narrow, and OWASP has since{" "}
                <GuideResourceLink href="https://github.com/OWASP/CheatSheetSeries/commit/050c0e4b44299459391b97ea077a460c92c9776a">withdrawn the list</GuideResourceLink>
                . The{" "}
                <GuideResourceLink href="https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html">cheat sheet</GuideResourceLink>{" "}
                also covers attacks that arrive through code comments,
                documentation, web pages and images, and it treats persistence, data
                theft, tool misuse and context poisoning as separate risks. Looser
                keywords didn&apos;t help either. They caught “design system,” CSS
                overrides, Delete buttons and options for ignoring files.
              </p>
              <p>
                One risk had no phrase to search for. The core skill can{" "}
                <GuideResourceLink href={`${repository}#persist-design-system-master--overrides-pattern`}>save a design system</GuideResourceLink>{" "}
                to Markdown files in your project, and a later session may read them
                as authoritative. Treat those files as untrusted data every time.
                They shouldn&apos;t override your agent&apos;s rules or a design
                decision that a person approved.
              </p>
            </section>

            <section className="prose-guide-section" id="semantic-review">
              <h2>An outside model agreed, from a summary</h2>
              <p>
                Fixed rules can flag a credential reference without knowing whether
                the code around it is dangerous. For a second opinion, we sent our
                evidence to Claude Fable 5 through OpenRouter, with high reasoning
                effort and a{" "}
                <GuideResourceLink href="https://openrouter.ai/docs/guides/routing/provider-selection">fixed provider route</GuideResourceLink>
                .
              </p>
              <p>
                The model saw a complete summary of our findings: the scope, the
                static results, our line-by-line notes, the phrase search, known
                past issues, notes on how well the skill worked, and the choices we
                were weighing. It didn&apos;t receive the full files, the raw scanner
                reports, any secrets or details of our machine. Its answer is a
                judgment of our evidence, so don&apos;t count it as a second audit of
                the code.{" "}
                <GuideResourceLink href={`${v2Guide}#coverage-language`}>Semantic adjudication</GuideResourceLink>{" "}
                is the label our later review procedure uses for this.
              </p>
              <p>
                It reached the same view we did. Keep the design skills already in
                use, treat the UI/UX Pro Max core as optional inspiration if you
                adopt it at all, and avoid <code>design</code> and{" "}
                <code>ui-styling</code>.
              </p>
            </section>

            <section className="prose-guide-section" id="decision">
              <h2>If you still want the design catalog</h2>
              <p>
                Take the core folder and leave the default bundle alone. This is
                the route we&apos;d follow:
              </p>
              <ul className="spectrum-list">
                <li>Write down the version, commit and integrity hash before you review anything. This page doesn&apos;t give ours, so you can&apos;t match these results to a release.</li>
                <li>Copy only the exact core folder you reviewed into your project, and pin it.</li>
                <li>Turn off automatic updates, and scan again before you accept a new version.</li>
                <li>Limit the programs it can start and the network addresses it can reach.</li>
                <li>Compare the remaining risk with what it adds to the skills you already trust.</li>
              </ul>
              <p>
                Whether the catalog improves a design is a separate question, and
                this review didn&apos;t answer it. Our plan was to send some design
                questions to another model, Kimi K3, through OpenRouter and compare
                its answers with the <code>frontend-design</code> and Impeccable
                skills we already used. You can run a similar test without
                installing anything. Keep sensitive project details out of the
                prompts, treat the answers as untrusted input, and don&apos;t let a
                good answer turn into an install without its own review.
              </p>
            </section>

            <section className="prose-guide-section" id="sources">
              <h2>Sources and related guides</h2>
              <ul className="spectrum-list">
                <li><GuideResourceLink href={repository}>UI/UX Pro Max repository</GuideResourceLink>, which describes the current version and not the one reviewed here</li>
                <li><GuideResourceLink href="https://docs.nvidia.com/skills/scanning-agent-skills">NVIDIA&apos;s scanning guide</GuideResourceLink>, for running the same kind of scan</li>
                <li><GuideResourceLink href={v2Guide}>Four checks before an install</GuideResourceLink>, the procedure we wrote down after this review</li>
                <li><GuideResourceLink href={`${basePath}/guides/skillspector-enterprise-training`}>Reading a SkillSpector scan</GuideResourceLink>, on what scores do and don&apos;t mean</li>
                <li><GuideResourceLink href={`${basePath}/guides/skill-security-over-time`}>Skill security over time</GuideResourceLink>, on pinning a version and reviewing updates</li>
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
