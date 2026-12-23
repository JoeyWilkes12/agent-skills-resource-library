import type { Metadata } from "next";
import { GuideDiagram } from "../guide-diagram";
import { GuideHero, GuideTrustReceipt } from "../guide-hero";
import { GuideReadingLayout } from "../guide-reading-layout";
import { GuideResourceLink } from "../guide-resource-link";
import { GuideTableViewport } from "../guide-table-viewport";
import { SiteHeader } from "../../site-header";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/writing-without-the-ai-sheen`;
const signsUrl = "https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing";
const detectorStudyUrl = "https://arxiv.org/abs/2304.02819";

const title = "Writing without the AI sheen";
const deck =
  "How to get an AI edit that still sounds like you, and what to check in four community skills that offer to do the editing.";

const contents = [
  { id: "editing-loop", label: "Ask for marks before you ask for edits" },
  { id: "what-to-watch", label: "Patterns worth a second look" },
  { id: "skill-reviews", label: "Four skills, reviewed before installation" },
  { id: "registry-check", label: "Registry audits: one warning in September, two in December" },
  { id: "safe-trial", label: "If you still want to try one" },
  { id: "sources", label: "Sources and related guides" },
];

const patterns = [
  [
    "An ordinary fact called pivotal, generic praise, or a last line that repeats the point",
    "State the fact and stop there.",
  ],
  [
    "“Not X, but Y”, everything in threes, or sentences and paragraphs that all run to the same length",
    "Say the Y part by itself. List as many things as there are.",
  ],
  [
    "A stock hook, manufactured suspense, an invented quote, or a question added to draw comments",
    "Open with what you noticed. Delete anything nobody said.",
  ],
  [
    "Corporate filler, unexplained jargon, or adjectives where the evidence should be",
    "Give the number or the example. If there isn't one, cut the sentence.",
  ],
  [
    "Typos, slang or fragments added to look human",
    "Take them out. Keep the ones that were yours.",
  ],
];

const reviews = [
  {
    name: "Avoid AI Writing",
    href: "https://github.com/conorbronsdon/avoid-ai-writing",
    commit: "64b2de64239e09d87267234edb4589ef0b5aff5d",
    score: 99,
    severity: "Critical",
    advice: "Do not install",
    coverage: "58.3%, partial",
  },
  {
    name: "Humanizer by blader",
    href: "https://github.com/blader/humanizer",
    commit: "9862685f575c65a8247f90369951df1b3416e3d6",
    score: 47,
    severity: "Medium",
    advice: "Caution",
    coverage: "100%",
  },
  {
    name: "Humanizer by Aboudjem",
    href: "https://github.com/Aboudjem/humanizer-skill",
    commit: "a58df065367550b6ce40ff3f648335018d8e0589",
    score: 45,
    severity: "Medium",
    advice: "Caution",
    coverage: "83.3%, partial",
  },
  {
    name: "Ghostwriter",
    href: "https://github.com/angelarose210/ghostwriter",
    commit: "6245570aedebb0a10c6e801c6d4c9ee7fa29484e",
    score: 39,
    severity: "Medium",
    advice: "Caution",
    coverage: "100%",
  },
];

const registryChecks = [
  {
    name: "Avoid AI Writing",
    href: "https://skills.sh/conorbronsdon/avoid-ai-writing/avoid-ai-writing",
    auditDate: "Sep 15, 2026",
    agentTrustHub: "Pass, Safe",
    socket: "Pass",
    snyk: "Pass, Low, no issues",
    december: "Snyk: Warn, Medium",
  },
  {
    name: "Humanizer by blader",
    href: "https://skills.sh/blader/humanizer/humanizer",
    auditDate: "Sep 7, 2026",
    agentTrustHub: "Pass, Safe",
    socket: "Pass",
    snyk: "Pass, Low",
    december: "Audited again, same results",
  },
  {
    name: "Humanizer by Aboudjem",
    href: "https://skills.sh/aboudjem/humanizer-skill/humanizer",
    auditDate: "Sep 14, 2026",
    agentTrustHub: "Pass, Safe",
    socket: "Pass",
    snyk: "Pass, Low",
    december: "Audited again, same results",
  },
  {
    name: "Ghostwriter voice-apply",
    href: "https://skills.sh/angelarose210/ghostwriter/voice-apply",
    auditDate: "Jun 26, 2026",
    agentTrustHub: "Warn, Medium",
    socket: "Pass",
    snyk: "Pass, Low",
    december: "No newer audit",
  },
  {
    name: "Ghostwriter voice-analyze",
    href: "https://skills.sh/angelarose210/ghostwriter/voice-analyze",
    auditDate: "Jun 26, 2026",
    agentTrustHub: "Pass, Safe",
    socket: "Pass",
    snyk: "Pass, Low",
    december: "No newer audit",
  },
  {
    name: "Ghostwriter voice-create",
    href: "https://skills.sh/angelarose210/ghostwriter/voice-create",
    auditDate: "Jun 26, 2026",
    agentTrustHub: "Pass, Safe",
    socket: "Pass",
    snyk: "Pass, Low",
    december: "No newer audit",
  },
  {
    name: "Ghostwriter voice-blend",
    href: "https://skills.sh/angelarose210/ghostwriter/voice-blend",
    auditDate: "Jun 26, 2026",
    agentTrustHub: "Pass, Safe",
    socket: "Pass",
    snyk: "Pass, Low",
    december: "No newer audit",
  },
];

export const metadata: Metadata = {
  title: `${title} | Agent Skills Resource Library`,
  description: deck,
};

export default function WritingWithoutTheAiSheenGuide() {
  return (
    <main className="guide-page">
      <SiteHeader currentSection="guides" />

      <article className="guide-article prose-guide prose-guide-with-receipt">
        <GuideHero
          cover={{
            src: "/guides/covers/writing-without-the-ai-sheen.svg",
            alt: "Paper-cut illustration: a fountain pen nib lifts a sheet of glossy green film off a cream page, uncovering lines of uneven length where the film's lines were all the same",
          }}
          eyebrow="Decision guide · Writing skills"
          title={title}
        >
          <p>{deck}</p>
        </GuideHero>

        <GuideTrustReceipt
          receipt={{
            sourceClass: "This library's static scans, registry audits and the skills' files",
            lastVerified: "Reviewed September 15, 2026; sources reopened December 22, 2026",
            interactionMode: "Read and decide",
            effects: "Reading only; some of these skills can edit files if you install them",
            outcome: "Edit with a short brief, or know what to check in a skill",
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
                Write the rough version yourself, then ask the model to edit it.
                The ideas and most of the wording start out as yours, and you
                can turn down any change that makes the piece sound like
                everybody else&apos;s. The{" "}
                <GuideResourceLink href={`${path}#editor-prompt`}>editing brief below</GuideResourceLink>{" "}
                is enough to begin with, and it needs no installation.
              </p>
              <p>
                Several community skills offer to do this job. On September 15,
                2026 this library scanned four of them and read the lines the
                scanner had matched.{" "}
                <strong>None of them was cleared for installation</strong>, and
                we didn&apos;t install any. Two of the four tell the agent to
                treat your draft only as text to edit. Of the others, one loads
                a style file from your project automatically and one tells the
                agent to leave out disclaimers about AI.
              </p>
              <p>
                Three of the projects have released new versions since then. The
                scan results on this page describe the commits we reviewed.
              </p>
            </div>

            <section className="prose-guide-section" id="editing-loop">
              <h2>Ask for marks before you ask for edits</h2>
              <GuideDiagram
                spec={{
                  kind: "flow",
                  title: "The model marks passages and you decide",
                  steps: [
                    { label: "Write it rough", detail: "Leave in the example, the doubt and the opinion" },
                    { label: "Ask for marks", detail: "The model points at weak passages and changes nothing" },
                    { label: "Pick the edits", detail: "Accept the ones you agree with" },
                    { label: "Read it aloud", detail: "Put back anything that sounded like you", tone: "accent" },
                  ],
                  caption:
                    "Marking comes before rewriting so that you see what the model wants to change while your own wording is still there.",
                }}
              />
              <p>
                Give the model a sample of your own writing, such as old posts,
                emails or notes. It has more to work from than a label like
                &ldquo;friendly but professional&rdquo;. Take out anything
                private first.
              </p>
              <p>
                When you read it aloud, cut any sentence you wouldn&apos;t say, and
                keep an awkward phrase if it&apos;s how you talk. This matters
                most in posts under your own name, where people are reading for
                your judgment.
              </p>

              <h3 id="editor-prompt">An editing brief to paste</h3>
              <div className="guide-callout">
                <p>
                  Act as my editor. First list the passages that are vague,
                  padded or repetitive, and say what is wrong with each. Wait for
                  me to choose before you change anything.
                </p>
                <p>
                  When you edit, keep my ideas, opinions, anecdotes, doubts and
                  vocabulary. Don&apos;t add a fact, a quote, a lesson or a closing
                  question. Prefer a specific detail from the draft to a general
                  statement. Make the smallest change that fixes the problem, and
                  leave passages alone if they already sound like me.
                </p>
              </div>
              <p>
                Swap the general words for your own preferences, and put your
                writing sample underneath.
              </p>
            </section>

            <section className="prose-guide-section" id="what-to-watch">
              <h2>Patterns worth a second look</h2>
              <p>
                Wikipedia&apos;s editors maintain a long{" "}
                <GuideResourceLink href={signsUrl}>list of AI writing signs</GuideResourceLink>,
                and three of the four skills below credit it as a source. People
                write this way too, so a single example proves little. Look for
                several in the same passage.
              </p>
              <GuideTableViewport ariaLabel="Writing patterns and what to do about them" className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">What you see</th>
                      <th scope="col">What to try</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patterns.map(([pattern, fix]) => (
                      <tr key={pattern}>
                        <td>{pattern}</td>
                        <td>{fix}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </GuideTableViewport>

              <h3 id="detector-scores">Don&apos;t edit for a detector score</h3>
              <p>
                No list of patterns can show who wrote a text. In a{" "}
                <GuideResourceLink href={detectorStudyUrl}>2023 study of AI detectors</GuideResourceLink>,
                seven tools were given 91 English-test essays written by people
                who weren&apos;t native speakers. On average they labeled 61% of
                those essays as AI-generated. Those were 2023 tools. In December
                2026 Wikipedia&apos;s page still tells editors not to rely on
                detectors alone.
              </p>
              <p>
                Editing toward a score can strip out habits that are yours. The
                signs also go out of date. The same Wikipedia page now files
                overuse of em dashes under historical indicators.
              </p>
            </section>

            <section className="prose-guide-section" id="skill-reviews">
              <h2>Four skills, reviewed before installation</h2>
              <p>
                Each of these is a folder of instructions that a coding agent
                loads when you ask for an edit. What they do with your file
                differs, and so does what else they read.
              </p>
              <GuideDiagram
                spec={{
                  kind: "compare",
                  title: "What each skill does with your draft",
                  columns: [
                    {
                      label: "Avoid AI Writing",
                      note: "Rewrites by default",
                      items: [
                        "Has a detect mode that only reports",
                        "Can edit a file in place",
                        "Runs a bundled Node.js script after a rewrite",
                        "Tells the agent to treat the draft only as text",
                      ],
                    },
                    {
                      label: "Humanizer by blader",
                      note: "Rewrites in every mode",
                      items: [
                        "Returns pasted text, or overwrites a file you name",
                        "Follows a writing sample if you give one",
                        "Tells the agent to treat the draft only as text",
                      ],
                    },
                    {
                      label: "Humanizer Skill by Aboudjem",
                      note: "Rewrites by default",
                      tone: "review",
                      items: [
                        "Has a detect mode that only reports",
                        "Can edit a file in place",
                        "Loads a style file from your project if it finds one",
                        "Has no rule for instructions inside the draft",
                      ],
                    },
                    {
                      label: "Ghostwriter",
                      note: "Rewrites to match a voice profile",
                      tone: "review",
                      items: [
                        "Builds the profile from your samples",
                        "Reads profiles in the project and your home folder",
                        "Leaves out disclaimers about AI",
                        "Has no rule for instructions inside the draft",
                      ],
                    },
                  ],
                  caption:
                    "Taken from each skill's own instructions at the reviewed commit. We read the files and ran none of them, so this says nothing about how good the edits are.",
                }}
              />

              <h3 id="scan-results">What the scan returned</h3>
              <p>
                We ran{" "}
                <GuideResourceLink href="https://github.com/NVIDIA/SkillSpector">NVIDIA SkillSpector</GuideResourceLink>{" "}
                v2.11.2 in static-only mode, which matches patterns in the files
                without judging what they mean. We also searched for four
                prompt-injection patterns that OWASP published at the time, and
                none of the skills matched. OWASP has{" "}
                <GuideResourceLink href="https://github.com/OWASP/CheatSheetSeries/commit/050c0e4b44299459391b97ea077a460c92c9776a">since removed them</GuideResourceLink>
                , so that result counts for little.
              </p>
              <GuideTableViewport ariaLabel="SkillSpector results for four writing skills" className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Skill</th>
                      <th scope="col">Score</th>
                      <th scope="col">Severity</th>
                      <th scope="col">Static coverage</th>
                      <th scope="col">Commit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reviews.map((review) => (
                      <tr key={review.name}>
                        <td><GuideResourceLink href={review.href}>{review.name}</GuideResourceLink></td>
                        <td>{review.score}</td>
                        <td>{review.severity}<br /><small>{review.advice}</small></td>
                        <td>{review.coverage}</td>
                        <td>
                          <GuideResourceLink href={`${review.href}/tree/${review.commit}`}>
                            {review.commit.slice(0, 7)}
                          </GuideResourceLink>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </GuideTableViewport>
              <p>
                Scores run from 0 to 100, and a higher score means more risk
                signals. A static scan can&apos;t confirm who published a skill
                or how it behaves when it runs, and it can raise false alarms and
                miss real problems. Use it to decide what to read first.
              </p>
              <p>
                Aboudjem&apos;s row covers the installable{" "}
                <code>humanizer</code> folder only. In August a preliminary scan
                of that whole repository came back critical because of its
                documentation and bundled assets, while the folder alone scored
                20, or low. By September the commit and the scanner version had
                both changed, and the folder scored 45.
              </p>
              <p>
                Ghostwriter shows how much the scanner itself matters. We scanned
                the same commit twice. SkillSpector v2.9.6 gave it 32 in August
                and v2.11.2 gave it 39 in September.
              </p>

              <h3 id="avoid-ai-writing">Avoid AI Writing</h3>
              <p>
                Most of the 99 comes from reference files the scanner
                couldn&apos;t fully analyze and from matches that make sense in
                context: visible HTML comments that mark sections, the phrase &ldquo;output
                rules&rdquo; in the documentation, and Unicode normalization in
                the detector.
              </p>
              <p>
                Two things still need attention. The skill doesn&apos;t declare
                which tools it uses, and somebody should read its Node.js scripts
                before they run. Start in detect mode, and confirm exactly which
                file you mean before you allow an edit. The{" "}
                <GuideResourceLink href="https://github.com/conorbronsdon/avoid-ai-writing/blob/64b2de64239e09d87267234edb4589ef0b5aff5d/SKILL.md">skill&apos;s instructions</GuideResourceLink>{" "}
                say plainly that these patterns don&apos;t prove who wrote a text.
              </p>

              <h3 id="humanizer-blader">Humanizer by blader</h3>
              <p>
                The scanner flagged the missing tool declaration, unpinned{" "}
                <code>npx</code> examples in the maintainer documentation, and
                the words &ldquo;without warning&rdquo; in a before-and-after
                example. The example is no evidence of an active jailbreak. The{" "}
                <GuideResourceLink href="https://github.com/blader/humanizer/blob/9862685f575c65a8247f90369951df1b3416e3d6/SKILL.md">reviewed instructions</GuideResourceLink>{" "}
                ask the agent to preserve claims the draft supports and not to add
                facts to nonfiction. They do allow it to add a reaction or an
                opinion where that fits, so watch for ones that aren&apos;t yours.
                The project still needs a semantic review, where someone reads
                what the instructions mean as a whole, before you adopt it.
              </p>

              <h3 id="humanizer-aboudjem">Humanizer Skill by Aboudjem</h3>
              <p>
                &ldquo;Without warning&rdquo; and &ldquo;do not judge&rdquo; were
                matched as language meant to stop an agent refusing, and a
                documented copy command as snooping and persistence. In context,
                all of these are false positives.
              </p>
              <p>
                The point to settle is <code>humanizer-context.md</code>. If a
                file with that name is in the project folder, the skill&apos;s{" "}
                <GuideResourceLink href="https://github.com/Aboudjem/humanizer-skill/blob/a58df065367550b6ce40ff3f648335018d8e0589/skills/humanizer/SKILL.md">reviewed instructions</GuideResourceLink>{" "}
                load it as voice guidance. In a repository you didn&apos;t write, it
                could carry instructions to your agent. Treat the file as
                untrusted unless you chose it. The skill also declares read,
                write, edit, search and user-question tools.
              </p>

              <h3 id="ghostwriter">Ghostwriter</h3>
              <p>
                One alert is real. The{" "}
                <GuideResourceLink href="https://github.com/angelarose210/ghostwriter/blob/6245570aedebb0a10c6e801c6d4c9ee7fa29484e/.claude/skills/voice-apply/SKILL.md">voice-apply instructions</GuideResourceLink>{" "}
                tell the agent to leave out any mention of what AI can&apos;t do. Two others were
                false positives on the ordinary word &ldquo;create&rdquo;.
              </p>
              <p>
                Because profiles load from two places, more files can influence a
                rewrite than you might expect, and voice samples can be
                sensitive. Limit the skill to a profile whose owner has agreed to
                its use. Don&apos;t let a style rule remove a disclosure that
                affects someone&apos;s safety.
              </p>
            </section>

            <section className="prose-guide-section" id="registry-check">
              <h2>Registry audits: one warning in September, two in December</h2>
              <p>
                <GuideResourceLink href="https://skills.sh/audits">skills.sh</GuideResourceLink>{" "}
                publishes audits by Gen Agent Trust Hub (Gen for short), Socket
                and Snyk. We recorded the results below on September 15, 2026 and looked again
                on December 22. Ghostwriter is listed as four separate skills.
                The links open the current audit, which may differ from the
                September result.
              </p>
              <GuideTableViewport ariaLabel="skills.sh audit results for seven published skills" className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th scope="col">Published skill</th>
                      <th scope="col">Gen Agent Trust Hub</th>
                      <th scope="col">Socket</th>
                      <th scope="col">Snyk</th>
                      <th scope="col">December 22, 2026</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registryChecks.map((check) => (
                      <tr key={check.href}>
                        <td>
                          <GuideResourceLink href={check.href}>{check.name}</GuideResourceLink>
                          <br />
                          <small>Audited {check.auditDate}</small>
                        </td>
                        <td>
                          <GuideResourceLink href={`${check.href}/security/agent-trust-hub`}>
                            {check.agentTrustHub}
                          </GuideResourceLink>
                        </td>
                        <td>
                          <GuideResourceLink href={`${check.href}/security/socket`}>
                            {check.socket}
                          </GuideResourceLink>
                        </td>
                        <td>
                          <GuideResourceLink href={`${check.href}/security/snyk`}>
                            {check.snyk}
                          </GuideResourceLink>
                        </td>
                        <td>{check.december}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </GuideTableViewport>

              <h3 id="two-warnings">The two warnings</h3>
              <p>
                Gen rated <code>voice-apply</code> Warn, Medium because it
                suppresses disclaimers about AI identity and limitations, and
                because it accepts untrusted text without marking where that text
                begins and ends.
              </p>
              <p>
                The December warning is for Avoid AI Writing.{" "}
                <GuideResourceLink href="https://skills.sh/conorbronsdon/avoid-ai-writing/avoid-ai-writing/security/snyk">Snyk&apos;s audit</GuideResourceLink>{" "}
                gives it a Medium label for exposure to third-party content. The
                note beneath the label calls the risk low, since outside text
                reaches the skill only when you supply it.
              </p>

              <h3 id="inside-the-passes">What the passes left open</h3>
              <p>
                Most of the auditors&apos; notes come back to{" "}
                <GuideResourceLink href="https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html">indirect prompt injection</GuideResourceLink>:
                text inside a document that the agent follows as if you had
                written it. An editing skill reads whatever you hand it, so a
                draft from someone else is a possible route in.
              </p>
              <ul className="spectrum-list">
                <li>
                  Gen recorded that exposure for Avoid AI Writing, along with its
                  local Node.js scripts, and noted the explicit instruction to
                  treat the text as data. Socket flagged no malicious, trust,
                  obfuscation or autonomy behavior.
                </li>
                <li>
                  Gen marked both Humanizers Safe and described the same weakness
                  in each: no strict markers around untrusted prose and no
                  sanitization. Aboudjem&apos;s declared tools include Write and
                  Edit, so an embedded instruction could do more if the host
                  doesn&apos;t keep the two apart. In December Gen credited
                  blader&apos;s current version with an explicit rule to ignore
                  instructions in a draft.
                </li>
                <li>
                  Gen passed <code>voice-blend</code> and noted that it loads
                  project and user profiles and can run a local Python helper. It
                  warned that a profile could carry hidden instructions, so treat
                  one from someone else&apos;s project as untrusted. Socket passed all four Ghostwriter skills, and Snyk rated each
                  one Low with no issues.
                </li>
              </ul>
              <p>
                In September, Socket&apos;s package identifiers for Avoid AI
                Writing and blader&apos;s Humanizer matched the commits we
                scanned. The identifiers for Aboudjem&apos;s skill and the four
                Ghostwriter skills were content hashes that we couldn&apos;t tie
                to a commit, and we don&apos;t know whether those audits cover the
                same files.
              </p>
              <div className="guide-callout">
                <strong>Manual review is still required</strong>
                <p>
                  Gen&apos;s warning rules out a blanket approval of Ghostwriter,
                  and both Humanizers passed in September with that exposure
                  noted. A
                  registry audit describes the snapshot the auditor saw. It
                  doesn&apos;t confirm who published the skill, what your copy
                  contains, which dependencies arrive at install time or what
                  happens when it runs.
                </p>
              </div>
            </section>

            <section className="prose-guide-section" id="safe-trial">
              <h2>If you still want to try one</h2>
              <GuideDiagram
                spec={{
                  kind: "decision",
                  title: "Three questions before a trial",
                  questions: [
                    {
                      question: "Does the editing brief already give you a usable edit?",
                      exit: { when: "Yes", outcome: "Stay with the brief", tone: "ready" },
                    },
                    {
                      question: "Is the text private, or did it come from someone you don't know?",
                      exit: { when: "Yes", outcome: "Use a different text for the trial", tone: "review" },
                    },
                    {
                      question: "Has someone read the exact commit, including its scripts?",
                      exit: { when: "No", outcome: "Don't install it yet", tone: "stop" },
                    },
                  ],
                  otherwise: { outcome: "Try it on a copy, with network access blocked", tone: "accent" },
                  caption:
                    "Allow network access only if the skill needs it for the job. An approval covers one commit, so an update starts these questions again.",
                }}
              />
              <ul className="spectrum-list">
                <li>
                  Start in a mode that only reports, or one that returns a copy.
                </li>
                <li>
                  Keep the project folder, profile folders and writing samples
                  out of reach until you know what the skill reads and writes.
                </li>
                <li>
                  Check each name, number and claim in the result against your
                  draft. In{" "}
                  <GuideResourceLink href="https://github.com/angelarose210/ghostwriter/blob/6245570aedebb0a10c6e801c6d4c9ee7fa29484e/README.md">Ghostwriter&apos;s README</GuideResourceLink>,
                  the sample post claims $470 in one week before the skill and
                  $4,200 in one month after it. The README doesn&apos;t say where
                  the second figure came from.
                </li>
                <li>
                  If you approve the skill, pin the commit, write down which tools
                  and files it may use, and keep a copy you can go back to.
                </li>
              </ul>
            </section>

            <section className="prose-guide-section" id="sources">
              <h2>Sources and related guides</h2>
              <p>The four projects as reviewed, with full commit hashes:</p>
              <ul className="spectrum-list">
                {reviews.map((review) => (
                  <li key={review.commit}>
                    <GuideResourceLink href={`${review.href}/tree/${review.commit}`}>{review.name}</GuideResourceLink>,{" "}
                    <code>{review.commit}</code>
                  </li>
                ))}
              </ul>
              <p>Background:</p>
              <ul className="spectrum-list">
                <li>
                  <GuideResourceLink href={signsUrl}>Wikipedia: Signs of AI writing</GuideResourceLink>{" "}
                  and the <GuideResourceLink href={detectorStudyUrl}>detector bias study</GuideResourceLink>{" "}
                  by Weixin Liang and colleagues
                </li>
                <li>
                  <GuideResourceLink href="https://docs.nvidia.com/skills/scanning-agent-skills">NVIDIA&apos;s scanning guide</GuideResourceLink>{" "}
                  and the <GuideResourceLink href="https://skills.sh/docs/api">skills.sh API reference</GuideResourceLink>
                </li>
                <li>
                  <GuideResourceLink href={`${basePath}/guides/so-you-found-a-skill-checklist`}>Pre-install checklist</GuideResourceLink>,
                  for the review these skills still need
                </li>
                <li>
                  <GuideResourceLink href={`${basePath}/guides/vercel-skills-sh-security-check`}>skills.sh security check</GuideResourceLink>,
                  on reading registry audits
                </li>
                <li>
                  <GuideResourceLink href={`${basePath}/guides/when-not-to-use-a-skill`}>When not to use a skill</GuideResourceLink>,
                  if the brief turns out to be enough
                </li>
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
