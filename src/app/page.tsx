import { Footer } from "@/components/base-layout/footer";
import { Button } from "@/components/ui/button";
import { ExternalLink, Search, Star } from "lucide-react";
import { Black_Ops_One } from "next/font/google";
import { cn } from "cnfast";
import Link from "next/link";
import { Metadata } from "next";
import { HomepageBackground } from "@/components/homepageBackground";
const blackOpsOne = Black_Ops_One({ weight: "400" });

export const metadata: Metadata = {
  title: "comp finder",
  description:
    "Comp finder is a service that analyses pro teams and most importantly their comps. Find teams that are playing exactly your comp or discover the most trending comp on a certain map.",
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
  ],
};
export default async function HomePage_Server() {
  return (
    <HomepageBackground
      contents={
        <div className="flex flex-col items-center justify-center gap-2">
          <h1
            className={cn(
              "text-center text-2xl font-bold text-white md:text-4xl xl:text-6xl",
              blackOpsOne.className,
            )}
          >
            Find pro-teams that play your comp
          </h1>
          <p className="md:text-md text-center text-sm text-white lg:text-lg">
            Search a dozen games on vlr.gg to find tier 1 pro-teams that play
            exactly your comp
          </p>
          <div className="flex flex-row flex-wrap items-center gap-2">
            <Link href={"https://github.com/leontm-dev/comp-finder"}>
              <Button variant={"link"}>
                <Star /> on GitHub
              </Button>
            </Link>
            <Link href={"/find"}>
              <Button variant={"outline"}>
                <Search /> Start
              </Button>
            </Link>
          </div>
        </div>
      }
    >
      <div className="flex w-3/4 flex-row items-center justify-center gap-12 self-center px-4 py-12">
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-0">
            <h3 className={cn("text-4xl", blackOpsOne.className)}>
              Trending comps
            </h3>
            <p>
              Explore the most trending comps from recent patches on your
              desired map.
            </p>
          </div>
        </div>
        <div className="no-scrollbar max-h-3/4 overflow-y-auto"></div>
      </div>
      <div className="flex flex-col items-center justify-center gap-2 py-8">
        <div className="flex flex-col gap-0">
          <h3 className="text-center text-2xl">
            Any ideas on how to improve the comp-finder
          </h3>
          <p className="text-muted-foreground text-center text-sm">
            Create an issue on the GitHub repository. Leave suggestions, give
            criticism or simply some feedback
          </p>
        </div>
        <Link
          target="_blank"
          href={"https://github.com/leontm-dev/comp-finder"}
        >
          <Button variant={"default"}>GitHub</Button>
        </Link>
      </div>
      <Footer />
    </HomepageBackground>
  );
}
