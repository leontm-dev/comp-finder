"use server";

import { encodeKAYO } from "@/lib/agent";
import { callApiRoute } from "@/lib/api";
import { FinderResult } from "./types/result.types";

export async function findComp(
  agents: string[],
  map?: string,
  eventIds?: string[],
  winningState?: "won" | "lost",
  needsToHaveVod?: boolean,
  patch?: number,
  patchBehavior?: "above" | "on" | "below",
) {
  return await callApiRoute<
    FinderResult,
    | "eventIds"
    | "agents"
    | "map"
    | "winningState"
    | "needsToHaveVod"
    | "patch"
    | "patchBehavior"
  >("/finder", {
    eventIds: eventIds ? eventIds.join(",") : undefined,
    agents: agents
      .map((agent) => encodeURIComponent(encodeKAYO(agent.trim())))
      .join(","),
    map: map,
    winningState,
    needsToHaveVod:
      needsToHaveVod === undefined
        ? undefined
        : needsToHaveVod
          ? "true"
          : "false",
    patch: patch ? patch.toString() : undefined,
    patchBehavior,
  });
}

export async function getTrending(patch: number, patchRange: number = 2) {
  return await callApiRoute<{
    events: { name: string; icon: string | null; id: string }[];
    result: object;
  }>(
    "/finder/trending",
    {
      patchRange: patchRange ? patchRange.toString() : undefined,
      patch: patch.toString(),
    },
    { method: "GET" },
  );
}
