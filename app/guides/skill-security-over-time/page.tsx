import type { Metadata } from "next";
import guideSource from "../generated/skill-security-over-time";
import { parseMarkdownGuide } from "../markdown-guide";
import { MarkdownGuidePage } from "../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/skill-security-over-time`;
const guide = parseMarkdownGuide(guideSource);
const description =
  guide.deck ??
  "Why a skill approval applies to one version on one day, and how to pin, record and recheck it.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function SkillSecurityOverTimePage() {
  return (
    <MarkdownGuidePage
      eyebrow="Guide · skill security lifecycle"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/skill-security-over-time.svg",
        alt: "Paper-cut illustration: a padlock holds the front leaf of a calendar while its corner curls up to show a marked date on the leaf behind",
      }}
      trustReceipt={{
        sourceClass: "Published research and this library's own review",
        lastVerified: "December 22, 2026; Impeccable reviewed October 10",
        interactionMode: "Read and assess",
        effects: "Reading only; the skills it describes can run code",
        outcome: "Know what an approval covers and when to repeat it",
      }}
    />
  );
}
