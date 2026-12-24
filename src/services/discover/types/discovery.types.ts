import { VlrMap } from "@/types/map.type.js";
import type { CompResult } from "../find/types/result.types.js";
import { VlrEvent } from "@/types/event.type.js";

export type DiscoverableComp = Omit<Omit<CompResult, "patches">, "entries"> & {
  entries: VlrMap[];
};

export type MapDiscoveryResult = {
  data: { patch: number; comps: DiscoverableComp[] }[];
  raw: VlrMap[];
  events: VlrEvent[];
};
