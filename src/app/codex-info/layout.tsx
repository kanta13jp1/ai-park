import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getRouteMetadata } from "@/data/route-metadata";

export const metadata: Metadata = getRouteMetadata("/codex-info");

export default function CodexInfoLayout({ children }: { children: ReactNode }) {
  return children;
}
