import {
  appearanceRates,
  getMonsters,
  isBanished,
  Item,
  itemAmount,
  Location,
  Monster,
  myLevel,
  myPrimestat,
  outfitPieces,
  toInt,
  totalTurnsPlayed,
  visitUrl,
} from "kolmafia";
import { $item, $items, $stat, get, set } from "libram";

import {
  auto_canDrink,
  auto_canEat,
  inebriety_left,
  stomach_left,
} from "../../auto_consume";
import { possessEquipment } from "../../auto_equipment";
import { monsterWants } from "../../engine/engine";
import { in_zootomist, zoo_hasGraftsLeft } from "../../paths/2025/zootomist";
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
  Mus: 1,
  Mys: 2,
  Mox: 3,
  Stats: 4,
  HP: 5,
  MP: 6,
  "HP/MP": 7,
  Meat: 8,
  FamExp: 9,
  PassivePhysical: 10,
  PassiveHot: 11,
  PassiveCold: 12,
  PassiveSpooky: 13,
  PassiveStench: 14,
  PassiveSleaze: 15,
} as const;

// Right three bells, same order
const bellDemons = {
  Scaler: 1,
  Free: 2,
  Refract: 3,
  Booze: 4,
  Food: 5,
  Equips: 6,
  Attentive: 7,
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
  if (value === 0) return "off";

  const bonus =
    (Object.keys(bellBonuses) as BellBonus[]).find(
      (b) => bellBonuses[b] === bonusOf(value),
    ) ?? "no";
  const demon =
    (Object.keys(bellDemons) as BellDemon[]).find(
      (d) => bellDemons[d] === demonOf(value),
    ) ?? "no";

  return `${bonus} buff, ${demon} demon (${value.toString(2).padStart(7, "0")})`;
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
      hash: md5(`hellsbells:${toInt(loc)}:${toInt(mon)}`),
    }))
    .sort((a, b) => (a.hash < b.hash ? -1 : 1))
    .map(({ mon }) => mon);
}

function mainstatBonus(): BellBonus {
  switch (myPrimestat()) {
    case $stat`Muscle`:
      return "Mus";
    case $stat`Mysticality`:
      return "Mys";
    default:
      return "Mox";
  }
}

function preferredBonus(): BellBonus {
  if (in_zootomist() && zoo_hasGraftsLeft()) return "FamExp";
  if (myLevel() < 13) return mainstatBonus();

  return "Stats";
}

function heldAmount(items: Item[]): number {
  return items.reduce((total, it) => total + itemAmount(it), 0);
}

// Some dumb logic, I cba. No energy.
function needDemonFood(): boolean {
  const steak = $item`steak Tartarus`;

  return (
    auto_canEat(steak) &&
    stomach_left() >=
      steak.fullness *
        (heldAmount($items`steak Tartarus, Sheolive bread, Discuit`) + 1)
  );
}

function needDemonBooze(): boolean {
  const booze = $item`Manhabbadon`;

  return (
    auto_canDrink(booze) &&
    inebriety_left() >=
      booze.inebriety *
        (heldAmount($items`Manhabbadon, Vesperebus, Hades Bee's Knees`) + 1)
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
  const preferred = preferredBonus();

  // Buff still works once demons run out of warm bodies
  if (auto_bellDemonsRemaining() <= 0) {
    return (bellBonuses[preferred] << 3) | demonOf(bellState());
  }

  const harmlessBonus = (
    [preferred, mainstatBonus(), "Stats", "FamExp", "Meat"] as BellBonus[]
  ).find((bonus) => !replacesWantedMonster(bellBonuses[bonus], loc));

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
