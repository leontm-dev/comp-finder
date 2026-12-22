import { Navbar } from "@/components/base-layout/navbar";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";
import { TrendingConfigurator } from "./configurator";
import { Footer } from "@/components/base-layout/footer";
import { Metadata } from "next";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SideHeader } from "@/components/base-layout/side-header";
import { SiteHeader } from "@/components/base-layout/site-header";

export const metadata: Metadata = {
  title: "Trending | comp-finder",
  description: "Discover the next comp your team has to try",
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
    "trends",
    "custom",
  ],
};
export default async function TrendingPageServer() {
  return (
    <SidebarProvider>
      <TrendingConfigurator />
      <SidebarInset>
        <main className="m-4 min-h-screen">
          <SiteHeader showSidebarToggle showToggle />
        </main>
        <Footer />
      </SidebarInset>
      <div className="relative flex max-w-screen flex-col">
        <main className="flex w-full flex-col items-center">
          <div className="relative flex h-full w-full grow-0 flex-col px-2 pb-4 md:px-4 lg:px-6 xl:px-8">
            <Suspense
              fallback={<Skeleton className="h-full w-full flex-1" />}
            ></Suspense>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
