"use client";

import { CompFinderLoader } from "@/components/base-layout/loader";
import { Maps } from "@/types/maps.enum";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export function MapSelector() {
  const [loading, setLoading] = React.useState<boolean>(true);
  const [maps, setMaps] = React.useState<{ name: string; icon: string }[]>([]);

  React.useEffect(() => {
    async function load() {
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
    }

    load();
  }, []);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      {loading && <CompFinderLoader className="text-primary size-16" />}
      {!loading && (
        <div className="flex flex-col items-center gap-2">
          <h3 className="text-primary text-sm italic">
            Select a map to continue discovery
          </h3>
          <div className="flex flex-row flex-wrap items-center justify-center gap-2 lg:gap-4">
            {maps.map((map) => (
              <Link href={`/discover/${map.name.toLowerCase()}`} key={map.name}>
                <Image
                  height={300}
                  width={400}
                  alt=""
                  src={map.icon}
                  className="h-20 w-auto md:h-30 lg:h-40"
                />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
