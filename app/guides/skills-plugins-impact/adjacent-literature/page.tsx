import type { Metadata } from "next";
import guideSource from "../../generated/adjacent-literature";
import { parseMarkdownGuide } from "../../markdown-guide";
import { MarkdownGuidePage } from "../../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/skills-plugins-impact/adjacent-literature`;
const guide = parseMarkdownGuide(guideSource);
const description =
  guide.deck ??
  "What fifteen papers on saved procedures, agent memory, tool use and coding agents suggest for people who write skills.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function AdjacentLiteraturePage() {
  return (
    <MarkdownGuidePage
      backHref="/guides/skills-plugins-impact"
      backLabel="Back to the research synthesis"
      eyebrow="Research note · Related studies"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/skills-plugins-impact.svg",
        alt: "Paper-cut illustration: a balance scale dips under a stack of papers on one side while a single green card rides higher on the other",
      }}
      trustReceipt={{
        sourceClass: "Fifteen research papers, 2023 to 2026, some still preprints",
        lastVerified: "December 22, 2026",
        interactionMode: "Read and plan",
        effects: "Reading only; the suggested tests run paid model calls",
        outcome: "Write skills that carry over to new work",
      }}
    />
  );
}
