import type { Metadata } from "next";
import guideSource from "../../generated/personalized-skills-paper";
import { parseMarkdownGuide } from "../../markdown-guide";
import { MarkdownGuidePage } from "../../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/skills-plugins-impact/personalized-skills-paper`;
const guide = parseMarkdownGuide(guideSource);
const description =
  guide.deck ??
  "Notes on a 2026 preprint that tested coding-agent skills written from 13 developers' own session histories.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function PersonalizedSkillsPaperPage() {
  return (
    <MarkdownGuidePage
      backHref="/guides/skills-plugins-impact"
      backLabel="Back to the research synthesis"
      eyebrow="Research note · Personalized skills"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/skills-plugins-impact.svg",
        alt: "Paper-cut illustration: a balance scale dips under a stack of papers on one side while a single green card rides higher on the other",
      }}
      trustReceipt={{
        sourceClass: "One arXiv preprint, versions 2 and 3; no publication listed",
        lastVerified: "December 22, 2026",
        interactionMode: "Read and plan",
        effects: "Reading only; the test steps run paid model calls",
        outcome: "Decide between a shared skill and one per developer",
      }}
    />
  );
}
