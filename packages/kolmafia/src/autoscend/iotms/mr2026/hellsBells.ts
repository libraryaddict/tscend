import {
  cliExecute,
  closetAmount,
  fullnessLimit,
  hellsBellsDemonReplacement,
  inebrietyLimit,
  isBanished,
  Item,
  itemAmount,
  Location,
  myFullness,
  myInebriety,
  myLevel,
  myPrimestat,
  outfitPieces,
  totalTurnsPlayed,
} from "kolmafia";
import { $item, $items, $locations, $monster, $stat, get, set } from "libram";

import {
  auto_canDrink,
  auto_canEat,
  reservedOrganSpace,
} from "../../auto_consume";
import { possessEquipment } from "../../auto_equipment";
import { monsterWants } from "../../engine/engine";
import { in_kolhs } from "../../paths/2013/kolhs";
import { isActuallyEd } from "../../paths/2015/actually_ed_the_undying";
import { in_zootomist, zoo_hasGraftsLeft } from "../../paths/2025/zootomist";
import { in_amw } from "../../paths/2026/adventurer_meats_world";
import { inAftercore } from "../../paths/casual";
import { auto_log_info, auto_log_warning } from "../../utils/auto_log";
import {
  auto_get_campground,
  auto_is_valid,
  auto_wantedDropMonsters,
  handleTracker,
} from "../../utils/auto_util";

// Mafia hellsbells command names, hellsBellChoirBells bits
const bellBonuses = {
  nopassive: "0000",
  muscle: "0001",
  mysticality: "0010",
  moxie: "0011",
  stats: "0100",
  hp: "0101",
  mp: "0110",
  hpmp: "0111",
  meat: "1000",
  familiar: "1001",
  physical: "1010",
  hot: "1011",
  cold: "1100",
  spooky: "1101",
  stench: "1110",
  sleaze: "1111",
} as const;

const bellDemons = {
  nodemon: "000",
  knife: "001",
  vibrating: "010",
  collector: "011",
  boozehound: "100",
  abdominous: "101",
  overdressed: "110",
  attentive: "111",
} as const;

type BellBonus = keyof typeof bellBonuses;
type BellDemon = keyof typeof bellDemons;
type BellTune = { bonus: BellBonus; demon: BellDemon };

const silence: BellTune = { bonus: "nopassive", demon: "nodemon" };

function auto_haveHellsBells(): boolean {
  const choir = $item`Hell's Bell Choir`;

  return auto_get_campground().has(choir) && auto_is_valid(choir);
}

export function auto_hellsBellsFreeFightsRemaining(): number {
  return 7 - get("_vibratingDemonsDefeated");
}

function auto_bellDemonsRemaining(): number {
  return 66 - get("_hellsBellChoirDemonsDefeated");
}

// Unlimited retunes in aftercore
function bellsOnCooldown(): boolean {
  return (
    !inAftercore() &&
    totalTurnsPlayed() < get("tscend_hellsBellsLastTuned") + 30
  );
}

function bellState(): string {
  return get("hellsBellChoirBells");
}

function tuneBits(tune: BellTune): string {
  return bellBonuses[tune.bonus] + bellDemons[tune.demon];
}

function currentTune(): BellTune {
  const bits = bellState();

  return {
    bonus: (Object.keys(bellBonuses) as BellBonus[]).find(
      (b) => bellBonuses[b] === bits.slice(0, 4),
    )!,
    demon: (Object.keys(bellDemons) as BellDemon[]).find(
      (d) => bellDemons[d] === bits.slice(4),
    )!,
  };
}

function describeBells(tune: BellTune): string {
  return `${tune.bonus} ${tune.demon}`;
}

function auto_tuneHellsBells(desired: BellTune): boolean {
  if (bellState() === tuneBits(desired)) return true;

  auto_log_info(
    `Orchestrating the Hell's Bell Choir from ${describeBells(currentTune())} to ${describeBells(desired)}.`,
  );

  cliExecute(`hellsbells ${describeBells(desired)}`);
  const turnsSinceTuned =
    totalTurnsPlayed() - get("tscend_hellsBellsLastTuned");

  if (desired !== silence) {
    // Silencing doesn't start the cooldown?
    set("tscend_hellsBellsLastTuned", totalTurnsPlayed());
  }

  if (bellState() === tuneBits(desired)) {
    handleTracker({
      tracker: "iotmsUsed",
      iotm: $item`Hell's Bell Choir`,
      detail: describeBells(desired),
    });
    auto_log_info(`Retuned Hell's Bell Choir to ${describeBells(desired)}.`);
    return true;
  }

  const currentTurnsSinceTuned =
    totalTurnsPlayed() - get("tscend_hellsBellsLastTuned");

  auto_log_warning(
    `Failed to retune the Hell's Bell Choir, it's stuck on ${describeBells(currentTune())} ${turnsSinceTuned} turns after the last attempt. Trying again in ${
      currentTurnsSinceTuned + 30
    } turns.`,
  );

  return false;
}

function mainstatBonus(): BellBonus {
  switch (myPrimestat()) {
    case $stat`Muscle`:
      return "muscle";
    case $stat`Mysticality`:
      return "mysticality";
    default:
      return "moxie";
  }
}

function preferredBonus(): BellBonus {
  if (in_zootomist() && zoo_hasGraftsLeft()) return "familiar";
  if (myLevel() < 13) return mainstatBonus();

  return "stats";
}

const demonFood = $items`steak Tartarus, Sheolive bread, Discuit`;
const demonBooze = $items`Manhabbadon, Vesperebus, Hades Bee's Knees`;

function heldOrganSize(items: Item[]): number {
  return items.reduce(
    (total, it) =>
      total +
      (itemAmount(it) + closetAmount(it)) * (it.fullness + it.inebriety),
    0,
  );
}

function needDemonFood(): boolean {
  if (in_amw() || in_kolhs() || !demonFood.some((it) => auto_canEat(it))) {
    return false;
  }

  const cap = Math.max(fullnessLimit(), isActuallyEd() ? 5 : 15);
  const reserved = reservedOrganSpace("eat", demonFood, cap);

  return heldOrganSize(demonFood) < cap - reserved - myFullness();
}

function needDemonBooze(): boolean {
  if (in_amw() || !demonBooze.some((it) => auto_canDrink(it))) return false;

  const cap = Math.max(inebrietyLimit(), isActuallyEd() ? 5 : 14);
  const reserved = reservedOrganSpace("drink", demonBooze, cap);

  return (
    heldOrganSize(demonBooze) < cap - reserved - Math.min(cap, myInebriety())
  );
}

const killProgressZones = $locations`The Battlefield (Frat Uniform), The Battlefield (Hippy Uniform), The Defiled Alcove, The Defiled Cranny, The Defiled Niche, The Defiled Nook, The Black Forest, Oil Peak, A-Boo Peak, The Themthar Hills`;

function replacesWantedMonster(bits: string, loc: Location): boolean {
  // Demons don't replace an unnatural monster as per Discord
  if (get("tscend_nextEncounter") !== $monster.none) return false;

  const replaced = hellsBellsDemonReplacement(loc, bits);

  // Demon can't replace banished monsters
  if (replaced === $monster.none || isBanished(replaced)) return false;

  return killProgressZones.includes(loc) || monsterWants(replaced).length > 0;
}

// Check if the demons are going to replace a wanted monster
function demonTakesWantedFight(loc: Location): boolean {
  return (
    currentTune().demon !== "nodemon" && replacesWantedMonster(bellState(), loc)
  );
}

function chooseTune(loc: Location): BellTune {
  const preferred: BellBonus = preferredBonus();

  // It doesn't really matter what we set it to, but we can't fight anymore demons
  if (auto_bellDemonsRemaining() <= 0) {
    return { bonus: preferred, demon: currentTune().demon };
  }

  const fallback: BellBonus[] = [
    preferred,
    mainstatBonus(),
    "stats",
    "familiar",
    "meat",
  ];
  // If we can't source a good bell bonus here
  const harmlessBonus = fallback.find(
    (bonus) => !replacesWantedMonster(bellBonuses[bonus], loc),
  );

  if (harmlessBonus === undefined) return silence;
  // A refraction-like
  if (auto_wantedDropMonsters(loc).length > 0) {
    return { bonus: harmlessBonus, demon: "collector" };
  }
  if (needDemonFood()) return { bonus: harmlessBonus, demon: "abdominous" };
  if (auto_hellsBellsFreeFightsRemaining() > 0) {
    return { bonus: harmlessBonus, demon: "vibrating" };
  }
  if (needDemonBooze()) return { bonus: harmlessBonus, demon: "boozehound" };
  if (!outfitPieces("Hellish Leathers").some(possessEquipment)) {
    return { bonus: harmlessBonus, demon: "overdressed" };
  }
  // A last resort, farm up sunglasses if we don't own a case. I'm not really thinking hard.
  if (
    !possessEquipment($item`black sunglasses`) &&
    itemAmount($item`black sunglasses case`) === 0
  ) {
    return { bonus: harmlessBonus, demon: "attentive" };
  }

  return { bonus: harmlessBonus, demon: "boozehound" };
}

export function auto_hellsBellsPreAdventure(loc: Location): void {
  if (!auto_haveHellsBells()) return;

  // If not on cooldown, attempt to tune (or be happy with current tune)
  if (!bellsOnCooldown() && auto_tuneHellsBells(chooseTune(loc))) return;

  // Only silencing is allowed during the cooldown
  if (auto_bellDemonsRemaining() > 0 && demonTakesWantedFight(loc)) {
    auto_tuneHellsBells(silence);
  }
}
