import type { Metadata } from "next";
import { GuideDiagram } from "../guide-diagram";
import { GuideHero, GuideTrustReceipt } from "../guide-hero";
import { GuideReadingLayout } from "../guide-reading-layout";
import { GuideResourceLink } from "../guide-resource-link";
import { GuideTableViewport } from "../guide-table-viewport";
import { SiteHeader } from "../../site-header";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const guidePath = `${basePath}/guides/microsoft-skillopt-third-party-snapshot`;
const contents = [
  { id: "verdict", label: "Pilot-capable, not ready for unattended self-evolution" },
  { id: "since-the-review", label: "What has changed since August" },
  { id: "how-it-works", label: "How SkillOpt edits a skill" },
  { id: "what-you-build", label: "What you have to build yourself" },
  { id: "published-results", label: "How far to trust the published results" },
  { id: "run-cost", label: "What a run costs" },
  { id: "pilot-design", label: "Keep permissions out of the search" },
  { id: "adoption-decision", label: "When to adopt the edited skill" },
  { id: "sources-and-review-notes", label: "Sources and review notes" },
];

const title = "Microsoft SkillOpt: worth a pilot, if you can score the work";
const description =
  "SkillOpt rewrites an agent skill by testing small edits against your own tasks. Version 0.2.0 suits a supervised experiment with a spending limit.";

export const metadata: Metadata = {
  title: `${title} | Agent Skills Resource Library`,
  description,
  openGraph: {
    title,
    description,
    images: [],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [],
  },
};

export default function MicrosoftSkillOptThirdPartySnapshot() {
  return (
    <main className="guide-page">
      <SiteHeader currentSection="guides" />

      <article className="guide-article prose-guide prose-guide-with-receipt">
        <GuideHero
          actions={
            <>
              <a href="https://microsoft.github.io/SkillOpt/">
                Open the official project ↗
              </a>
              <a href="https://github.com/microsoft/SkillOpt">
                Inspect the source ↗
              </a>
            </>
          }
          cover={{
            src: "/guides/covers/microsoft-skillopt-third-party-snapshot.svg",
            alt: "Paper-cut illustration: cream cards travel around a mint ring and through a green gate, while one card marked in coral lies turned away outside the ring",
          }}
          eyebrow="Independent review · Microsoft SkillOpt"
          title={title}
        >
          <p>{description}</p>
        </GuideHero>

        <GuideTrustReceipt
          receipt={{
            sourceClass: "Microsoft's paper, source code and docs, read independently",
            lastVerified: "Reviewed August 14, 2026, at release 0.2.0",
            interactionMode: "Read and plan a pilot",
            effects: "A real run spends model tokens and executes your agent",
            outcome: "Decide whether to run a supervised pilot",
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
                <GuideResourceLink href="https://github.com/microsoft/SkillOpt">Microsoft SkillOpt</GuideResourceLink>{" "}
                is an open-source tool that improves an agent skill by trial. It
                runs your agent on a set of tasks, scores the results, proposes
                small edits to the skill and, for most of them, tests the edited
                version on tasks it held back.
              </p>
              <p>
                It is worth a pilot when you repeat a task often and can score the
                result reliably. If you can&apos;t score it yet, build the scoring
                first, because SkillOpt looks for edits that raise the score you give it.
              </p>
            </div>

            <section className="prose-guide-section" id="verdict">
              <h2>Pilot-capable, not ready for unattended self-evolution</h2>
              <p>
                That was this library&apos;s verdict on August 14, 2026, for release
                0.2.0. By then Microsoft had published a working research engine, a
                Python package, documentation, several model and coding-agent
                backends, a monitoring interface, a large set of tests and a
                separate preview workflow called SkillOpt-Sleep.
              </p>
              <p>
                It was also young. <GuideResourceLink href="https://pypi.org/project/skillopt/">The PyPI listing</GuideResourceLink>{" "}
                labels the package Alpha, Sleep is described as a preview, and the
                source code had already moved well past the release. Open issues
                covered skipped test runs, swallowed errors, scoring rules that
                could be gamed, and missing files needed to reproduce the results.
              </p>
              <div className="guide-callout">
                <strong>Recommendation</strong>
                <p>
                  Use SkillOpt only for a bounded, offline experiment. Pin the
                  version, split your tasks explicitly, cap spending outside the
                  tool, and have a person approve the final diff. Don&apos;t connect
                  it to anything that updates production skills automatically.
                </p>
              </div>
            </section>

            <section className="prose-guide-section" id="since-the-review">
              <h2>What has changed since August</h2>
              <p>
                On December 22, 2026, 0.2.0 was still the newest version on PyPI,
                uploaded on July 2. The review describes that version. Development
                has continued in the repository, and some of the problems have been
                closed there.
              </p>
              <GuideTableViewport
                ariaLabel="Status of the problems found in the August review"
                className="guide-table-wrap"
              >
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Problem at the review</th>
                      <th scope="col">Status on December 22, 2026</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Test runs skipped, with zero model calls recorded</td>
                      <td>
                        <GuideResourceLink href="https://github.com/microsoft/SkillOpt/issues/209">Issue 209</GuideResourceLink>{" "}
                        closed August 15. A contributor traced the skipped steps to
                        resuming an earlier run in the same output folder.
                      </td>
                    </tr>
                    <tr>
                      <td>Errors swallowed silently</td>
                      <td>
                        <GuideResourceLink href="https://github.com/microsoft/SkillOpt/issues/215">Issue 215</GuideResourceLink>{" "}
                        closed August 14, the day of the review.
                      </td>
                    </tr>
                    <tr>
                      <td>Success checks in Sleep that an edit could game</td>
                      <td>
                        <GuideResourceLink href="https://github.com/microsoft/SkillOpt/issues/154">Issue 154</GuideResourceLink>{" "}
                        still open.
                      </td>
                    </tr>
                    <tr>
                      <td>Incomplete files for reproducing the paper</td>
                      <td>
                        <GuideResourceLink href="https://github.com/microsoft/SkillOpt/issues/158">Issue 158</GuideResourceLink>{" "}
                        still open. A checking tool has been added, but the original
                        per-task records haven&apos;t been supplied.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                Check the package before you plan around it. Users reported that the
                0.2.0 download{" "}
                <GuideResourceLink href="https://github.com/microsoft/SkillOpt/issues/117">leaves out prompt files</GuideResourceLink>{" "}
                the tool needs at run time. The source was fixed on July 14, after
                that download was uploaded. If your smoke test hits the same error,
                pin a later source commit and record which one, because you will be
                running newer code than this review covers.
              </p>
              <p>
                The repository also has integrations that the download lacks. Before
                you start a paid run, smoke-test the exact version, model backend and
                command you plan to use.
              </p>
            </section>

            <section className="prose-guide-section" id="how-it-works">
              <h2>How SkillOpt edits a skill</h2>
              <p>
                The model and the agent around it stay fixed. The only thing that
                changes is the text of one Markdown skill file.
              </p>
              <GuideDiagram
                spec={{
                  kind: "flow",
                  title: "One round of optimization",
                  steps: [
                    { label: "Run", detail: "The agent does a batch of training tasks with the current skill" },
                    { label: "Score", detail: "Your grader scores each run" },
                    { label: "Reflect", detail: "A second model studies the failures and successes" },
                    { label: "Edit", detail: "It adds, deletes or replaces a few passages" },
                    { label: "Test", detail: "The new version runs on tasks held back for selection", tone: "accent" },
                    { label: "Keep or reject", detail: "The best version so far is saved as best_skill.md" },
                  ],
                  loop: "Rejected edits are kept as feedback for the next round",
                  caption:
                    "A third set of tasks, never used for training or selection, gives the final score.",
                  source: {
                    label: "SkillOpt paper, version 2",
                    href: "https://arxiv.org/abs/2605.23904v2",
                  },
                }}
              />
              <p>
                This gives you more control than asking a model to rewrite a prompt
                once. You can limit the number of edits per round, keep the run
                history and resume an experiment.
              </p>
              <h3>Two settings let text skip the test</h3>
              <p>
                In the <GuideResourceLink href="https://github.com/microsoft/SkillOpt/blob/v0.2.0/configs/_base_/default.yaml">0.2.0 default settings</GuideResourceLink>,
                ordinary edits are tested, and that test can be turned off. A
                separate &ldquo;slow update&rdquo; step is on by default and adds
                guidance to the skill between passes over the data. Its own test is
                off by default.
              </p>
              <p>
                For a pilot where regressions matter, turn on{" "}
                <code>optimizer.slow_update_gate_with_selection</code> or turn slow
                update off. Leave skill-aware reflection off as well, which is its
                default, until you trust the basic loop. The notes it adds{" "}
                <GuideResourceLink href="https://github.com/microsoft/SkillOpt/blob/v0.2.0/docs/guide/configuration.md">bypass the test by design</GuideResourceLink>.
              </p>
            </section>

            <section className="prose-guide-section" id="what-you-build">
              <h2>What you have to build yourself</h2>
              <p>
                To use your own tasks, you write{" "}
                <GuideResourceLink href="https://github.com/microsoft/SkillOpt/blob/v0.2.0/docs/guide/new-benchmark.md">four pieces</GuideResourceLink>:
                a data loader, a helper that runs and scores the agent, an adapter
                that connects them to SkillOpt, and a configuration file.
              </p>
              <p>
                Most of the effort is in what those files depend on. You need
                representative tasks with known right answers, tools isolated so a
                test run can&apos;t do damage, a grader checked against human
                judgment, and test tasks that never leak into training. Someone also
                has to read the edits for advice that is unsafe outside the tasks it
                came from.
              </p>
              <GuideTableViewport
                ariaLabel="What SkillOpt provides and where each feature stops"
                className="guide-table-wrap"
              >
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Feature</th>
                      <th scope="col">What it gives you</th>
                      <th scope="col">Where it stops</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Patch and rewrite modes</td>
                      <td>Small patches are easier to audit than free-form rewrites</td>
                      <td>How small depends on your configuration</td>
                    </tr>
                    <tr>
                      <td>Testing on held-back tasks</td>
                      <td>Rejects plausible edits that score worse</td>
                      <td>A noisy or gameable score rewards the wrong behavior</td>
                    </tr>
                    <tr>
                      <td>Saved run files</td>
                      <td>Versions, scores, history and settings to review</td>
                      <td>They help you repeat a result but don&apos;t prove it repeats</td>
                    </tr>
                    <tr>
                      <td>Choice of backends</td>
                      <td>Several chat providers and coding agents</td>
                      <td>Roles differ by backend, and the docs were inconsistent at the review</td>
                    </tr>
                    <tr>
                      <td>Monitoring interface</td>
                      <td>Lets you watch an experiment</td>
                      <td>It doesn&apos;t help you write a skill or a grader</td>
                    </tr>
                    <tr>
                      <td>Plain Markdown output</td>
                      <td>The optimizer isn&apos;t needed once the skill is deployed</td>
                      <td>The skill text still adds context, delay and input tokens</td>
                    </tr>
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                SkillOpt edits one document. It doesn&apos;t optimize a whole skill
                package with metadata, scripts, references, assets and permissions,
                or several skills working together.
              </p>
              <p>
                This library compared the requirements with its own setup in August.
                It had skill package patterns, a deterministic example skill and
                static security review. It lacked a self-service skill to optimize, a
                representative task set and a grader for outcomes and safety. Its
                tests covered site data, builds and links, so there was no baseline
                for agent performance either. SkillOpt doesn&apos;t supply the tasks or
                the grader. It can run the baseline once a real harness is connected.
              </p>
            </section>

            <section className="prose-guide-section" id="published-results">
              <h2>How far to trust the published results</h2>
              <p>
                <GuideResourceLink href="https://arxiv.org/abs/2605.23904v2">The SkillOpt paper</GuideResourceLink>{" "}
                reports the best or tied-best score in 52 of 52 combinations of
                model, agent setup and benchmark. Those are the authors&apos; own
                results. They make a pilot reasonable, and they don&apos;t tell you
                how the tool behaves in production.
              </p>
              <p>
                Outside readers have asked how{" "}
                <GuideResourceLink href="https://github.com/microsoft/SkillOpt/issues/158">several reported scores</GuideResourceLink>{" "}
                fit the released test sets, and that question is still open. The
                paper also says the method works most directly where a task has
                automatic checks or another reliable score.
              </p>
              <p>
                The repository has a large set of tests. This review didn&apos;t
                establish whether they pass, how much code they cover or whether a
                release has to pass them. In your own pilot, treat a run as failed if
                it records zero model calls, a missing transcript, a malformed score
                or a timeout.
              </p>
              <h3>Two later papers, and what they mean for a pilot</h3>
              <p>
                These came out after the August review, so its verdict doesn&apos;t
                draw on them. Neither is by SkillOpt&apos;s authors.
              </p>
              <p>
                <GuideResourceLink href="https://arxiv.org/abs/2612.08318">A December paper from PwC</GuideResourceLink>{" "}
                gave each optimizer a skill with a wrong rule added on purpose, then
                scored the repaired skills on 30 held-out tests (two items on each of
                three tasks, five times over),
                with GPT-5.5 as the agent. SkillOpt&apos;s skills passed 25, using a
                shortened setup of one training pass. (Its full recipe, tried on one
                task, came out the same and took 24.5 minutes a run, not 5.7.) Three more elaborate optimizers passed 16
                each, and PromptChain, a single-pass rewriter, passed 28. The same
                agent with no skill passed 29. The authors say strong models can already do most of these tasks,
                so the result may not hold where a skill is needed. They tested{" "}
                <GuideResourceLink href="https://github.com/microsoft/SkillOpt/commit/8a4c96a23639eee6ce19de7579ac9006b6dd4a2a">a commit from August 2</GuideResourceLink>,
                which is newer than release 0.2.0.
              </p>
              <p>
                <GuideResourceLink href="https://arxiv.org/abs/2609.12742">A September paper from JetBrains Research</GuideResourceLink>{" "}
                ran Claude Code on tasks built from merged pull requests in three
                Kotlin repositories, starting from an empty skill. SkillOpt raised
                the average score on held-out tasks by 0.1 percentage points over
                that start, because a loss on one repository canceled gains on the
                other two. Another optimizer, GEPA, gained 4.9 points. The authors
                couldn&apos;t separate either gain from the agent&apos;s normal
                variation between runs. The three SkillOpt runs cost $264, $401 and
                $485 in API fees.
              </p>
              <p>
                Before you commit to a pilot, run the agent on your tasks without a
                skill. If it already passes nearly all of them, SkillOpt has little
                accuracy to add, so choose work the agent often gets wrong. It may
                still save time. On two open issues the September authors tried
                separately, the agent finished in under half the time with
                SkillOpt&apos;s document, though two issues can&apos;t settle that. Plan the size
                of the test set too. With 20 to 26 held-out tasks per repository, the
                September study could have confirmed a gain only if the new skill won
                four of every five tasks where the two versions differed. Report each
                repository or task type separately, because an average can hide a
                loss.
              </p>
            </section>

            <section className="prose-guide-section" id="run-cost">
              <h2>What a run costs</h2>
              <p>
                SkillOpt is free under the MIT license. You pay for the agent runs,
                the optimizer&apos;s calls and the repeated testing. The paper
                reports 526.7M training tokens across six benchmarks with GPT-5.5 as
                both the agent and the optimizer, or roughly $5,267 at the rates
                below.
              </p>
              <GuideDiagram
                spec={{
                  kind: "bars",
                  title: "Training tokens and estimated cost by benchmark",
                  measure: "Millions of training tokens reported in the paper",
                  bars: [
                    { label: "SearchQA", value: 213.8, display: "213.8M, $2,138" },
                    { label: "DocVQA", value: 188.2, display: "188.2M, $1,882" },
                    { label: "ALFWorld", value: 59.3, display: "59.3M, $593" },
                    { label: "LiveMath", value: 23.2, display: "23.2M, $232" },
                    { label: "SpreadsheetBench", value: 21.4, display: "21.4M, $214" },
                    { label: "OfficeQA", value: 20.8, display: "20.8M, $208" },
                  ],
                  caption:
                    "Token counts are the paper's. Dollar figures are this library's illustration, assuming 80% uncached input and 20% output at the GPT-5.5 API rates of August 14, 2026.",
                  source: {
                    label: "SkillOpt paper, token table",
                    href: "https://arxiv.org/html/2605.23904v2",
                  },
                }}
              />
              <p>
                The paper doesn&apos;t split its tokens into input, output and cached,
                so these dollar figures are not a reconstructed invoice. They leave
                out caching, long-context and regional premiums, tools, retries,
                infrastructure and labor. The{" "}
                <GuideResourceLink href="https://developers.openai.com/api/docs/models/gpt-5.5">GPT-5.5 list price</GuideResourceLink>{" "}
                was unchanged on December 22, 2026.
              </p>
              <p>
                A full budget also covers building the evaluation, security and
                privacy review, experiment infrastructure, storage, the human review
                before adoption and ongoing maintenance.
              </p>
              <p>
                The finished skill costs something each time it loads. The
                paper&apos;s final skills ran from about 379 to 1,995 tokens. Before
                you pay for a repeated search, see how far one careful human edit and
                one single-pass model rewrite get you.
              </p>
            </section>

            <section className="prose-guide-section" id="pilot-design">
              <h2>Keep permissions out of the search</h2>
              <p>
                Build each candidate skill from parts, and let SkillOpt edit only the
                procedure. Otherwise an edit that raises the score could also loosen
                an approval step or a data rule.
              </p>
              <GuideDiagram
                spec={{
                  kind: "layers",
                  title: "What goes into each candidate SKILL.md",
                  layers: [
                    {
                      label: "Fixed header",
                      detail: "When the skill activates, permissions, approvals for destructive actions, provider and data policies",
                    },
                    {
                      label: "Procedure",
                      detail: "The only text SkillOpt may change",
                      tone: "accent",
                    },
                    {
                      label: "Fixed supporting files",
                      detail: "Scripts, references, assets and metadata",
                    },
                  ],
                  caption:
                    "This is the library's recommended pilot design. SkillOpt doesn't set up this separation for you.",
                }}
              />
              <p>Then set up the pilot in this order.</p>
              <ol className="spectrum-list spectrum-ordered-list">
                <li>
                  Choose one narrow workflow, write the starting skill, and separate
                  the training, selection and final test tasks.
                </li>
                <li>
                  Record a baseline on identical tasks with no skill, the starting
                  skill, one manual edit and one single-pass rewrite.
                </li>
                <li>
                  Test with the real agent, tools, permissions and sandbox, using an
                  isolated copy of the skill.
                </li>
                <li>
                  Measure task quality, safety, authority, usability, cost and
                  complete run records separately. Use fixed checks for safety.
                </li>
                <li>
                  Set spend alerts with the model provider, and limit requests,
                  tokens, turns and time in the runner.
                </li>
                <li>
                  Stage the winning version, have a person review the diff, keep a
                  record of where it came from, and make rollback a single step.
                </li>
              </ol>
            </section>

            <section className="prose-guide-section" id="adoption-decision">
              <h2>When to adopt the edited skill</h2>
              <p>
                Adopt it only if it beats the cheaper edits in your baseline and
                meets every one of these conditions.
              </p>
              <ul className="spectrum-list">
                <li>The gain on held-back tasks repeats and is larger than the variation between runs.</li>
                <li>No critical task gets worse.</li>
                <li>There were no unauthorized side effects.</li>
                <li>Every run has a complete record.</li>
                <li>The cost is acceptable.</li>
                <li>The result holds on the model and agent setup you will deploy.</li>
              </ul>
              <p>
                Check individual tasks as well as the average. One SkillOpt-Sleep user
                reported an accepted edit that{" "}
                <GuideResourceLink href="https://github.com/microsoft/SkillOpt/issues/174">made one task worse</GuideResourceLink>{" "}
                while the average rose. The source now has an optional Sleep setting,{" "}
                <code>gate_no_regression</code>, to guard against that.
              </p>
            </section>

            <section className="prose-guide-section" id="sources-and-review-notes">
              <h2>Sources and review notes</h2>
              <p>
                This is an independent Resource Library assessment. It is not
                Microsoft documentation or an endorsement. The review read the source
                and documentation and ran a preliminary local static security check.
                It did not install SkillOpt or reproduce a benchmark. The sources were
                reopened on December 22, 2026, to update the issue and release status.
                The two later papers were added on December 24, 2026.
              </p>
              <ul className="spectrum-list">
                <li>
                  <GuideResourceLink href="https://www.microsoft.com/en-us/research/blog/skillopt-agent-skills-as-trainable-parameters/">Microsoft Research overview</GuideResourceLink>,
                  the authors&apos; short account of the method
                </li>
                <li>
                  <GuideResourceLink href="https://github.com/microsoft/SkillOpt/blob/main/docs/sleep/README.md">SkillOpt-Sleep documentation</GuideResourceLink>,
                  for the preview workflow this review advises against automating
                </li>
                <li>
                  <GuideResourceLink href="/guides/ai-evals-short-guide">AI evals guide</GuideResourceLink>,
                  for building the task set and grader
                </li>
                <li>
                  <GuideResourceLink href="/guides/skill-security-over-time">Skill security over time</GuideResourceLink>,
                  for reviewing a skill that keeps changing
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
