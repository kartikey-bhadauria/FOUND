export type Category = "phone" | "id" | "bottle" | "airpods" | "keys" | "calculator" | "bag" | "other";
export type ItemStatus = "open" | "pending" | "reunited" | "archived";

export type Item = {
  id: string;
  type: "lost" | "found";
  title: string;
  category: Category;
  color: string;
  location: string;
  date: string;
  photoUrl: string;
  status: ItemStatus;
  secretHint: string;
  reporterTag: "verified-finder" | "student";
};

export type ItemFilters = {
  type?: Item["type"];
  category?: Category | "all";
  includeClosed?: boolean;
};

export type Stats = { reunited: number; open: number; lost: number; found: number };

export const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "phone", label: "Phones" },
  { id: "id", label: "ID cards" },
  { id: "bottle", label: "Bottles" },
  { id: "airpods", label: "AirPods" },
  { id: "keys", label: "Keys" },
  { id: "calculator", label: "Calculators" },
  { id: "bag", label: "Bags" },
  { id: "other", label: "Other" },
];

export const ZONES = ["Library", "Canteen", "Hostel", "Labs", "Sports"] as const;
export type Zone = (typeof ZONES)[number];
