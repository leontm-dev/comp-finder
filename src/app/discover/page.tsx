import { Footer } from "@/components/base-layout/footer";
import { Navbar } from "@/components/base-layout/navbar";
import { Metadata } from "next";
import { MapSelector } from "./map-selector";

export const metadata: Metadata = {
  title: "Discover | comp-finder",
  description: "Discover your new favorite comp for a map of choice",
};
export default async function DiscoverPage_Server() {
  return (
    <main className="flex min-h-screen w-screen flex-col gap-4">
      <div className="flex h-screen flex-col gap-2">
        <Navbar />
        <MapSelector />
      </div>
      <Footer />
    </main>
  );
}
