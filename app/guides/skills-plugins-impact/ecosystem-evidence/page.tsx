import type { Metadata } from "next";
import guideSource from "../../generated/ecosystem-evidence";
import { parseMarkdownGuide } from "../../markdown-guide";
import { MarkdownGuidePage } from "../../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/skills-plugins-impact/ecosystem-evidence`;
const guide = parseMarkdownGuide(guideSource);
const description =
  guide.deck ?? "What the skill, MCP and plugin specifications cover, and the checks they leave to your team.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function EcosystemEvidencePage() {
  return (
    <MarkdownGuidePage
      backHref="/guides/skills-plugins-impact"
      backLabel="Back to the research synthesis"
      eyebrow="Research note · Standards, tools and security"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/skills-plugins-impact.svg",
        alt: "Paper-cut illustration: a balance scale dips under a stack of papers on one side while a single green card rides higher on the other",
      }}
      trustReceipt={{
        sourceClass: "Three specifications, vendor pages and seven research papers",
        lastVerified: "December 22, 2026",
        interactionMode: "Read and plan",
        effects: "None. Reading this page installs and runs nothing",
        outcome: "A list of checks to run before you connect a tool or plugin",
      }}
    />
  );
}
