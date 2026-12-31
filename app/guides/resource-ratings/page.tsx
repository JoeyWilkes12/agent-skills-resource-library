import type { Metadata } from "next";
import ratingLedger from "../../../public/data/resource-ratings.json";
import guideSource from "../generated/resource-ratings";
import { parseMarkdownGuide } from "../markdown-guide";
import { MarkdownGuidePage } from "../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/resource-ratings`;

// The criteria and ledger tables come unchanged from the synchronized Markdown,
// so `npm run ratings:check` still covers every score shown on this page.
const [criteriaTable, ledgerTable] = guideSource.match(/(?:^\|.*\n)+/gm) ?? [];
if (!criteriaTable || !ledgerTable) {
  throw new Error("The rating Markdown needs its criteria table and its assessment ledger.");
}

const assessedOn = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
}).format(new Date(`${ratingLedger.assessedOn}T00:00:00Z`));
const snapshotUrl = `https://github.com/joeywilkes12/agent-skills-resource-library/blob/${ratingLedger.catalogCommit}/public/data/resources.csv`;

const scores = ratingLedger.assessments.map(({ criteria }) =>
  Object.values(criteria).reduce((sum, points) => sum + points, 0),
);
const countScores = (low: number, high: number) =>
  scores.filter((score) => score >= low && score <= high).length;
const exactCounts = [...new Set(scores)]
  .sort((left, right) => right - left)
  .map((score) => `${score.toFixed(1)} (${countScores(score, score)})`)
  .join(", ");
const topShare = Math.round((countScores(4.5, 5) / scores.length) * 100);

const distribution = {
  kind: "share",
  title: "How the ratings are spread",
  whole: `All ${scores.length} rated resources, by score`,
  parts: [
    { label: "score 4.5 to 5.0: strong documented usefulness on most criteria", value: countScores(4.5, 5), tone: "accent" },
    { label: "score 3.0 to 4.0: useful, with specific gaps in evidence or scope", value: countScores(3, 4), tone: "neutral" },
    { label: "score below 3.0: a limited lead, or little information to assess", value: countScores(0, 2.5), tone: "review" },
  ].map((part) => ({ ...part, display: String(part.value) })),
  caption: `Exact counts: ${exactCounts}. Because ${topShare}% of rows sit in the top band, compare the criteria and the notes when two resources both score well.`,
};

const guide = parseMarkdownGuide(`# How this library rates resources

*Each resource can earn up to one point on five criteria. The total is an editorial estimate of how useful it is. It doesn't approve anything for installation.*

Every row in the [resource catalog](/data/resources.csv) has a rating from 0.0 to 5.0. The rating is an editorial judgment, and the [ledger below](#per-resource-assessment-ledger) gives the points and the reason for each one.

Use ratings to decide what to read first. Before you install a skill, work through the [pre-install checklist](/guides/so-you-found-a-skill-checklist), because a rating doesn't measure security.

## What the number means

The rating estimates how useful a resource is for learning about, choosing or evaluating an agent-skills workflow. It draws only on information this library had already recorded.

\`\`\`diagram
${JSON.stringify({
  kind: "compare",
  title: "What moves a rating and what doesn't",
  columns: [
    {
      label: "Counts toward the score",
      note: "What the catalog or a guide records",
      tone: "ready",
      items: [
        "How directly it relates to agent skills",
        "Whether you can act on it",
        "Whether you can trace it to a source",
        "Whether its claims can be checked",
        "Whether it states its limits",
      ],
    },
    {
      label: "Adds no points",
      note: "What the rating can't tell you",
      tone: "review",
      items: [
        "Stars, installs, price or age",
        "Who published it, or being featured here",
        "An earlier score",
        "Whether it is secure or approved to install",
        "Whether it performs as promised",
      ],
    },
  ],
  caption: "A guide written by this library is scored on the same five criteria as an outside resource, and gets no points for being ours.",
})}
\`\`\`

A resource can score well and still carry unresolved risk, because explaining a risk clearly is useful. For example, \`image-to-editable-ppt\` earned 4.5 in the October 10, 2026 assessment, and its ledger note says its upload and export risks remain unresolved.

## Five equally weighted criteria

Each criterion is worth **0, 0.5 or 1 point**. The rating is the sum, shown to one decimal. Half-points are as fine as this kind of review can support. Missing evidence earns nothing for that criterion, but it doesn't prove that the resource is poor.

${criteriaTable}
![Five equal measuring glasses stand on a shelf, one for each criterion: relevance, actionability and source traceability are full, verification support is half full, and boundaries and limits is empty. They pour into one large gauge marked in five units, where the layers stack up to a reading of 3.5 out of 5.](/guides/visuals/rating-build.webp "An example score. Three criteria earn a full point, one earns half and one earns nothing.")

A third-party index can be a good place to find skills and still earn fewer points for traceability or verification than a procedure that links its sources.

## What this assessment checked

All ${scores.length} catalog rows were assessed on **${assessedOn}** (America/Denver) under version ${ratingLedger.rubricVersion} of the criteria. That includes hidden drafts and excluded resources. The work used the [catalog snapshot](${snapshotUrl}) at commit \`${ratingLedger.catalogCommit}\` and the guides already in the repository. Each ledger row names its basis:

- \`catalog-only\` means the score is inferred from the recorded title, URL, summary and scope.
- \`catalog-and-guide\` means a guide on this site was read too. Any scan or benchmark in that guide keeps its original date, version and limits.

The outside pages weren't audited again for this assessment. No package was installed or run, and no benchmark was repeated. The ratings make no claim about whether a resource is available, maintained or safe today. The assessment date is also separate from a row's \`verified_on\` date and from the date it was added.

## How to interpret and change a rating

Read a score as a band, then look at the criteria behind it.

\`\`\`diagram
${JSON.stringify(distribution)}
\`\`\`

The bands describe the information that was assessed. They don't certify quality. An unreviewed draft can score 1.0 for a plausible topic and an identifiable link, and it stays hidden. A rating never publishes a draft or implies that someone reviewed its contents.

These criteria replaced an older set of scores that came with no explanation. In the original October 10, 2026 snapshot, 15 rows had no rating at all.

### Changing a score

Points, reasons and evidence live in the [rating ledger file](/data/resource-ratings.json). Edit that file and let the script update the rest.

\`\`\`diagram
${JSON.stringify({
  kind: "flow",
  title: "From a new judgment to an updated score",
  steps: [
    { label: "Reassess", detail: "Score all five criteria again" },
    { label: "Record", detail: "Update points, reason, evidence and catalog fingerprint", tone: "accent" },
    { label: "Sync", detail: "Run npm run ratings:sync" },
    { label: "Check", detail: "Run npm run ratings:check" },
  ],
  caption: "The check rejects missing or duplicate assessments, invalid points, entries whose title, URL or summary changed after they were scored, and any CSV score or Markdown that differs from the ledger.",
})}
\`\`\`

If a title, URL or summary changes, reassess the row and don't copy the old rating forward. New IDs need their own assessment, including drafts. When an outside claim has changed, review the guide behind it and update its dated evidence before you treat the claim as verified. The script does the arithmetic and rewrites the files in the repository. The site shows the new score after the next deployment. An editor still makes the judgment and records it in the ledger.

## Per-resource assessment ledger

R, A, P, V and B are the five criteria above. Every row uses its catalog description. Evidence links open the exact repository version used for this assessment. The resources themselves are linked from the [catalog file](/data/resources.csv), and a row here doesn't mean its source was reviewed again.

${ledgerTable}
## Related guides

- [Pre-install skill checklist](/guides/so-you-found-a-skill-checklist), for the checks a rating leaves out
- [skills.sh security check](/guides/vercel-skills-sh-security-check), on finding and reading published audits
- [Skill security over time](/guides/skill-security-over-time), on why an old review stops applying
`);
const description = guide.deck;

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function ResourceRatingsPage() {
  return (
    <MarkdownGuidePage
      eyebrow="Guide · rating reference"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/resource-ratings.svg",
        alt: "Paper-cut illustration: five paper tabs stand in a folder, three fully raised, one half raised and one barely showing",
      }}
      trustReceipt={{
        sourceClass: "Editorial assessment of the catalog and this library's guides",
        lastVerified: `${assessedOn}, the assessment date`,
        interactionMode: "Read, or maintain the ratings",
        effects: "Reading only; the maintenance commands update local CSV and Markdown",
        outcome: "Know what a rating tells you and how to change one",
      }}
    />
  );
}
