import { APIDiscoverCollection } from "./discover";
import { APIEventsCollection } from "./events";

export const API = {
  Discover: APIDiscoverCollection,
  Events: APIEventsCollection,
} as const;
