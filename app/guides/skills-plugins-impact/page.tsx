import type { Metadata } from "next";
import guideSource from "../generated/skills-plugins-impact-synthesis";
import { parseMarkdownGuide } from "../markdown-guide";
import { MarkdownGuidePage } from "../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/skills-plugins-impact`;
const guide = parseMarkdownGuide(guideSource);
const description =
  guide.deck ??
  "A review of what studies measured when coding agents used skills, personalized skills, tools and plugins.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function SkillsPluginsImpactPage() {
  return (
    <MarkdownGuidePage
      eyebrow="Guide · Research review"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/skills-plugins-impact.svg",
        alt: "Paper-cut illustration: a balance scale dips under a stack of papers on one side while a single green card rides higher on the other",
      }}
      trustReceipt={{
        sourceClass: "Research papers and specifications, mostly 2026 arXiv papers",
        lastVerified: "December 22, 2026",
        interactionMode: "Read and plan",
        effects: "Reading only; the test steps run paid model calls",
        outcome: "Decide which skills to add and how to test them",
      }}
    />
  );
}
