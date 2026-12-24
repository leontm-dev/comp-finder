import { APIDiscoverFindCollection } from "./find";
import { discoverByMap } from "./functions";

export const APIDiscoverCollection = {
  Find: APIDiscoverFindCollection,
  discoverByMap,
} as const;
