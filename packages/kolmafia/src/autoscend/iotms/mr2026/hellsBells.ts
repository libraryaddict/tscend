import {
  appearanceRates,
  closetAmount,
  fullnessLimit,
  getMonsters,
  inebrietyLimit,
  isBanished,
  Item,
  itemAmount,
  Location,
  Monster,
  myFullness,
  myInebriety,
  myLevel,
  myPrimestat,
  outfitPieces,
  totalTurnsPlayed,
  visitUrl,
} from "kolmafia";
import { $item, $items, $stat, get, set } from "libram";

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
import {
  auto_abort,
  auto_log_info,
  auto_log_warning,
} from "../../utils/auto_log";
import {
  auto_get_campground,
  auto_is_valid,
  auto_wantedDropMonsters,
  handleTracker,
} from "../../utils/auto_util";
import md5 from "../../utils/vendor/md5";

// Left four bells, leftmost bell is the highest bit
const bellBonuses = {
  "Mus Stats": 1,
  "Mys Stats": 2,
  "Mox Stats": 3,
  "All Stats": 4,
  "10 HP Regen": 5,
  "10 MP Regen": 6,
  "5 HP/MP Regen": 7,
  "10 Meat": 8,
  "1 Fam Exp": 9,
  "Passive Physical": 10,
  "Passive Hot": 11,
  "Passive Cold": 12,
  "Passive Spooky": 13,
  "Passive Stench": 14,
  "Passive Sleaze": 15,
} as const;

// Right three bells, same order
const bellDemons = {
  None: 0,
  Scaler: 1,
  Free: 2,
  Refract: 3,
  Booze: 4,
  Food: 5,
  Equips: 6,
  Attentive: 7,
} as const;

const bellDemonNames: Record<BellDemon, string> = {
  None: "None",
  Scaler: "Knife-faced",
  Free: "Vibrating",
  Refract: "collector",
  Booze: "Boozehound",
  Food: "Abdominous",
  Equips: "Overdressed",
  Attentive: "Attentive",
} as const;

type BellBonus = keyof typeof bellBonuses;
type BellDemon = keyof typeof bellDemons;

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

// Bells only change when we tune them
let cachedBellState: number | undefined;

function visitBells(): { value: number; stuck: boolean } {
  const page = visitUrl("campground.php?action=workshed");
  const match = page.match(/<div id="hb" data-value="(\d+)" data-stuck="(\d)"/);

  if (match === null) {
    auto_abort("Failed to read the hells bell carols from the workshed.");
  }

  cachedBellState = parseInt(match[1]);

  return { value: cachedBellState, stuck: match[2] === "1" };
}

function leaveBells(): void {
  visitUrl("choice.php?pwd&whichchoice=1643&option=2");
}

function describeBells(value: number): string {
  if (value === 0) return "Silence";

  const bonus =
    (Object.keys(bellBonuses) as BellBonus[]).find(
      (b) => bellBonuses[b] === bonusOf(value),
    ) ?? "no";
  const demon: BellDemon =
    (Object.keys(bellDemons) as BellDemon[]).find(
      (d) => bellDemons[d] === demonOf(value),
    ) ?? "None";

  return `${bonus}, ${bellDemonNames[demon]} demon (${demon})`;
}

function bellState(): number {
  if (cachedBellState !== undefined) return cachedBellState;

  const { value } = visitBells();
  leaveBells();

  return value;
}

function auto_tuneHellsBells(desiredState: number): void {
  if (cachedBellState === desiredState) return;

  let bells = visitBells();

  if (bells.value === desiredState) {
    leaveBells();
    return;
  }

  auto_log_info(
    `Orchestrating the Hell's Bell Choir from ${describeBells(bells.value)} to ${describeBells(desiredState)}.`,
  );

  // Silencing works while stuck
  if (!bells.stuck || desiredState === 0) {
    visitUrl(`choice.php?pwd&whichchoice=1643&option=1&bells=${desiredState}`);
    bells = visitBells();
  }

  leaveBells();

  if (bells.value === desiredState) {
    // Silencing doesn't start the cooldown
    if (desiredState !== 0) {
      set("tscend_hellsBellsLastTuned", totalTurnsPlayed());
    }
    handleTracker({
      tracker: "iotmsUsed",
      iotm: $item`Hell's Bell Choir`,
      detail: describeBells(desiredState),
    });
    auto_log_info(
      `Retuned the Hell's Bell Choir to ${describeBells(desiredState)}.`,
    );
    return;
  }

  if (bells.stuck) {
    const turnsSinceTuned =
      totalTurnsPlayed() - get("tscend_hellsBellsLastTuned");

    // Page doesn't show the turns left on the cooldown
    set("tscend_hellsBellsLastTuned", totalTurnsPlayed());
    auto_log_warning(
      `Failed to retune the Hell's Bell Choir, it's stuck on ${describeBells(bells.value)} ${turnsSinceTuned} turns after the last attempt. Trying again in 30 turns.`,
    );
    return;
  }

  auto_abort(
    `Failed to retune the Hell's Bell Choir, wanted ${describeBells(desiredState)} but got ${describeBells(bells.value)}.`,
  );
}

// The odd md5 hash logic, gotta love Claude.
function replaceableMonsters(loc: Location): Monster[] {
  const rates = appearanceRates(loc);
  // What mafia stores it at
  const banishedRate = -3;
  // We're getting all the eligable monsters for this location, including the banished
  return getMonsters(loc)
    .filter(
      (mon) =>
        !mon.attributes.split(" ").includes("SUPERLIKELY") &&
        (rates[mon.toString()] > 0 || rates[mon.toString()] === banishedRate),
    )
    .map((mon) => ({
      mon,
      hash: md5(`hellsbells:${loc.id}:${mon.id}`),
    }))
    .sort((a, b) => (a.hash < b.hash ? -1 : 1))
    .map(({ mon }) => mon);
}

function mainstatBonus(): BellBonus {
  switch (myPrimestat()) {
    case $stat`Muscle`:
      return "Mus Stats";
    case $stat`Mysticality`:
      return "Mys Stats";
    default:
      return "Mox Stats";
  }
}

function preferredBonus(): BellBonus {
  if (in_zootomist() && zoo_hasGraftsLeft()) return "1 Fam Exp";
  if (myLevel() < 13) return mainstatBonus();

  return "All Stats";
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

function bonusOf(state: number): number {
  return state >> 3;
}

function demonOf(state: number): number {
  return state & 7;
}

function replacesWantedMonster(bonusValue: number, loc: Location): boolean {
  const monsters = replaceableMonsters(loc);
  const replaced = monsters[bonusValue % monsters.length];

  // Demon can't replace banished monsters
  return (
    replaced !== undefined &&
    !isBanished(replaced) &&
    monsterWants(replaced).length > 0
  );
}

function tune(bonus: BellBonus, demon: BellDemon): number {
  return (bellBonuses[bonus] << 3) | bellDemons[demon];
}

// Check if the demons are going to replace a wanted monster
function demonTakesWantedFight(state: number, loc: Location): boolean {
  return demonOf(state) !== 0 && replacesWantedMonster(bonusOf(state), loc);
}

function chooseTune(loc: Location): number {
  const preferred: BellBonus = preferredBonus();

  // Buff still works once demons run out of warm bodies
  if (auto_bellDemonsRemaining() <= 0) {
    return (bellBonuses[preferred] << 3) | demonOf(bellState());
  }

  const fallback: BellBonus[] = [
    preferred,
    mainstatBonus(),
    "All Stats",
    "1 Fam Exp",
    "10 Meat",
  ];
  // If we can't source a good bell bonus here
  const harmlessBonus = fallback.find(
    (bonus) => !replacesWantedMonster(bellBonuses[bonus], loc),
  );

  if (harmlessBonus === undefined) return 0;
  // A refraction-like
  if (auto_wantedDropMonsters(loc).length > 0) {
    return tune(harmlessBonus, "Refract");
  }
  if (needDemonFood()) return tune(harmlessBonus, "Food");
  if (auto_hellsBellsFreeFightsRemaining() > 0) {
    return tune(harmlessBonus, "Free");
  }
  if (needDemonBooze()) return tune(harmlessBonus, "Booze");
  if (!outfitPieces("Hellish Leathers").some(possessEquipment)) {
    return tune(harmlessBonus, "Equips");
  }
  // A last resort, farm up sunglasses if we don't own a case. I'm not really thinking hard.
  if (
    !possessEquipment($item`black sunglasses`) &&
    itemAmount($item`black sunglasses case`) === 0
  ) {
    return tune(harmlessBonus, "Attentive");
  }

  return tune(harmlessBonus, "Booze");
}

export function auto_hellsBellsPreAdventure(loc: Location): void {
  if (!auto_haveHellsBells()) return;

  if (!bellsOnCooldown()) {
    auto_tuneHellsBells(chooseTune(loc));
    return;
  }

  // Only silencing is allowed during the cooldown
  if (
    auto_bellDemonsRemaining() > 0 &&
    demonTakesWantedFight(bellState(), loc)
  ) {
    auto_tuneHellsBells(0);
  }
}
