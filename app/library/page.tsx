import type { Metadata } from "next";
import { ResourceLibrary } from "../resource-library";

export const metadata: Metadata = {
  title: "Resource library | Agent Skills Resource Library",
  description:
    "Search, filter, and sort documentation, courses, articles, and tools for agent skills.",
};

export default function LibraryPage() {
  return <ResourceLibrary />;
}
