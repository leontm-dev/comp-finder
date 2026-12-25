import { Maps } from "@/types/maps.enum";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { MapCompsDisplay } from "./map-comps";

export async function generateMetadata({
  params,
}: PageProps<"/discover/[map]">): Promise<Metadata> {
  const { map } = await params;

  return {
    title: `Discover comps for ${map.charAt(0).toUpperCase() + map.slice(1)}`,
    description: `View popular compositions for every played patch on ${map.charAt(0).toUpperCase() + map.slice(1)}`,
    robots: {
      follow: true,
      index: true,
    },
  };
}

export default async function DiscoverMapPage_Server(
  props: PageProps<"/discover/[map]">,
) {
  const map = (await props.params).map;
  if (
    !Object.keys(Maps)
      .map((v) => v.toLowerCase())
      .includes(map.toLowerCase())
  )
    redirect("/discover");

  return <MapCompsDisplay map={map.toLowerCase()} />;
}
