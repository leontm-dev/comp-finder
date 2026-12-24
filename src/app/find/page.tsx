import { Suspense } from "react";
import { CombFinderSelectionComponent } from "./finder";
import { Metadata } from "next";
import { CompFinderLoader } from "@/components/base-layout/loader";

export const metadata: Metadata = {
  title: "Find | comp-finder",
  description:
    "Find teams that play exactly your comps or simply your favorite agents",
  robots: { index: true, follow: true },
  authors: [{ name: "LeonTM", url: "https://leontm.me" }],
  creator: "LeonTM",
  category: "VALORANT",
  keywords: [
    "valorant",
    "vlr.gg",
    "comps",
    "pros",
    "vct",
    "masters",
    "champion",
    "comp",
    "agent",
    "agents",
    "jett",
    "reyna",
    "filters",
  ],
};
export default async function FindPage_Server() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-screen flex-col items-center justify-center">
          <CompFinderLoader className="text-primary size-20" />
        </div>
      }
    >
      <CombFinderSelectionComponent />
    </Suspense>
  );
}
