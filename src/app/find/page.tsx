import { CombFinderSelectionComponent } from "./finder";
import { Metadata } from "next";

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
export default function FindPage() {
  return <CombFinderSelectionComponent />;
}
