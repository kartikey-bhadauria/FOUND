import type { Category, Item } from "./types";

type Row = [Item["type"], string, Category, string, string, number, string];

// [type, title, category, color, location, hoursAgo, secret]
const ROWS: Row[] = [
  ["found", "iPhone 14 in a clear case", "phone", "Black", "Library 3F", 5, "Lock screen is a golden retriever"],
  ["lost", "Student ID — Aarav Mehta", "id", "Blue", "Canteen", 20, "Photo has a red hoodie"],
  ["found", "Milton steel bottle", "bottle", "Silver", "Sports Complex", 30, "Dent near the cap, NASA sticker"],
  ["found", "AirPods Pro case", "airpods", "White", "Labs Block B", 48, "Engraved 'R ♥ K'"],
  ["lost", "Bunch of 3 keys + Pikachu", "keys", "Yellow", "Hostel C", 52, "One key is painted pink"],
  ["found", "Casio fx-991EX", "calculator", "Gray", "Exam Hall 2", 60, "Name scratched on the back: S.P."],
  ["lost", "Black Wildcraft backpack", "bag", "Black", "Library 1F", 70, "Front pocket has a lab coat"],
  ["found", "Samsung Galaxy S23", "phone", "Lavender", "Canteen", 8, "Cracked bottom-left corner"],
  ["found", "Hydro Flask 32oz", "bottle", "Green", "Library 3F", 90, "Stickers: Spotify, Mount Fuji"],
  ["lost", "AirPods (2nd gen)", "airpods", "White", "Bus Stop", 100, "Left bud has tape on it"],
  ["found", "Bike key with red tag", "keys", "Red", "Parking Lot", 110, "Tag reads 'HERO'"],
  ["lost", "TI-84 Plus", "calculator", "Black", "Labs Block A", 130, "Games installed: Tetris"],
  ["found", "Canvas tote bag", "bag", "Beige", "Canteen", 140, "Contains two library books"],
  ["found", "Library card", "id", "Orange", "Library 2F", 150, "Barcode ending 4471"],
  ["lost", "OnePlus Nord", "phone", "Blue", "Sports Complex", 160, "Wallpaper is a Ghibli scene"],
  ["found", "Reading glasses", "other", "Brown", "Lecture Hall 4", 170, "Prescription −1.25"],
  ["lost", "Copper water bottle", "bottle", "Copper", "Hostel A", 190, "Initials 'MK' near the base"],
  ["found", "Galaxy Buds case", "airpods", "Black", "Labs Block B", 200, "Case has a crack at the hinge"],
  ["lost", "Hostel room key #214", "keys", "Silver", "Hostel B", 210, "Blue plastic keyring"],
  ["found", "Casio fx-82MS", "calculator", "Blue", "Exam Hall 1", 220, "Back label: 'CSE 2B'"],
  ["found", "Grey laptop sleeve", "bag", "Gray", "Library 3F", 230, "Has a ThinkPad charger inside"],
  ["lost", "Aadhaar card", "id", "White", "Admin Block", 250, "Address in Pune"],
  ["found", "Pixel 7a", "phone", "Green", "Canteen", 260, "Case with pressed flowers"],
  ["lost", "Umbrella, transparent", "other", "Clear", "Main Gate", 280, "Handle wrapped in yellow tape"],
  ["found", "Purple Tupperware bottle", "bottle", "Purple", "Labs Block A", 300, "Half-full of lemonade"],
  ["lost", "AirPods Max", "airpods", "Pink", "Library 1F", 320, "Left ear cushion is loose"],
  ["found", "Car key — Maruti", "keys", "Black", "Parking Lot", 340, "Keychain from Goa"],
  ["lost", "Sling bag, olive", "bag", "Olive", "Sports Complex", 360, "Contains badminton shuttles"],
  ["found", "Department ID — ECE", "id", "Red", "Labs Block B", 380, "Lanyard says IEEE"],
  ["lost", "Sharp EL-W531", "calculator", "White", "Exam Hall 2", 400, "Missing battery cover"],
  ["found", "Wristwatch, Fastrack", "other", "Black", "Sports Complex", 420, "Strap is on the last hole"],
  ["found", "iPhone 12 mini", "phone", "Red", "Hostel C", 450, "Charger cable tied to it"],
  ["lost", "Steel bottle with cricket stickers", "bottle", "Blue", "Canteen", 480, "Sticker of Virat Kohli"],
  ["found", "Locker key on carabiner", "keys", "Orange", "Sports Complex", 500, "Locker number 37"],
  ["lost", "Black hoodie", "other", "Black", "Library 2F", 520, "Coffee stain on right sleeve"],
  ["found", "Jansport backpack", "bag", "Navy", "Bus Stop", 560, "Physics notes inside"],
  ["found", "Driving licence", "id", "Pink", "Canteen", 600, "Issued in Jaipur"],
  ["lost", "Redmi Note 12", "phone", "Gray", "Labs Block A", 640, "Pop-socket shaped like a cat"],
  ["found", "Noise earbuds", "airpods", "Teal", "Hostel A", 680, "Case has initials 'AJ'"],
  ["found", "Scientific calculator, unbranded", "calculator", "Green", "Lecture Hall 4", 720, "Solar panel scratched"],
  ["found", "Pencil pouch, tie-dye", "other", "Multi", "Library 3F", 760, "Contains a 0.5mm Pilot pen"],
  ["lost", "Keys with BITS keychain", "keys", "Silver", "Main Gate", 800, "Three keys and a USB drive"],
  ["found", "MacBook charger", "other", "White", "Labs Block B", 840, "Cable has blue tape"],
  ["found", "Brown leather wallet", "other", "Brown", "Canteen", 900, "Movie ticket inside from Sunday"],
];

const REUNITED = new Set([3, 12, 25]);

export function buildSeed(now: number): Item[] {
  return ROWS.map(([type, title, category, color, location, hoursAgo, secret], i) => {
    const id = `seed-${String(i + 1).padStart(2, "0")}`;
    const h = [700, 900, 600, 820, 760][i % 5] ?? 800;
    return {
      id,
      type,
      title,
      category,
      color,
      location,
      date: new Date(now - hoursAgo * 3600_000).toISOString(),
      photoUrl: `https://picsum.photos/seed/found-${id}/600/${h}`,
      status: REUNITED.has(i) ? "reunited" : "open",
      secretHint: secret,
      reporterTag: i % 3 === 0 ? "verified-finder" : "student",
    };
  });
}
