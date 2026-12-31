import type { Metadata } from "next";
import guideSource from "../generated/spectrum-of-skill-sophistication";
import { parseMarkdownGuide } from "../markdown-guide";
import { MarkdownGuidePage } from "../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/spectrum-of-skill-sophistication`;
const infographic = `${basePath}/guides/spectrum-of-skill-sophistication.jpeg`;
const guide = parseMarkdownGuide(guideSource);
const description =
  guide.deck ?? "How much testing, record keeping and ownership an agent skill needs at each level of use.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description, images: [infographic] },
  twitter: { card: "summary_large_image", title: guide.title, description, images: [infographic] },
};

export default function SpectrumOfSkillSophistication() {
  return (
    <MarkdownGuidePage
      eyebrow="Guide · Skill engineering"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/spectrum-of-skill-sophistication.svg",
        alt: "Paper-cut illustration: four paper steps climb to the right, the first a plain card and each later one cut with a finer pattern, while a coral disc waits on the lowest step",
      }}
      trustReceipt={{
        sourceClass: "This library's framework, with linked primary sources",
        lastVerified: "December 22, 2026",
        interactionMode: "Read and plan",
        effects: "Reading only; the tests it suggests run model calls on your account",
        outcome: "Find your skill's level and the checks it needs next",
      }}
    />
  );
}
