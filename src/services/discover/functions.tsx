import { callApiRoute } from "@/lib/api";
import { MapDiscoveryResult } from "./types/discovery.types";

export async function discoverByMap(map: string) {
  return await callApiRoute<MapDiscoveryResult, "map">(
    "/discover/by-map",
    { map },
    { method: "GET" },
  );
}
