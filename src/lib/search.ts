import Fuse from "fuse.js";
import type { Item } from "./types";

export function createSearch(items: Item[]) {
  return new Fuse(items, {
    keys: [{ name: "title", weight: 3 }, "category", "location", "color", "type"],
    threshold: 0.38,
    ignoreLocation: true,
  });
}
