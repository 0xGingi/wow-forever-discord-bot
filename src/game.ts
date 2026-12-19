// WoW Forever reference data. Edit freely when Blizzard changes things: nothing else hardcodes these lists.

export const LAUNCH = Date.parse("2026-11-04T23:00:00Z"); // 3pm PST
export const RAIDS_OPEN = Date.parse("2026-12-09T23:00:00Z"); // 3pm PST, worldwide
export const HARDCORE_OPENS = Date.parse("2027-02-04T23:00:00Z"); // 3pm PST

// ponytail: fan guides say 2-12 letters per part, Blizzard hasn't confirmed, so allow 2-24 rather than reject real names.
const NAME_PART = /^\p{L}{2,24}$/u;
const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1).toLowerCase();

/** Forever names are "First Second" (both required, unique together). Returns the display form, or null if invalid. */
export function formatCharName(first: string, second: string): string | null {
  const parts = [first.trim(), second.trim()];
  return parts.every((p) => NAME_PART.test(p)) ? parts.map(cap).join(" ") : null;
}

export const CLASSES = {
  Warrior: 0xc69b6d,
  Paladin: 0xf48cba,
  Hunter: 0xaad372,
  Rogue: 0xfff468,
  Priest: 0xffffff,
  Shaman: 0x0070dd,
  Mage: 0x3fc7eb,
  Warlock: 0x8788ee,
  Druid: 0xff7c0a,
} as const;
export type ClassName = keyof typeof CLASSES;

export const RACES = ["Human", "Dwarf", "Night Elf", "Gnome", "Orc", "Undead", "Tauren", "Troll", "Skyborne"];
export const ROLES = ["Tank", "Healer", "DPS"] as const;
export type Role = (typeof ROLES)[number];

export const PROFESSIONS = [
  "Alchemy", "Blacksmithing", "Enchanting", "Engineering", "Herbalism", "Leatherworking",
  "Mining", "Skinning", "Tailoring", "Cooking", "First Aid", "Fishing",
];

export type Instance = {
  name: string;
  kind: "dungeon" | "raid";
  size: number;
  levels: string; // the range the in-game group finder shows
  zone?: string;
  isNew?: boolean; // added in Forever
  opens?: string;
};

const d = (name: string, levels: string, zone: string, extra: Partial<Instance> = {}): Instance => ({ name, kind: "dungeon", size: 5, levels, zone, ...extra });
const r = (name: string, size: number, zone: string | undefined, extra: Partial<Instance> = {}): Instance => ({ name, kind: "raid", size, levels: "60", zone, ...extra });

// Source: the live client's GroupFinderActivity table (wago.tools/db2/GroupFinderActivity?build=1.60.1.71542, Dec 18 2026),
// which is what the in-game group finder shows. Ignore LFGDungeons/ContentTuning: their single levels (e.g. UBRS 53) aren't shown.
export const INSTANCES: Instance[] = [
  d("Ragefire Chasm", "13-18", "Orgrimmar"),
  d("The Hall of Thanes", "13-20", "Ironforge", { isNew: true }),
  d("Ruins of Lordaeron", "15-22", "Tirisfal Glades", { isNew: true }),
  d("Wailing Caverns", "15-24", "The Barrens"),
  d("The Deadmines", "17-26", "Westfall"),
  d("Shadowfang Keep", "20-30", "Silverpine Forest"),
  d("Blackfathom Deeps", "24-32", "Ashenvale"),
  d("The Stockade", "24-32", "Stormwind City"),
  d("Excavation Site: Wetlands", "26-33", "Wetlands", { isNew: true }),
  d("City of Dalaran", "28-35", "Alterac Mountains", { isNew: true }),
  d("Razorfen Kraul", "29-38", "The Barrens"),
  d("Gnomeregan", "29-38", "Dun Morogh"),
  d("Scarlet Monastery: Graveyard", "30-38", "Tirisfal Glades"),
  d("Scarlet Monastery: Library", "33-41", "Tirisfal Glades"),
  d("The Drowned City", "35-42", "Stranglethorn Vale", { isNew: true }),
  d("Scarlet Monastery: Armory", "36-44", "Tirisfal Glades"),
  d("Razorfen Downs", "37-46", "The Barrens"),
  d("Scarlet Monastery: Cathedral", "38-46", "Tirisfal Glades"),
  d("Krol'dok Stronghold", "40-47", "Riverglades", { isNew: true }),
  d("Uldaman", "41-51", "Badlands"),
  d("Zul'Farrak", "44-54", "Tanaris"),
  d("Maraudon", "46-55", "Desolace"),
  d("Alcaz Prison", "48-55", "Dustwallow Marsh", { isNew: true }),
  d("Sunken Temple", "50-60", "Swamp of Sorrows"),
  d("Blackrock Depths", "52-60", "Blackrock Mountain"),
  d("Dire Maul: East", "54-60", "Feralas"),
  d("Lower Blackrock Spire", "55-60", "Blackrock Mountain"),
  d("Blackmaw Hold", "55-60", "Azshara", { isNew: true }),
  d("Dire Maul: West", "56-60", "Feralas"),
  d("Dire Maul: North", "56-60", "Feralas"),
  d("Stratholme: Live", "58-60", "Eastern Plaguelands"),
  d("Stratholme: Undead", "58-60", "Eastern Plaguelands"),
  d("Scholomance", "58-60", "Western Plaguelands"),
  d("Shaper's Terrace", "58-60", "Un'Goro Crater", { isNew: true }),
  d("Upper Blackrock Spire", "59-60", "Blackrock Mountain", { size: 10 }),

  // The only raids Blizzard has announced: all unlocked Dec 9. Forever is set before Molten Core; the 2027 roadmap's raids are unnamed, add them when they are.
  r("Barrow Deeps", 10, "Mount Hyjal", { isNew: true }),
  r("Hyjal Summit", 20, "Mount Hyjal", { isNew: true }),
  r("Onyxia's Lair", 40, "Dustwallow Marsh"),
];
export const DUNGEONS = INSTANCES.filter((x) => x.kind === "dungeon");
export const RAIDS = INSTANCES.filter((x) => x.kind === "raid");
export const findInstance = (name: string) => INSTANCES.find((x) => x.name.toLowerCase() === name.toLowerCase());

/** Autocomplete label, e.g. "Hyjal Summit · 20-player raid · Mount Hyjal · New". */
export const instanceLabel = (x: Instance) =>
  [x.name, x.kind === "raid" ? `${x.size}-player raid` : `Lv ${x.levels}`, x.zone, x.isNew && "New", x.opens && `opens ${x.opens}`].filter(Boolean).join(" · ");
