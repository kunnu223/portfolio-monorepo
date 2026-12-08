import type { Metadata, Viewport } from "next";
import ReadMode from "@/components/read/ReadMode";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: `${site.name} · Portfolio: work, projects and experience`,
  alternates: { canonical: "/read" },
};

export const viewport: Viewport = {
  themeColor: "#fbfaf7",
};

export default function ReadPage() {
  return <ReadMode />;
}
