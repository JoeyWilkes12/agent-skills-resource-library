import type { Metadata } from "next";
import guideSource from "../generated/enterprise-agent-skills-presenter-readiness";
import { parseMarkdownGuide } from "../markdown-guide";
import { MarkdownGuidePage } from "../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/enterprise-agent-skills-presenter-readiness`;
const guide = parseMarkdownGuide(guideSource);
const description =
  guide.deck ??
  "The questions a mixed enterprise audience asks about agent skills, with short answers and the product details to recheck before you present.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function EnterpriseAgentSkillsPresenterReadinessPage() {
  return (
    <MarkdownGuidePage
      eyebrow="Guide · Enterprise training"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/enterprise-agent-skills-presenter-readiness.svg",
        alt: "Paper-cut illustration: three fanned cue cards, one marked with a coral dot, rest on a slanted lectern with a microphone, and one empty chair faces it",
      }}
      trustReceipt={{
        sourceClass: "Official product docs, one paper and this library's advice",
        lastVerified: "December 22, 2026",
        interactionMode: "Read and plan",
        effects: "Reading only",
        outcome: "Answer hard questions and know which to hand to someone else",
      }}
    />
  );
}
