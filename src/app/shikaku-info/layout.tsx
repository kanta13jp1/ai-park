import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getRouteMetadata } from "@/data/route-metadata";

export const metadata: Metadata = getRouteMetadata("/shikaku-info");

export default function ShikakuInfoLayout({ children }: { children: ReactNode }) {
  return children;
}
