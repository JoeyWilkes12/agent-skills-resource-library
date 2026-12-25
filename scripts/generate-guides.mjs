import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const markdownGuides = [
  {
    source: "public/data/security-reviews/langfuse-cli/2026-10-16/cli-security-review.md",
    target: "app/guides/generated/langfuse-cli-beta-detailed-review.ts",
  },
  {
    source: "content/guides/langfuse-cli-beta-security-review.md",
    target: "app/guides/generated/langfuse-cli-beta-security-review.ts",
  },
  {
    source: "public/data/resource-ratings.md",
    target: "app/guides/generated/resource-ratings.ts",
  },
  {
    source: "content/guides/skill-security-over-time.md",
    target: "app/guides/generated/skill-security-over-time.ts",
  },
  {
    source: "content/guides/ai-evals-short-guide.md",
    target: "app/guides/generated/ai-evals-short-guide.ts",
  },
  {
    source: "content/research/skills-plugins-impact-synthesis.md",
    target: "app/guides/generated/skills-plugins-impact-synthesis.ts",
  },
  {
    source: "content/research/skills-plugins-impact/personalized-skills-paper.md",
    target: "app/guides/generated/personalized-skills-paper.ts",
  },
  {
    source: "content/research/skills-plugins-impact/adjacent-literature.md",
    target: "app/guides/generated/adjacent-literature.ts",
  },
  {
    source: "content/research/skills-plugins-impact/ecosystem-evidence.md",
    target: "app/guides/generated/ecosystem-evidence.ts",
  },
  {
    source: "content/guides/enterprise-agent-skills-presenter-readiness.md",
    target: "app/guides/generated/enterprise-agent-skills-presenter-readiness.ts",
  },
  {
    source: "content/drafts/spectrum-of-skill-sophistication.md",
    target: "app/guides/generated/spectrum-of-skill-sophistication.ts",
  },
  {
    source: "content/drafts/skills-in-the-agentic-performance-system.md",
    target: "app/guides/generated/skills-in-the-agentic-performance-system.ts",
  },
  {
    source: "content/drafts/controlled-variation-agent-nondeterminism.md",
    target: "app/guides/generated/controlled-variation-agent-nondeterminism.ts",
  },
  {
    source: "content/research/agentic-performance-source-library.md",
    target: "app/guides/generated/agentic-performance-source-library.ts",
  },
  {
    source: "content/guides/headroom-context-compression-evidence.md",
    target: "app/guides/generated/headroom-context-compression-evidence.ts",
  },
  {
    source: "content/guides/ming-design-layer-and-editable-design.md",
    target: "app/guides/generated/ming-design-layer-and-editable-design.ts",
  },
  {
    source: "content/guides/jetbrains-caveman-token-benchmark.md",
    target: "app/guides/generated/jetbrains-caveman-token-benchmark.ts",
  },
  {
    source: "content/guides/jetbrains-rtk-token-benchmark.md",
    target: "app/guides/generated/jetbrains-rtk-token-benchmark.ts",
  },
  {
    source: "content/guides/jetbrains-ponytail-code-benchmark.md",
    target: "app/guides/generated/jetbrains-ponytail-code-benchmark.ts",
  },
];

for (const guide of markdownGuides) {
  const sourceFile = resolve(process.cwd(), guide.source);
  const targetFile = resolve(process.cwd(), guide.target);
  const source = await readFile(sourceFile, "utf8");
  const generatedModule = `// Generated from ${guide.source}.\n// Edit the Markdown source, not this file.\n\nconst guideSource = ${JSON.stringify(source)};\n\nexport default guideSource;\n`;

  await mkdir(dirname(targetFile), { recursive: true });
  await writeFile(targetFile, generatedModule);
}

console.log("Generated Markdown guide content.");

const checklistSourceFile = resolve(
  process.cwd(),
  "content/guides/so-you-found-a-skill-checklist.json",
);
const checklistTargetFile = resolve(
  process.cwd(),
  "public/guides/so-you-found-a-skill_checklist.md",
);
const checklist = JSON.parse(await readFile(checklistSourceFile, "utf8"));

const indentedCode = (lines, indent = "") =>
  ["```sh", ...lines, "```"].map((line) => `${indent}${line}`);

/** Writes one check, with the command or file that answers it when there is one. */
const checkLines = (item) =>
  typeof item === "string"
    ? [`- [ ] ${item}`]
    : [
        `- [ ] ${item.check}`,
        "",
        `  ${item.how}`,
        "",
        ...(item.command ? [...indentedCode(item.command, "  "), ""] : []),
      ];

const { copyStep, selfRunning } = checklist;

const checklistLines = [
  `# ${checklist.title}`,
  "",
  checklist.summary,
  "",
  `Last reviewed: ${checklist.lastReviewed}`,
  "",
  "## Safety rule",
  "",
  ...checklist.safetyItems.map((item) => `- [ ] ${item}`),
  "",
  `## ${selfRunning.title}`,
  "",
  selfRunning.intro,
  "",
  `| ${selfRunning.columns.join(" | ")} |`,
  `| ${selfRunning.columns.map(() => "---").join(" | ")} |`,
  ...selfRunning.features.map((feature) => `| ${feature.name} | ${feature.does} | ${feature.limit} |`),
  "",
  selfRunning.note,
  "",
  `## ${copyStep.title}`,
  "",
  copyStep.intro,
  "",
  ...indentedCode(copyStep.command),
  "",
  copyStep.warning,
  "",
  copyStep.limits,
];

checklist.sections.forEach((section, index) => {
  checklistLines.push(
    "",
    `## ${index + 1}. ${section.title}`,
    "",
    section.intro,
    "",
    ...section.items.flatMap(checkLines),
  );
});

checklistLines.push(
  "",
  "## Higher-risk use",
  "",
  checklist.highRiskNote,
  "",
  "## Decision outcomes",
  "",
  ...checklist.outcomes.map((outcome) => `- **${outcome.title}:** ${outcome.body}`),
  "",
  "## Evidence record",
  "",
  "```text",
  ...checklist.evidenceFields,
  "```",
  "",
  "## Primary references",
  "",
  ...checklist.references.map((reference) => `- [${reference.label}](${reference.href})`),
  "",
);

await mkdir(dirname(checklistTargetFile), { recursive: true });
await writeFile(checklistTargetFile, checklistLines.join("\n").replace(/\n{3,}/g, "\n\n"));

console.log("Generated portable pre-install checklist Markdown.");
