"use client";

import { SideHeader } from "@/components/base-layout/side-header";
import { Scrollspy } from "@/components/reui/scrollspy";
import { Button } from "@/components/ui/button";
import { MapDiscoveryResult } from "@/services/discover/types/discovery.types";
import { Maps } from "@/types/maps.enum";
import Image from "next/image";
import React from "react";
import { DiscoverableCompEntry } from "./comp-entry";
import { API } from "@/services/api";
import { CompFinderLoader } from "@/components/base-layout/loader";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarProvider,
} from "@/components/ui/sidebar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SiteHeader } from "@/components/base-layout/site-header";
import { Heart } from "lucide-react";
import Link from "next/link";

type Props = {
  map: string;
};

export function MapCompsDisplay(props: Props) {
  const [loading, setLoading] = React.useState<boolean>(true);
  const [data, setData] = React.useState<MapDiscoveryResult["data"]>([]);
  const [maps, setMaps] = React.useState<{ name: string; icon: string }[]>([]);
  const [agents, setAgents] = React.useState<{ name: string; icon: string }[]>(
    [],
  );

  React.useEffect(() => {
    async function load() {
      setAgents(
        (
          await fetch("https://valorant-api.com/v1/agents", {
            method: "GET",
          })
            .then((res) => res.json())
            .then((res) => res.data)
        )
          .filter(
            (e: { isPlayableCharacter: boolean }) => e.isPlayableCharacter,
          )
          .map((e: { displayName: string; displayIcon: string }) => ({
            name: e.displayName,
            icon: e.displayIcon,
          })),
      );
      setMaps(
        (
          await fetch("https://valorant-api.com/v1/maps", {
            method: "GET",
          })
            .then((res) => res.json())
            .then((res) => {
              setLoading(false);
              return res.data;
            })
        )
          .filter((e: { displayName: string }) => {
            return Object.keys(Maps)
              .map((f) => f.toLowerCase())
              .includes(e.displayName.toLowerCase());
          })
          .map((e: { displayName: string; listViewIconTall: string }) => ({
            name: e.displayName,
            icon: e.listViewIconTall,
          })),
      );

      await API.Discover.discoverByMap(props.map).then((res) => {
        setLoading(false);
        setData(res.data.data);
      });
    }

    load();
  }, []);

  const map = React.useMemo(() => {
    return maps.find((m) => m.name.toLowerCase() === props.map);
  }, [maps]);

  const [onlyShowWins, setOnlyShowWins] = React.useState<boolean>(false);

  const filteredData: MapDiscoveryResult["data"] = React.useMemo(() => {
    return data;
  }, [data, onlyShowWins]);

  const parentRef = React.useRef<HTMLDivElement>(null);

  return (
    <SidebarProvider>
      <Sidebar variant="floating">
        <SideHeader text="Discover" />
        <SidebarContent className="flex flex-col gap-2 p-2">
          {map && (
            <Image
              className="h-20"
              height={200}
              width={300}
              src={map.icon}
              alt=""
            />
          )}
          <div className="flex flex-col gap-2">
            <h2>Grouped by patch</h2>
            <Scrollspy
              offset={40}
              targetRef={parentRef}
              className="flex flex-row flex-wrap items-center gap-1"
            >
              {filteredData
                .sort((a, b) => b.patch - a.patch)
                .map((e) => (
                  <a href={`#patch-${e.patch}`}>
                    <Button
                      key={e.patch}
                      variant="outline"
                      data-scrollspy-anchor={`patch-${e.patch}`}
                      className={
                        "data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
                      }
                    >
                      {e.patch.toFixed(2)}
                    </Button>
                  </a>
                ))}
            </Scrollspy>
          </div>
        </SidebarContent>
        <SidebarFooter>
          <p className="flex flex-row items-center gap-2 text-xs">
            Made with <Heart className="size-4 fill-pink-700" /> by{" "}
            <Link href={"https://github.com/leontm-dev"}>LeonTM</Link>
          </p>
        </SidebarFooter>
      </Sidebar>
      <main className="flex min-h-screen w-full flex-col gap-2 p-2">
        {loading && (
          <div className="flex h-screen w-screen flex-col items-center justify-center">
            <CompFinderLoader className="text-primary size-16" />
          </div>
        )}
        {!loading && (
          <div className="flex w-full flex-col gap-4 p-2">
            <SiteHeader showSidebarToggle />
            <Accordion
              ref={parentRef}
              multiple
              defaultValue={
                filteredData.sort((a, b) => b.patch - a.patch)[0]
                  ? [filteredData.sort((a, b) => b.patch - a.patch)[0].patch]
                  : []
              }
              className={"flex flex-col gap-4"}
            >
              {filteredData
                .sort((a, b) => b.patch - a.patch)
                .map((e) => (
                  <AccordionItem
                    key={e.patch}
                    id={`patch-${e.patch}`}
                    value={e.patch}
                    className="flex flex-col gap-2"
                  >
                    <AccordionTrigger>
                      <h3 className="decoration-primary text-xl underline">
                        {e.patch.toFixed(2)}
                      </h3>
                    </AccordionTrigger>
                    <AccordionContent className={"flex flex-col gap-2"}>
                      {e.comps
                        .sort((a, b) => b.entries.length - a.entries.length)
                        .map((comp) => (
                          <DiscoverableCompEntry
                            key={comp.agents.sort().join(",")}
                            comp={comp}
                            agents={agents}
                          />
                        ))}
                    </AccordionContent>
                  </AccordionItem>
                ))}
            </Accordion>
          </div>
        )}
      </main>
    </SidebarProvider>
  );
}
