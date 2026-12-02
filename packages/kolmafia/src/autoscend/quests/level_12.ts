import {
  availableAmount,
  buyPrice,
  cliExecute,
  closetAmount,
  Coinmaster,
  council,
  create,
  equip,
  equippedAmount,
  Familiar,
  haveEffect,
  haveEquipped,
  haveSkill,
  hiddenTempleUnlocked,
  inebrietyLimit,
  inHardcore,
  isUnrestricted,
  Item,
  itemAmount,
  itemDropModifier,
  lastMonster,
  Location,
  meatDropModifier,
  Monster,
  monsterLevelAdjustment,
  mpCost,
  myAscensions,
  myBuffedstat,
  myDaycount,
  myFamiliar,
  myInebriety,
  myLevel,
  myMeat,
  myMp,
  npcPrice,
  outfit,
  sell,
  takeCloset,
  use,
  useFamiliar,
  useSkill,
  visitUrl,
} from "kolmafia";
import {
  $coinmaster,
  $effect,
  $familiar,
  $item,
  $items,
  $location,
  $locations,
  $modifier,
  $modifiers,
  $monster,
  $skill,
  $slot,
  $stat,
  get,
  have,
  set,
} from "libram";

import { auto_unreservedAdvRemaining, resetState } from "../../autoscend";
import {
  AprilingBand,
  ArchSpade,
  AugustScepter,
  AutoClan,
  AutoSongBoom,
  AutoSourceTerminal,
  Autumnaton,
  BackupCamera,
  BatWings,
  Bjorn,
  CandyCane,
  CargoShorts,
  Catalog2002,
  ChateauMantegna,
  Eagle,
  FireExtinguisher,
  GreyGoose,
  JanuaryTote,
  Kramco,
  NeverendingParty,
  PastaWand,
  PayPhone,
  Peridot,
  SealClubbingClub,
  TimeSpinner,
  VotingBooth,
} from "../../types";
import {
  autoEquipToSlot,
  autoForceEquip$3,
  autoForceEquipAll,
  autoOutfit,
  equipMaximizedGear,
  possessEquipment,
  possessOutfit,
  simMaximizeWith,
  simValue,
} from "../auto_equipment";
import {
  highestScalingZone,
  isAboutToPowerlevel,
  LX_freeCombats,
} from "../auto_powerlevel";
import {
  provideFamExp$2,
  provideItem$2,
  provideMeat$1,
  providePlusCombat,
} from "../auto_providers";
import { zone_available, zone_isAvailable } from "../auto_zone";
import { auto_JunkyardCombatHandler } from "../combat/paths/auto_combat_quest";
import {
  auto_copierFightsLeft,
  auto_copiesObtainable,
  auto_wandererFightsLeft,
} from "../combat/wanderers/copier";
import { QuestTask, runQuestTask, runTaskChain } from "../engine/engine";
import { registerQuestTask } from "../engine/registry";
import {
  autoAdv,
  autoAdvBypass,
  autoLuckyAdv,
} from "../executors/auto_adventure";
import {
  acquireHermitItem,
  auto_buyUpTo,
  canPull,
  pullXWhenHaveY,
  pulverizeThing,
} from "../helpers/auto_acquire";
import { buffMaintain$2 } from "../helpers/auto_buff";
import {
  auto_have_familiar,
  canChangeFamiliar,
  canChangeToFamiliar,
  handleFamiliar,
  handleFamiliar$1,
  isAttackFamiliar,
  lookupFamiliarDatafile,
} from "../helpers/auto_familiar";
import {
  acquireHP,
  restoreMpBeforeBigFight,
  uneffect,
} from "../helpers/auto_restore";
import { in_bhy } from "../paths/2011/bees_hate_you";
import { in_wotsf } from "../paths/2011/way_of_the_surprising_fist";
import { in_zombieSlayer } from "../paths/2012/zombie_slayer";
import { in_heavyrains } from "../paths/2014/heavy_rains";
import {
  ed_DelayNC$1,
  edAcquireHP,
  isActuallyEd,
} from "../paths/2015/actually_ed_the_undying";
import { in_gnoob } from "../paths/2017/gelatinous_noob";
import { in_lar } from "../paths/2017/live_ascend_repeat";
import { in_disguises } from "../paths/2018/disguises_delimit";
import { in_glover } from "../paths/2018/g_lover";
import {
  in_pokefam,
  L12_pokefam_clearBattlefield,
} from "../paths/2018/pocket_familiars";
import {
  bat_formMist,
  bat_wantHowl,
  in_darkGyffte,
} from "../paths/2019/dark_gyffte";
import {
  in_koe,
  L12_koe_clearBattlefield,
  L12_koe_finalizeWar,
} from "../paths/2019/kingdom_of_exploathing";
import { in_tcrs } from "../paths/2019/two_crazy_random_summer";
import { wildfire_warboss_check } from "../paths/2021/wildfire";
import { robot_delay } from "../paths/2021/you_robot";
import { in_aosol } from "../paths/2023/avatar_of_shadows_over_loathing";
import { in_lol } from "../paths/2023/legacy_of_loathing";
import { in_avantGuard } from "../paths/2024/avant_guard";
import { in_iluh } from "../paths/2024/i_love_u_hate";
import {
  in_wereprof,
  is_professor,
  is_werewolf,
} from "../paths/2024/wereprofessor";
import { in_amw } from "../paths/2026/adventurer_meats_world";
import { inAftercore } from "../paths/casual";
import {
  auto_abort,
  auto_log_error,
  auto_log_info,
  auto_log_warning,
} from "../utils/auto_log";
import {
  adjustForReplaceIfPossible,
  adjustForYellowRayIfPossible,
  auto_combatModCap,
  auto_dayIsEnding,
  auto_forceNextCombat$1,
  auto_forceNextNoncombatIfWorthIt,
  auto_get_campground,
  auto_have_skill,
  auto_haveQueuedForcedCombat,
  auto_is_valid,
  auto_is_valid$3,
  auto_shouldDelayForForcedNonCombat,
  auto_totalEffectWishesAvailable,
  canSummonMonster,
  canYellowRay,
  cloversAvailable,
  handleTracker,
  internalQuestStatus,
  prepareYellowRayNextCombat,
  remainingNCForcesToday,
  summonMonster,
  wrap_item,
} from "../utils/auto_util";
import { maximizer } from "../utils/maximizer";
import { LX_islandAccess } from "./level_any";

let $_auto_chaosButterflyFightEstimate: number | undefined;

//###########################################
/*
Below are relevant locations for the war.
war not started or finished with this side undefeated:
[Frat House]
[The Orcish Frat House (In Disguise)]	//r26631 changed from [Frat House In Disguise]
[Hippy Camp]
[The Hippy Camp (In Disguise)]	//r26631 changed from [Hippy Camp In Disguise]
War started:
[Wartime Frat House]
[Wartime Frat House (Hippy Disguise)]
[Wartime Hippy Camp]
[Wartime Hippy Camp (Frat Disguise)]
War finished & side defeated:
[The Orcish Frat House (Bombed Back to the Stone Age)]
[The Hippy Camp (Bombed Back to the Stone Age)]
*/
//###########################################
class WarPlan {
  constructor(
    public doArena: boolean = false,
    public doJunkyard: boolean = false,
    public doLighthouse: boolean = false,
    public doOrchard: boolean = false,
    public doNuns: boolean = false,
    public doFarm: boolean = false,
  ) {}
}
export function auto_warSide(): "hippy" | "fratboy" {
  //returns the side you are fighting for in the form of a string.
  //this is used to check checking mafia's sidequest tracking, as they use these string values to indicate which side completed which quest.
  if (get("tscend_hippyInstead", false)) {
    return "hippy";
  } else {
    return "fratboy";
  }
}

function auto_warSideQuestsDone(): number {
  //counts how many sidequests you have completed for the side for which you are fighting in the war.
  return Object.values(auto_warSideQuestsState()).filter((done) => done).length;
}

function auto_warSideQuestsState(): WarPlan {
  // Returns a record indicating current completion state of the war sidequests.

  const side: "hippy" | "fratboy" = auto_warSide();
  const ret: WarPlan = new WarPlan();
  ret.doArena = get("sidequestArenaCompleted") === side;
  ret.doJunkyard = get("sidequestJunkyardCompleted") === side;
  ret.doLighthouse = get("sidequestLighthouseCompleted") === side;
  ret.doOrchard = get("sidequestOrchardCompleted") === side;
  ret.doNuns = get("sidequestNunsCompleted") === side;
  ret.doFarm = get("sidequestFarmCompleted") === side;
  return ret;
}

export function auto_warEnemiesRemaining(): number {
  // Returns the number of enemies left to defeat in the fratboy-hippy war.

  let enemiesRemaining: number;
  if (auto_warSide() === "hippy") {
    enemiesRemaining = 1000 - get("fratboysDefeated");
  } else {
    enemiesRemaining = 1000 - get("hippiesDefeated");
  }
  return Math.max(enemiesRemaining, 0);
}

export function auto_warKillsPerBattle(): number {
  // returns how many enemies you will kill per battle at hippy-fratboy war at your current number of sidequests done.
  return auto_warKillsPerBattle$1(auto_warSideQuestsDone());
}

function warBonusKills(): number {
  // Avatar of Sneaky Pete has a motorbike mod that gives +3 kills/battle.
  //License to Adventure Path specific check
  //TODO add it. it deals +3 kills per battle
  return get("peteMotorbikeCowling") === "Rocket Launcher" ? 3 : 0;
}

function auto_warKillsPerBattle$1(sidequests: number): number {
  // returns how many enemies you will kill per battle at hippy-fratboy war at a specified number of sidequests done.
  return 2 ** sidequests + warBonusKills();
}

function auto_estimatedAdventuresForChaosButterfly(): number {
  // Returns an ESTIMATE of how many adventures it will take to acquire a chaos butterfly.

  if (get("chaosButterflyThrown") || itemAmount($item`chaos butterfly`) > 0) {
    return 0;
  }
  if (canPull($item`chaos butterfly`)) {
    return 0;
  }
  if (
    !isUnrestricted($item`chaos butterfly`) ||
    !zone_available(
      $location`The Castle in the Clouds in the Sky (Ground Floor)`,
    )
  ) {
    return 999;
  }
  // 4 enemies in [The Castle in the Clouds in the Sky (Ground Floor)] ~25% chance to encounter the one we want.
  // roughly estimate 4 turns per possibility giant encounter. at base drop this means ~20 adv needed.
  const expected_turns_until_fight: number = 4;
  if (canYellowRay()) {
    return expected_turns_until_fight;
  }

  // the maximizer sim is too slow to repeat on every war plan evaluation
  if ($_auto_chaosButterflyFightEstimate === undefined) {
    simMaximizeWith(
      (m) => m.weight($modifier`Item Drop`, 20),
      $location`The Castle in the Clouds in the Sky (Ground Floor)`,
    );
    const itemDropMulti: number = 1 + simValue($modifier`Item Drop`) / 100;
    const butterfly_drop_rate: number = 0.2;
    const expected_fights_until_drop: number = Math.max(
      1.0,
      1.0 / (itemDropMulti * butterfly_drop_rate),
    );
    $_auto_chaosButterflyFightEstimate = Math.ceil(
      expected_turns_until_fight * expected_fights_until_drop,
    );
    auto_log_info(
      `I estimate it will take ${$_auto_chaosButterflyFightEstimate} fights for a chaos butterfly to drop.`,
      "green",
    );
  }

  return $_auto_chaosButterflyFightEstimate;
}

function auto_estimatedAdventuresForDooksWithoutButterfly(): number {
  //TODO account for having done free fights in those zones
  return (
    40 -
    $location`McMillicancuddy's Barn`.turnsSpent -
    $location`McMillicancuddy's Pond`.turnsSpent -
    $location`McMillicancuddy's Back 40`.turnsSpent -
    $location`McMillicancuddy's Other Back 40`.turnsSpent
  );
}

function auto_canUseChaosButterfly(): boolean {
  //these paths cannot use butterfly
  return !(in_bhy() || in_pokefam() || in_glover());
}

function auto_estimatedAdventuresForDooks(): number {
  // TODO This ducks situation can be sped up, it currently 'randomly' fails a timings check due to the time it takes to calculate.
  let advCost_1: number = auto_estimatedAdventuresForDooksWithoutButterfly();
  if (!auto_canUseChaosButterfly()) {
    return advCost_1;
  }
  //chaos butterfly calculations
  const advToGetCB: number = auto_estimatedAdventuresForChaosButterfly();
  if (get("chaosButterflyThrown") || itemAmount($item`chaos butterfly`) > 0) {
    advCost_1 -= 15;
  } else if (advToGetCB < 15) {
    advCost_1 = advCost_1 - 15 + advToGetCB;
  }

  return advCost_1;
}

const warPlanQuests: (keyof WarPlan)[] = [
  "doArena",
  "doJunkyard",
  "doLighthouse",
  "doOrchard",
  "doNuns",
  "doFarm",
];

function warQuestBit(quest: keyof WarPlan, side: "hippy" | "fratboy"): number {
  const index: number = warPlanQuests.indexOf(quest);
  return 1 << (side === "fratboy" ? index : 5 - index);
}

function bitmask_from_warplan(
  plan: WarPlan,
  side: "hippy" | "fratboy" = auto_warSide(),
): number {
  let bitmask: number = 0;
  for (const quest of warPlanQuests) {
    if (plan[quest]) {
      bitmask |= warQuestBit(quest, side);
    }
  }
  return bitmask;
}

const warQuestAdvCosts: Record<keyof WarPlan, number> = {
  doArena: 0, //Arena actual cost is 0 adventures... unless you mess it up. TODO: check if messed up.
  doJunkyard: 10, //placeholder estimate. TODO actual math
  doLighthouse: 10, //placeholder estimate. TODO actual math
  doOrchard: 10, //placeholder estimate. TODO actual math
  doNuns: 20, //placeholder estimate. TODO actual math
  doFarm: 0,
};

type WarPlanOption = {
  mask: number;
  cost: number;
  quests: number;
  farm: boolean;
};

let warPlanOptionsCache: { key: string; options: WarPlanOption[] } | undefined;

function warPlanOptions(
  done: WarPlan,
  optional: (keyof WarPlan)[],
  side: "hippy" | "fratboy",
  bonusKills: number,
  remaining: number,
): WarPlanOption[] {
  const doneBits: number = bitmask_from_warplan(done, side);
  const key = `${doneBits} ${optional.join()} ${side} ${bonusKills} ${remaining}`;
  if (warPlanOptionsCache?.key === key) {
    return warPlanOptionsCache.options;
  }

  const bits: number[] = optional.map((quest) => warQuestBit(quest, side));
  const farmIndex: number = optional.indexOf("doFarm");
  const options: WarPlanOption[] = [];
  for (let mask: number = 0; mask < 1 << optional.length; mask++) {
    let warBits: number = doneBits;
    let cost: number = 0;
    let quests: number = 0;
    for (let i: number = 0; i < optional.length; i++) {
      if (mask & (1 << i)) {
        warBits |= bits[i];
        cost += warQuestAdvCosts[optional[i]];
        quests++;
      }
    }
    cost += __auto_warTotalBattles(warBits, remaining, bonusKills);
    options.push({
      mask,
      cost,
      quests,
      farm: farmIndex >= 0 && (mask & (1 << farmIndex)) !== 0,
    });
  }
  warPlanOptionsCache = { key, options };
  return options;
}

export function auto_bestWarPlan(): WarPlan {
  if (in_koe()) {
    const do_nothing: WarPlan = new WarPlan();
    return do_nothing;
  }
  //if a sidequest is done already then consider it as planned.
  const retval: WarPlan = auto_warSideQuestsState();
  //Path specific blocks where a sidequest is not possible or really bad.
  let considerArena: boolean = true;
  let considerJunkyard: boolean = true;
  const considerLighthouse: boolean = true;
  let considerOrchard: boolean = true;
  let considerNuns: boolean = true;
  const considerFarm: boolean = !get("tscend_skipL12Farm", false);

  if (in_bhy() || in_pokefam()) {
    considerArena = false;
    considerJunkyard = false;
  } else if (in_wotsf()) {
    considerNuns = false;
  } else if (in_tcrs()) {
    considerNuns = false;
    considerOrchard = false;
  } else if (in_glover()) {
    considerArena = false;
  }
  if (get("tscend_skipNuns", false)) {
    considerNuns = false;
  }
  if (get("tscend_ignoreFlyer", false)) {
    considerArena = false;
  }
  const consider: Record<keyof WarPlan, boolean> = {
    doArena: considerArena,
    doJunkyard: considerJunkyard,
    doLighthouse: considerLighthouse,
    doOrchard: considerOrchard,
    doNuns: considerNuns,
    doFarm: considerFarm,
  };
  const farmCostHigh: number =
    auto_estimatedAdventuresForDooksWithoutButterfly();
  const farmCostLow: number = auto_canUseChaosButterfly()
    ? farmCostHigh - 15
    : farmCostHigh;

  const side = auto_warSide();
  const bonusKills: number = warBonusKills();
  const remaining: number = auto_warEnemiesRemaining();
  const optional = warPlanQuests.filter(
    (quest) => consider[quest] && !retval[quest],
  );
  const options = warPlanOptions(retval, optional, side, bonusKills, remaining);

  // ties go to the plan with fewer sidequests
  const pickBest = (farmCost: number) => {
    let best = options[0];
    let bestCost: number = best.cost;
    for (const option of options) {
      const cost: number = option.cost + (option.farm ? farmCost : 0);
      if (
        cost < bestCost ||
        (cost === bestCost && option.quests < best.quests)
      ) {
        best = option;
        bestCost = cost;
      }
    }
    return best;
  };

  // the real farm cost is between low and high, so the chaos butterfly estimate
  // only runs when the two ends pick different plans
  let best = pickBest(farmCostHigh);
  if (best !== pickBest(farmCostLow)) {
    best = pickBest(auto_estimatedAdventuresForDooks());
  }

  const plan: WarPlan = { ...retval };
  optional.forEach((quest, i) => {
    if (best.mask & (1 << i)) {
      plan[quest] = true;
    }
  });
  return plan;
}

// enemies left when the 4th, 5th and 6th sidequests open up, then the end of the war
const warStageEnds: number[] = [1000 - 64, 1000 - 192, 1000 - 458, 0];

function __auto_warTotalBattles(
  plan: number,
  remaining: number,
  bonusKills: number,
): number {
  // Prefer to use the version of this function that uses a WarPlan.
  // This is not meant to be used externally.
  // |plan| is a 6-bit bitmask where the lowest bit is a 1
  // if we finish the first quest, etc.
  // E.g. 39 is (32+0+0+4+2+1), meaning we are planning
  // to finish quests 1, 2, 3, 6.

  let total_battles: number = 0;
  // 3 quests are accessible simultaneously.
  let completed_quests: number =
    (plan & 1) + ((plan >> 1) & 1) + ((plan >> 2) & 1);
  for (let stage: number = 0; stage < warStageEnds.length; stage++) {
    // Mark newly accessible quest completed, fight until next quest is available.
    if (stage > 0) {
      completed_quests += (plan >> (stage + 2)) & 1;
    }
    const kills_per_battle: number = 2 ** completed_quests + bonusKills;
    const to_kill: number = Math.max(0, remaining - warStageEnds[stage]);
    const battles: number = Math.ceil(to_kill / kills_per_battle);

    total_battles += battles;
    remaining -= battles * kills_per_battle;
  }

  return total_battles;
}

function auto_warTotalBattles(
  plan: WarPlan,
  remaining: number = auto_warEnemiesRemaining(),
): number {
  return __auto_warTotalBattles(
    bitmask_from_warplan(plan),
    remaining,
    warBonusKills(),
  );
}

function warOutfitParts(side: "hippy" | "fratboy" = auto_warSide()): Item[] {
  return side === "hippy"
    ? $items`reinforced beaded headband, bullet-proof corduroys, round purple sunglasses`
    : $items`beer helmet, distressed denim pants, bejeweled pledge pin`;
}

function wearFatigues(side: "hippy" | "fratboy"): void {
  const parts: Item[] = warOutfitParts(side);
  if (parts.every((it) => haveEquipped(it))) {
    return;
  }
  if (in_wereprof()) {
    //outfit() can't dress a professor
    for (const it of parts) {
      if (!haveEquipped(it)) {
        equip(it);
      }
    }
  } else {
    outfit(side === "hippy" ? "War Hippy Fatigues" : "Frat Warrior Fatigues");
  }
}

const dimeSpoilsSellAll = $items`PADL Phone, red class ring, blue class ring, white class ring`;
const dimeSpoilsSpares = $items`beer helmet, distressed denim pants, bejeweled pledge pin`;
const dimeSpoilsEdOnly = $items`kick-ass kicks, perforated battle paddle, bottle opener belt buckle, keg shield, giant foam finger, war tongs, energy drink IV, Elmley shades, beer bong`;
const quarterSpoilsSellAll = $items`pink clay bead, purple clay bead, green clay bead, communications windchimes`;
const quarterSpoilsSpares = $items`bullet-proof corduroys, round purple sunglasses, reinforced beaded headband`;
const quarterSpoilsEdOnly = $items`hippy protest button, Lockenstock™ sandals, didgeridooka, wicker shield, oversized pipe, fire poi, Gaia beads, hippy medical kit, flowing hippy skirt, round green sunglasses`;

function warSpoils(
  sellAll: Item[],
  sellSpares: Item[],
  edOnly: Item[],
): Map<Item, number> {
  const spoils: Map<Item, number> = new Map();
  for (const it of isActuallyEd() ? [...sellAll, ...edOnly] : sellAll) {
    if (itemAmount(it) > 0) {
      spoils.set(it, itemAmount(it));
    }
  }
  for (const it of sellSpares) {
    if (itemAmount(it) > 1) {
      spoils.set(it, itemAmount(it) - 1);
    }
  }
  return spoils;
}

/**
 * Figures out if we need to farm some drops for the inevitable shadow fight (in most paths)
 */
export function shouldFarmBattlefieldDrops(): boolean {
  // If we are not halfway through the battlefield yet, dw about it
  if (auto_warEnemiesRemaining() > 500) {
    return false;
  }

  const hippySide: boolean = get("tscend_hippyInstead", false);
  const coinmaster: Coinmaster = hippySide
    ? $coinmaster`Dimemaster`
    : $coinmaster`Quartersmaster`;
  const spoils: Map<Item, number> = hippySide
    ? warSpoils(dimeSpoilsSellAll, dimeSpoilsSpares, dimeSpoilsEdOnly)
    : warSpoils(quarterSpoilsSellAll, quarterSpoilsSpares, quarterSpoilsEdOnly);

  let tokens: number = coinmaster.availableTokens;
  for (const [it, amount] of spoils) {
    tokens += buyPrice(coinmaster, it) * amount;
  }

  const healingItems: number =
    itemAmount($item`gauze garter`) + itemAmount($item`filthy poultice`);
  return healingItems + Math.floor(tokens / 2) < 5;
}

export function equipWarOutfit(): void {
  equipWarOutfit$1(true);
}

// releases the slots equipWarOutfit() locked, for when we end up doing something else
function unlockWarOutfit(): void {
  for (const it of warOutfitParts()) {
    maximizer.cancelEquip(it);
  }
}

function equipWarOutfit$1(lock: boolean): void {
  //equip the war outfit suitable for your side of the war. due to problem with maximizer we use autoForceEquip
  //lock means we want to lock the maximizer slots in question for the rest of the current loop (aka the next autoAdv).
  //sometimes we wear the outfit. visit url. fail and want to continue on to do another quest instead of aborting or returning true.
  //in such cases we want lock to be false

  const parts: Item[] = warOutfitParts();
  for (const it of parts) {
    if (itemAmount(it) === 0 && equippedAmount(it) === 0) {
      if (closetAmount(it) > 0) {
        takeCloset(1, it);
      } else {
        auto_abort(
          `I mysteriously do not have [${it}] which is needed for the war outfit`,
        );
      }
    }
    if (!lock) {
      equip(it);
    }
  }
  if (lock) {
    autoForceEquipAll(parts);
  }
}

export function haveWarOutfit(canWear: boolean = false): boolean {
  if (!get("tscend_hippyInstead", false)) {
    return possessOutfit("Frat Warrior Fatigues", canWear);
  } else {
    return possessOutfit("War Hippy Fatigues", canWear);
  }
  return true;
}

export function warAdventure(): boolean {
  if (
    auto_have_familiar($familiar`Space Jellyfish`) &&
    get("_spaceJellyfishDrops") < 3
  ) {
    handleFamiliar$1($familiar`Space Jellyfish`);
  }

  if (!get("tscend_hippyInstead", false)) {
    //Commented out until Green smoke bomb support is added
    if (auto_warEnemiesRemaining() <= 600 && GreyGoose.haveGreyGoose()) {
      auto_log_info(
        "Bringing the Grey Goose to emit some drones at a GrOPs hopefully.",
      );
      handleFamiliar$1($familiar`Grey Goose`);
    }
    if (!autoAdv($location`The Battlefield (Frat Uniform)`)) {
      set("hippiesDefeated", get("hippiesDefeated") + 1);
      visitUrl("island.php");
    }
  } else {
    if (!autoAdv($location`The Battlefield (Hippy Uniform)`)) {
      set("fratboysDefeated", get("fratboysDefeated") + 1);
      visitUrl("island.php");
    }
  }
  return true;
}

function L12_getOutfitDo(): boolean {
  //heavy rains softcore pull handling
  if (!inHardcore() && in_heavyrains()) {
    // tscend_warhippyspy indicates rainman was already used to copy a war hippy spy in heavy rains. if it failed to YR pull missing items
    if (
      get("tscend_warhippyspy") === "done" &&
      get("tscend_hippyInstead", false)
    ) {
      pullXWhenHaveY($item`reinforced beaded headband`, 0);
      pullXWhenHaveY($item`round purple sunglasses`, 0);
      pullXWhenHaveY($item`bullet-proof corduroys`, 0);
    }
    // tscend_orcishfratboyspy indicates rainman was already used to copy an orcish frat boy in heavy rains. if it failed to YR pull missing items
    if (
      get("tscend_orcishfratboyspy") === "done" &&
      !get("tscend_hippyInstead", false)
    ) {
      pullXWhenHaveY($item`beer helmet`, 0);
      pullXWhenHaveY($item`bejeweled pledge pin`, 0);
      pullXWhenHaveY($item`distressed denim pants`, 0);
    }
  }
  //softcore pull handling for all other paths. Can't pull gear in LoL
  if (!inHardcore() && !in_heavyrains() && !in_lol()) {
    if (get("tscend_hippyInstead", false)) {
      pullXWhenHaveY($item`reinforced beaded headband`, 0);
      pullXWhenHaveY($item`round purple sunglasses`, 0);
      pullXWhenHaveY($item`bullet-proof corduroys`, 0);
    } else {
      pullXWhenHaveY($item`beer helmet`, 0);
      pullXWhenHaveY($item`bejeweled pledge pin`, 0);
      pullXWhenHaveY($item`distressed denim pants`, 0);
    }
  }
  // if you have war outfit now then you just pulled it. so this time we return true as something changed
  if (haveWarOutfit()) {
    return true;
  }
  // if you reached this point you are either in hardcore or are in softcore but ran out of pulls
  // if really in softcore and out of pulls then returning false here lets you skip it until tomorrow
  if (!inHardcore() && !in_lol()) {
    return false;
  }
  // if outfit could not be pulled and have a [Filthy Hippy Disguise] outfit then wear it and adventure in Frat House to get war outfit
  if (auto_warSide() === "fratboy" && possessOutfit("Filthy Hippy Disguise")) {
    autoOutfit("Filthy Hippy Disguise");
    return autoAdv($location`Wartime Frat House (Hippy Disguise)`);
  }
  // if outfit could not be pulled and have a [Frat Boy Ensemble] outfit then wear it and adventure in Hippy Camp to get war outfit
  if (auto_warSide() === "hippy" && possessOutfit("Frat Boy Ensemble")) {
    autoOutfit("Frat Boy Ensemble");
    return autoAdv($location`Wartime Hippy Camp (Frat Disguise)`);
  }

  return L12_preOutfit();
}

export const L12_getOutfitTask: QuestTask = registerQuestTask({
  name: "L12_getOutfit",
  completed: () => internalQuestStatus("questL12War") > 0 || haveWarOutfit(),
  // if you already have the war outfit we don't need to do anything now
  ready: () => internalQuestStatus("questL12War") === 0,
  do: L12_getOutfitDo,
  desiredEncounters: () => [
    {
      monster: get("tscend_hippyInstead")
        ? $monster`War Hippy Spy`
        : $monster`Orcish Frat Boy Spy`,
      needAmount: haveWarOutfit() ? 0 : 1,
    },
  ],
});

function L12_preOutfitDo(): boolean {
  // if siding with frat and already own [Filthy Hippy Disguise] outfit needed to get the frat boy war outfit
  if (
    !get("tscend_hippyInstead", false) &&
    possessOutfit("Filthy Hippy Disguise")
  ) {
    return false;
  }
  // if siding with hippies and already own [Frat Boy Ensemble] outfit needed to get the hippy war outfit
  if (get("tscend_hippyInstead", false) && possessOutfit("Frat Boy Ensemble")) {
    return false;
  }

  if (isActuallyEd()) {
    if (!canYellowRay() && myLevel() < 12) {
      return false;
    }
  }

  if (
    haveSkill($skill`Calculate the Universe`) &&
    myDaycount() === 1 &&
    get("_universeCalculated") < Math.min(3, get("skillLevel144"))
  ) {
    return false;
  }
  //use a summon if we can guarentee outfit drops via yellow ray
  if (canSummonMonster($monster`Orcish Frat Boy Spy`) && canYellowRay()) {
    let summonTarget: Monster = $monster`War Hippy Spy`;
    if (!get("tscend_hippyInstead", false)) {
      summonTarget = $monster`Orcish Frat Boy Spy`;
    }
    auto_log_info(
      `Trying to summon a ${summonTarget}, which we will yellow ray for war outfit.`,
    );
    adjustForYellowRayIfPossible(summonTarget);
    return summonMonster(summonTarget);
  }

  if (in_gnoob() && auto_have_familiar($familiar`Robortender`)) {
    if (
      !haveSkill($skill`Ink Gland`) &&
      itemAmount($item`shot of granola liqueur`) === 0
    ) {
      handleFamiliar$1($familiar`Robortender`);
    }
  }

  let adventure_status: boolean;
  // fighting for fratboys, adventure in hippy camp for [filthy hippy disguise] outfit to then adventure in frat house for frat war outfit
  if (!get("tscend_hippyInstead", false)) {
    auto_log_info("Trying to acquire a filthy hippy outfit", "blue");
    if (internalQuestStatus("questL12War") === -1) {
      adventure_status = autoAdv($location`The Hippy Camp`);
    } else {
      adventure_status = autoAdv($location`Wartime Hippy Camp`);
    }
  } else {
    // fighting for hippies, adventure in orcish frat house for [Frat Boy Ensemble] outfit to then adventure in hippy camp for hippy war outfit
    auto_log_info("Trying to acquire a frat boy ensemble", "blue");
    if (internalQuestStatus("questL12War") === -1) {
      adventure_status = autoAdv($location`The Orcish Frat House`);
    } else {
      adventure_status = autoAdv($location`Wartime Frat House`);
    }
  }
  // We check the adventure status to avoid an infinite loop if we can't access any of these zones.
  if (adventure_status) {
    return true;
  } else {
    auto_log_error(
      "Please report this. L12 war pre outfit acquisition mysteriously failed... skipping",
    );
    return false;
  }
}

export const L12_preOutfitTask: QuestTask = registerQuestTask({
  name: "L12_preOutfit",
  completed: () =>
    internalQuestStatus("questL12War") > 0 ||
    haveWarOutfit() ||
    (!inHardcore() && !in_lol()),
  // in softcore you will pull the war outfit, no need to get pre outfit
  ready: () => get("lastIslandUnlock") === myAscensions() && myLevel() >= 9,
  do: L12_preOutfitDo,
  locations: () =>
    get("tscend_hippyInstead", false)
      ? [
          internalQuestStatus("questL12War") === -1
            ? $location`The Orcish Frat House`
            : $location`Wartime Frat House`,
        ]
      : [
          internalQuestStatus("questL12War") === -1
            ? $location`The Hippy Camp`
            : $location`Wartime Hippy Camp`,
        ],
  desiredEncounters: () => [
    {
      monster: get("tscend_hippyInstead")
        ? $monster`War Hippy Spy`
        : $monster`Orcish Frat Boy Spy`,
      needAmount: haveWarOutfit() ? 0 : 1,
    },
  ],
});

function L12_preOutfit(): boolean {
  return runQuestTask(L12_preOutfitTask);
}

function L12_startWarDo(): boolean {
  if (myMp() > 60 || Bjorn.considerGrimstoneGolem(true)) {
    Bjorn.handleBjornify($familiar`Grimstone Golem`);
  }

  if (
    !in_darkGyffte() &&
    myMp() > 50 &&
    haveSkill($skill`Incredible Self-Esteem`) &&
    !get("_incredibleSelfEsteemCast")
  ) {
    useSkill(1, $skill`Incredible Self-Esteem`);
  }
  // wear the appropriate war outfit based on tscend_hippyInstead
  equipWarOutfit();

  if (CandyCane.haveCCSC() && !haveSkill($skill`Comprehensive Cartography`)) {
    autoForceEquip$3($item`candy cane sword cane`);
  }
  // start the war when siding with frat boys
  if (!get("tscend_hippyInstead", false)) {
    // If we're forcing a NC and it's not ready yet
    if (auto_shouldDelayForForcedNonCombat($location`Wartime Hippy Camp`)) {
      return false;
    }

    auto_log_info("Must save the ferret!!", "blue");
    if (L12_singleNCForWarStart()) {
      auto_forceNextNoncombatIfWorthIt($location`Wartime Hippy Camp`);
      // Bail if the NC forcer isn't armed yet
      if (auto_shouldDelayForForcedNonCombat($location`Wartime Hippy Camp`)) {
        return false;
      }
    }
    autoAdv($location`Wartime Hippy Camp`);
    //if war started, accept flyer quest for fratboys.
    //this is only started here and only for frat.
    //move this to dedicated function that can start it for both sides as appropriate
    if (internalQuestStatus("questL12War") === 1) {
      visitUrl("bigisland.php?place=concert&pwd");
    }
  } else {
    // If we're forcing a NC and it's not ready yet
    if (auto_shouldDelayForForcedNonCombat($location`Wartime Frat House`)) {
      return false;
    }

    // start the war when siding with hippies
    auto_log_info("Must save the goldfish!!", "blue");
    if (L12_singleNCForWarStart()) {
      auto_forceNextNoncombatIfWorthIt($location`Wartime Frat House`);
      // Bail if the NC forcer isn't armed yet
      if (auto_shouldDelayForForcedNonCombat($location`Wartime Frat House`)) {
        return false;
      }
    }
    autoAdv($location`Wartime Frat House`);
  }

  return true;
}

export const L12_startWarTask: QuestTask = registerQuestTask({
  name: "L12_startWar",
  completed: () => internalQuestStatus("questL12War") > 0,
  ready: () =>
    !in_koe() &&
    internalQuestStatus("questL12War") === 0 &&
    haveWarOutfit(true) &&
    get("lastIslandUnlock") >= myAscensions(),
  do: L12_startWarDo,
  locations: () =>
    get("tscend_hippyInstead", false)
      ? $locations`Wartime Frat House`
      : $locations`Wartime Hippy Camp`,
  forcedNonCombats: () =>
    L12_singleNCForWarStart() ? [{ turnsRequiredForSetup: 0 }] : [],
});

function L12_startWar(): boolean {
  return runQuestTask(L12_startWarTask);
}

function L12_filthwormsDo(): boolean {
  //can fight filthworms early as fratboys so long as you do not wear a frat outfit.
  //maximizer can accidentally end up wearing the outfit and cause infinite loop.
  //might want to fight filthworms early to flyer. determining exactly when is overly complex so we are just assuming always.
  //the frat outfits are pretty weak and as such its no big loss if we don't wear it when doing it early.
  function preventFratOutfitsIfNeeded(): void {
    if (auto_warSide() === "fratboy" && get("hippiesDefeated") < 64) {
      //helmet is least useful with +40 max MP enchantment.
      if (possessOutfit("frat warrior fatigues")) {
        maximizer.exclude($item`beer helmet`);
      }
      //pants and hat are identical, randomly selected hat for exclusion
      if (possessOutfit("frat boy ensemble")) {
        maximizer.exclude($item`Orcish baseball cap`);
      }
    }
  }
  //if we can kill the queen we don't care about gland drops anymore. kill her and finish this
  if (itemAmount($item`filthworm royal guard scent gland`) > 0) {
    use(1, $item`filthworm royal guard scent gland`);
  }
  if (haveEffect($effect`Filthworm Guard Stench`) > 0) {
    auto_log_info("Finishing the orchard.", "blue");
    preventFratOutfitsIfNeeded();
    return autoAdv($location`The Filthworm Queen's Chamber`);
  }
  //if we can guarentee stealing the stench gland then no point in buffing item drop
  let glandGuaranteed: boolean = true;
  if (auto_have_skill($skill`Lash of the Cobra`) && get("_edLashCount") < 30) {
    auto_log_info("Ed will steal stench glands using [Lash of the Cobra]");
  } else if (
    get("_xoHugsUsed") < 10 &&
    canChangeToFamiliar($familiar`XO Skeleton`)
  ) {
    auto_log_info("Will steal stench glands using [XO Skeleton]");
    handleFamiliar$1($familiar`XO Skeleton`);
  } else if (Catalog2002.dousesRemaining() > 0) {
    auto_log_info("Will steal stench glands using FLUDA douse");
  } else if (BatWings.swoopsRemaining() > 0) {
    auto_log_info("Will steal stench glands using Swoop like a Bat");
  } else if (FireExtinguisher.fireExtinguisherCharges() > 10) {
    auto_log_info(
      "Will steal stench glands using polar vortex ability of [Industrial Fire Extinguisher]",
    );
  } else if (
    canYellowRay(
      //TODO add IOTM cat burglar stealing support here with another else if
      // or if we're about to yellow ray
      $monster`filthworm drone`,
    )
  ) {
    auto_log_info("We're going to yellow ray the stench glands.");
  } else if (
    ArchSpade.haveArchaeologistSpade() &&
    ArchSpade.spadeDigsRemaining() >= 3
  ) {
    auto_log_info(
      "Will dig up stench glands with Archaeologist's Spade if we don't get it in combat",
    );
  } else if (itemDropModifier() < 900.0) {
    //could not guarentee stealing. check if it should be delayed otherwise buff item drops instead
    if (
      haveEffect($effect`Everything Looks Yellow`) > 0 &&
      haveEffect($effect`Everything Looks Yellow`) <= 100
    ) {
      //yellow ray is on cooldown for now, we may be able to delay filthworms task until next yellow ray
      let delayFilthworms: boolean = false;

      if (get("questL11MacGuffin") !== "finished") {
        //level 11 quest not finished, filthworms can wait
        if (isAboutToPowerlevel()) {
          auto_log_info(
            "Proceeding with filthworms because something seems to be holding up the level 11 quest.",
          );
        } else {
          delayFilthworms = true;
        }
      } else if (auto_warSide() === "fratboy" && get("hippiesDefeated") < 64) {
        //frat side has not defeated enough hippies to reach filthworms quest
        if (get("flyeredML") >= 10000 || !isAboutToPowerlevel()) {
          //if not stalled at flyering wait for battlefield, else can wait for optimal conditions because L12_lastDitchFlyer also waits on isAboutToPowerlevel()
          delayFilthworms = true;
        }
      } else if (auto_warSide() === "hippy") {
        const quest_planned: WarPlan = auto_bestWarPlan();
        if (quest_planned.doNuns && get("sidequestNunsCompleted") === "none") {
          //can wait until nuns finished
          delayFilthworms = true;
        }
        if (
          quest_planned.doFarm &&
          get("sidequestFarmCompleted") === "none" &&
          !get("tscend_skipL12Farm", false)
        ) {
          //can wait until farm finished
          delayFilthworms = true;
        }
      }

      if (delayFilthworms) {
        auto_log_info("Delaying filthworms because Everything Looks Yellow");
        return false;
      }
    }
    // filth worm glands have 10% drop rate
    // getting here means we don't have a yellow ray, not delaying for the yr, and don't have enough +item yet
    provideItem$2(900, $location`The Feeding Chamber`, false);

    if (in_lar()) {
      equipMaximizedGear();
      if (itemDropModifier() < 400.0) {
        auto_abort(
          "Can not handle item drop amount for the Filthworms, deja vu!! Either get us to +400% and rerun or do it yourself.",
        );
      }
    }
    if (itemDropModifier() < 800.0) {
      glandGuaranteed = false;
      if (possessEquipment($item`Retrospecs`)) {
        //preadv would give a 50%item accessory a value of 2500 but when multiple fights are expected in each zone this accessory should be equivalent to 100%item?
        maximizer.bonus($item`Retrospecs`, 2500, false);
      }
    }
  }

  auto_log_info("Doing the orchard.", "blue");
  //use the stench glands to unlock the next step of the quest.
  if (itemAmount($item`filthworm hatchling scent gland`) > 0) {
    use(1, $item`filthworm hatchling scent gland`);
  }
  if (itemAmount($item`filthworm drone scent gland`) > 0) {
    use(1, $item`filthworm drone scent gland`);
  }

  if (CargoShorts.cargoShortsOpenPocket(343)) {
    // skip straight to the Royal Guard Chamber
    handleTracker({
      tracker: "otherStuff",
      event: wrap_item($item`Cargo Cultist Shorts`),
      detail: $effect`Filthworm Drone Stench`.toString(),
    });
  }

  preventFratOutfitsIfNeeded();

  let retval: boolean;
  if (haveEffect($effect`Filthworm Drone Stench`) > 0) {
    //last gland
    if (haveEffect($effect`Filthworm Drone Stench`) === 1 && !glandGuaranteed) {
      //running out of effect, failing on the last turn would mean having to start over from The Hatching Chamber
      if (prepareYellowRayNextCombat(15)) {
        auto_log_info(
          "Only one turn left in The Royal Guard Chamber, using forcing next combat to have a YR to avoid having to start over from the beginning",
        );
        glandGuaranteed = true;
      }

      if (glandGuaranteed) {
        //gland that was not guaranteed is forced now
        if (
          possessEquipment($item`broken champagne bottle`) &&
          JanuaryTote.januaryToteTurnsLeft($item`broken champagne bottle`) > 0
        ) {
          //using this charge is no longer necessary, restore maximizer block that was removed
          maximizer.exclude($item`broken champagne bottle`);
        }
      }
      //todo if still not glandGuaranteed try to force the use of free kills in combat?
    }
    retval = autoAdv($location`The Royal Guard Chamber`);
  } else if (haveEffect($effect`Filthworm Larva Stench`) > 0) {
    retval = autoAdv($location`The Feeding Chamber`);
  } else {
    retval = autoAdv($location`The Hatching Chamber`);
  }

  return retval;
}

export const L12_filthwormsTask: QuestTask = registerQuestTask({
  name: "L12_filthworms",
  completed: () =>
    internalQuestStatus("questL12War") > 1 ||
    get("sidequestOrchardCompleted") !== "none" ||
    in_tcrs() ||
    in_koe() ||
    auto_warEnemiesRemaining() === 0,
  ready: () =>
    internalQuestStatus("questL12War") === 1 &&
    itemAmount($item`heart of the filthworm queen`) === 0,
  do: L12_filthwormsDo,
  locations: () =>
    [
      $location`The Filthworm Queen's Chamber`,
      $location`The Royal Guard Chamber`,
      $location`The Feeding Chamber`,
      $location`The Hatching Chamber`,
    ].filter((_, i) =>
      [
        haveEffect($effect`Filthworm Guard Stench`),
        haveEffect($effect`Filthworm Drone Stench`),
        haveEffect($effect`Filthworm Larva Stench`),
        0,
      ]
        .slice(0, i + 1)
        .every((x) => x === 0),
    ),
  desiredEncounters: () => [
    {
      monster: $monster`queen filthworm`,
      needAmount: 1 - itemAmount($item`heart of the filthworm queen`),
    },
  ],
});

function L12_orchardFinalizeDo(): boolean {
  if (itemAmount($item`A Light that Never Goes Out`) === 1) {
    pulverizeThing($item`A Light that Never Goes Out`);
  }
  equipWarOutfit();
  if (is_werewolf()) {
    visitUrl("bigisland.php?place=orchard&action=stand&pwd=");
    return true; // can't access the shop as a werewolf so just want to return after done
  } else {
    visitUrl("bigisland.php?place=orchard&action=stand&pwd=");
    visitUrl("shop.php?whichshop=hippy");
  }
  return true;
}

export const L12_orchardFinalizeTask: QuestTask = registerQuestTask({
  name: "L12_orchardFinalize",
  completed: () =>
    get("sidequestOrchardCompleted") !== "none" ||
    internalQuestStatus("questL12War") > 1,
  ready: () =>
    !(get("hippiesDefeated") < 64 && !get("tscend_hippyInstead", false)) &&
    get("sidequestOrchardCompleted") === "none" &&
    itemAmount($item`heart of the filthworm queen`) > 0,
  do: L12_orchardFinalizeDo,
});

function gremlinsFamiliar(): void {
  //when fighting gremlins we want to minimize the familiar ability to cause damage.

  if (in_avantGuard()) {
    return;
  }

  const hundred_fam: Familiar = get("tscend_100familiar");
  let strip_familiar: boolean = true;
  if (
    hundred_fam !== $familiar.none &&
    (isAttackFamiliar(hundred_fam) || hundred_fam.block)
  ) {
    //in 100% familiar run with an attack or block familiar
    set("_tscend_bad100Familiar", true); //do not buff bad familiar

    if (
      get("questS01OldGuy") === "unstarted" &&
      !get("_tscend_seaQuestStartedToday", false)
    ) {
      //easier to track if we tried today than to track if it is allowed in current path
      set("_tscend_seaQuestStartedToday", true);
      visitUrl("place.php?whichplace=sea_oldman&action=oldman_oldman"); //get bathysphere by starting the sea quest
    }
    if (possessEquipment($item`mini kiwi invisible dirigible`) && !in_iluh()) {
      equip($slot`familiar`, $item`mini kiwi invisible dirigible`);
      strip_familiar = false;
      //disable maximizer switching of familiar equipment
      maximizer.excludeSlot($slot`familiar`);
    }
    if (possessEquipment($item`tiny consolation ribbon`)) {
      equip($slot`familiar`, $item`tiny consolation ribbon`);
      strip_familiar = false;
      //disable maximizer switching of familiar equipment
      maximizer.excludeSlot($slot`familiar`);
    }
    if (possessEquipment($item`little bitty bathysphere`)) {
      equip($slot`familiar`, $item`little bitty bathysphere`);
      strip_familiar = false;
      //disable maximizer switching of familiar equipment
      maximizer.excludeSlot($slot`familiar`);
    }
  } else if (lookupFamiliarDatafile("gremlins") === $familiar.none) {
    //none of the desired familiars available
    //don't know what familiar will be chosen or what its own equipment does
    strip_familiar = true;
    //maximizer will try to force an equip into familiar slot. So disable maximizer switching of familiar equipment
    maximizer.excludeSlot($slot`familiar`);
  } else {
    //desired familiars will be available. their own equipment or generic weight boosting familiar equipment is beneficial
    strip_familiar = false;
    //there is a limited list of harmful familiar equipment to forbid
    for (const fameq of $items`tiny bowler, ant hoe, ant pick, ant pitchfork, ant rake, ant sickle, oversized fish scaler, filthy child leash, plastic pumpkin bucket, little box of fireworks, moveable feast`) {
      const wrapped_fameq: Item = wrap_item(fameq);
      if (possessEquipment(wrapped_fameq)) {
        maximizer.exclude(wrapped_fameq);
      }
    }
  }
  if (strip_familiar) {
    equip($slot`familiar`, $item.none); //strip familiar equipment to avoid passive dmg
  }
}

function L12_gremlinsDo(): boolean {
  if (in_zombieSlayer()) {
    if (
      !auto_have_skill($skill`Plague Claws`) &&
      itemAmount($item`seal tooth`) === 0
    ) {
      return false;
    }
  } else if (in_glover()) {
    const need: number = 30 - itemAmount($item`Doc Galaktik's Pungent Unguent`);
    if (need > 0 && itemAmount($item`molybdenum pliers`) === 0) {
      const meatNeed: number =
        need * npcPrice($item`Doc Galaktik's Pungent Unguent`);
      if (myMeat() < meatNeed) {
        return false;
      }
      auto_buyUpTo(30, $item`Doc Galaktik's Pungent Unguent`);
    }
  } else if (itemAmount($item`seal tooth`) === 0) {
    acquireHermitItem($item`seal tooth`);
    if (itemAmount($item`seal tooth`) === 0) {
      auto_abort(
        "We don't have a seal tooth. Stasising Gremlins is not going to go well if you lack something to stasis them with.",
      );
    }
  } else if (itemAmount($item`spices`) === 0) {
    if (hiddenTempleUnlocked()) {
      // Arboreal Respite can lead to spices
      autoAdv($location`The Spooky Forest`);
    }
    if (availableAmount($item`Apriling band quad tom`) > 0) {
      const needDesert: number = get("desertExploration") < 100 ? 1 : 0;
      while (
        AprilingBand.AprilSandwormsLeft() > needDesert &&
        AprilingBand.playAprilTom()
      ) {}
    }
  }

  if (0 < haveEffect($effect`Curse of the Black Pearl Onion`)) {
    uneffect($effect`Curse of the Black Pearl Onion`);
  }

  if (
    0 < haveEffect($effect`Everything Is Bananas`) &&
    !uneffect($effect`Everything Is Bananas`)
  ) {
    //normally effect would not be used close enough to this quest for this to happen
    if (!isAboutToPowerlevel()) {
      auto_log_info("Delaying gremlins because Everything Is Bananas");
      return false;
    } else {
      auto_abort(
        "Stuck with Everything Is Bananas effect at junkyard sidequest. Probably can't complete quest if gremlins unable to hit.",
      );
    }
  }

  if (itemAmount($item`molybdenum magnet`) === 0) {
    if (robot_delay("outfit")) {
      return false; //delay for You, Robot path
    }
    //if fighting for frat immediately grab it
    if (!get("tscend_hippyInstead", false)) {
      equipWarOutfit();
      visitUrl("bigisland.php?action=junkman&pwd");
    }
    //if fighting for hippies grab magnet when enough fratboys killed
    if (get("tscend_hippyInstead", false) && get("fratboysDefeated") >= 192) {
      equipWarOutfit();
      visitUrl("bigisland.php?action=junkman&pwd");
    }
    //if still don't have magnet something went wrong
    if (itemAmount($item`molybdenum magnet`) === 0) {
      auto_abort(
        "We don't have the molybdenum magnet but should... please get it and rerun the script",
      );
    } else {
      return true;
    }
  }

  if (in_disguises()) {
    auto_abort(
      "Do gremlins manually, sorry. Or set sidequestJunkyardCompleted=fratboy and we will just skip them",
    );
  }
  // Avoid killing the tool gremlins using familiar damage.
  gremlinsFamiliar();

  auto_log_info("Doing them gremlins", "blue");
  // ideally we want to survive a single attack
  maximizer
    .weight($modifier`Damage Reduction`, 20)
    .weight($modifier`Damage Absorption`, 1)
    .max($modifier`Damage Absorption`, 1000)
    .weight($modifier`Monster Level`, -1)
    .weight($modifier`Avoid Attack`, -1000);
  autoForceEquip$3($item`Peridot of Peril`);
  acquireHP();
  if (!bat_wantHowl($location`Over Where the Old Tires Are`)) {
    bat_formMist();
  }
  AutoSongBoom.songboomSetting("dr");

  return runTaskChain([
    L12_gremlinsHammerTask,
    L12_gremlinsScrewdriverTask,
    L12_gremlinsCrescentWrenchTask,
    L12_gremlinsPliersTask,
    L12_gremlinsFinishTask,
  ]);
}

export const L12_gremlinsTask: QuestTask = registerQuestTask({
  name: "L12_gremlins",
  completed: () =>
    internalQuestStatus("questL12War") > 1 ||
    get("sidequestJunkyardCompleted") !== "none" ||
    in_koe() ||
    in_pokefam() ||
    in_bhy() ||
    auto_warEnemiesRemaining() === 0,
  ready: () =>
    internalQuestStatus("questL12War") === 1 &&
    // Only 1 HP as a professor so can't stasis long enough
    (!in_wereprof() || is_werewolf()) &&
    (!get("tscend_hippyInstead", false) || get("fratboysDefeated") >= 192),
  do: L12_gremlinsDo,
});

function L12_gremlinsHammer(): boolean {
  autoAdv(
    $location`Next to that Barrel with Something Burning in it`,
    auto_JunkyardCombatHandler,
  );
  return true;
}

const L12_gremlinsHammerTask: QuestTask = registerQuestTask(L12_gremlinsTask, {
  name: "L12_gremlinsHammer",
  completed: () => itemAmount($item`molybdenum hammer`) > 0,
  ready: () => itemAmount($item`molybdenum hammer`) === 0,
  do: L12_gremlinsHammer,
  locations: $location`Next to that Barrel with Something Burning in it`,
  desiredEncounters: () => [
    {
      monster: $monster`batwinged gremlin (tool)`,
      needAmount: 1 - itemAmount($item`molybdenum hammer`),
    },
  ],
});

function L12_gremlinsScrewdriver(): boolean {
  autoAdv($location`Out by that Rusted-Out Car`, auto_JunkyardCombatHandler);
  return true;
}

const L12_gremlinsScrewdriverTask: QuestTask = registerQuestTask(
  L12_gremlinsTask,
  {
    name: "L12_gremlinsScrewdriver",
    completed: () => itemAmount($item`molybdenum screwdriver`) > 0,
    ready: () => itemAmount($item`molybdenum screwdriver`) === 0,
    do: L12_gremlinsScrewdriver,
    locations: $location`Out by that Rusted-Out Car`,
    desiredEncounters: () => [
      {
        monster: $monster`vegetable gremlin (tool)`,
        needAmount: 1 - itemAmount($item`molybdenum screwdriver`),
      },
    ],
  },
);

function L12_gremlinsCrescentWrench(): boolean {
  autoAdv($location`Over Where the Old Tires Are`, auto_JunkyardCombatHandler);
  return true;
}

const L12_gremlinsCrescentWrenchTask: QuestTask = registerQuestTask(
  L12_gremlinsTask,
  {
    name: "L12_gremlinsCrescentWrench",
    completed: () => itemAmount($item`molybdenum crescent wrench`) > 0,
    ready: () => itemAmount($item`molybdenum crescent wrench`) === 0,
    do: L12_gremlinsCrescentWrench,
    locations: $location`Over Where the Old Tires Are`,
    desiredEncounters: () => [
      {
        monster: $monster`erudite gremlin (tool)`,
        needAmount: 1 - itemAmount($item`molybdenum crescent wrench`),
      },
    ],
  },
);

function L12_gremlinsPliers(): boolean {
  autoAdv(
    $location`Near an Abandoned Refrigerator`,
    auto_JunkyardCombatHandler,
  );
  return true;
}

const L12_gremlinsPliersTask: QuestTask = registerQuestTask(L12_gremlinsTask, {
  name: "L12_gremlinsPliers",
  completed: () => itemAmount($item`molybdenum pliers`) > 0,
  ready: () => itemAmount($item`molybdenum pliers`) === 0,
  do: L12_gremlinsPliers,
  locations: $location`Near an Abandoned Refrigerator`,
  desiredEncounters: () => [
    {
      monster: $monster`spider gremlin (tool)`,
      needAmount: 1 - itemAmount($item`molybdenum pliers`),
    },
  ],
});

function L12_gremlinsFinish(): boolean {
  equipWarOutfit();
  visitUrl("bigisland.php?action=junkman&pwd");
  return true;
}

const L12_gremlinsFinishTask: QuestTask = registerQuestTask(L12_gremlinsTask, {
  name: "L12_gremlinsFinish",
  completed: () => false,
  ready: () =>
    itemAmount($item`molybdenum screwdriver`) +
      itemAmount($item`molybdenum crescent wrench`) +
      itemAmount($item`molybdenum pliers`) +
      itemAmount($item`molybdenum hammer`) >=
    4,
  do: L12_gremlinsFinish,
});

// Skipping the wait for a combat forcer only pays if the fights we can line up cover every barrel we
// still need. Otherwise we spend the peridot and a copier on a couple of barrels and grind the rest anyway.
function L12_lobsterFightsObtainable(): number {
  const lobster: Monster = $monster`lobsterfrogman`;
  const peridotFight: number =
    Peridot.havePeridot() && !Peridot.haveUsedPeridot($location`Sonofa Beach`)
      ? 1
      : 0;

  return (
    peridotFight +
    SealClubbingClub.sealClubBattlefieldFightsLeft() +
    auto_wandererFightsLeft(lobster) +
    auto_copierFightsLeft(lobster) +
    auto_copiesObtainable(lobster)
  );
}

function L12_sonofaBeachDo(): boolean {
  if (
    Autumnaton.hasAutumnaton() &&
    !isAboutToPowerlevel() &&
    $location`Sonofa Beach`.turnsSpent > 0
  ) {
    // delay zone to allow autumnaton to grab barrels
    // unless we have ran out of other stuff to do
    return false;
  }

  if (in_pokefam()) {
    if (
      $location`Sonofa Beach`.combatQueue.includes(
        $monster`lobsterfrogman`.toString(),
      )
    ) {
      if (TimeSpinner.timeSpinnerCombat($monster`lobsterfrogman`)) {
        return true;
      }
    }
  }

  if (
    ChateauMantegna.chateaumantegna_havePainting() &&
    !get("_chateauMonsterFought") &&
    get("chateauMonster") === $monster`lobsterfrogman`
  ) {
    AutoSourceTerminal.sourceTerminalEducate($skill`Extract`, $skill`Digitize`);
    if (ChateauMantegna.chateaumantegna_usePainting()) {
      return true;
    }
  }

  if (
    isActuallyEd() &&
    itemAmount($item`talisman of Horus`) === 0 &&
    haveEffect($effect`Taunt of Horus`) === 0
  ) {
    return false;
  }
  if (ed_DelayNC$1(100.0)) {
    //zerg rush can deal 100% of maxHP in damage
    return false; //ed is not prepared. delay
  }
  //Seriously? http://alliancefromhell.com/viewtopic.php?t=1338
  if (itemAmount($item`wool hat`) === 1) {
    pulverizeThing($item`wool hat`);
  }
  if (itemAmount($item`goatskin umbrella`) === 1) {
    pulverizeThing($item`goatskin umbrella`);
  }

  if (L12_sonofaFinish()) {
    return true;
  }

  if (
    auto_gunpowderBarrelsWanted() <= 0 ||
    (!auto_dayIsEnding() &&
      !auto_haveQueuedForcedCombat() &&
      PastaWand.legendaryPastaSoftblockInPlace() &&
      L12_lobsterFightsObtainable() < auto_gunpowderBarrelsWanted())
  ) {
    return false;
  }

  // If we have enough wanderers
  if (
    auto_wandererFightsLeft($monster`lobsterfrogman`) >=
    auto_gunpowderBarrelsWanted()
  ) {
    return false;
  }

  const leftoverForcedCombat =
    auto_haveQueuedForcedCombat() &&
    $items`ninja carabiner, ninja crampons, ninja rope`.every((i) => have(i));
  // If we don't have forced combat, and we do have wanderers
  // May as well grab some of the fights?
  if (
    !leftoverForcedCombat &&
    auto_wandererFightsLeft($monster`lobsterfrogman`) > 0
  ) {
    return false;
  }

  if (get("_sourceTerminalDigitizeMonster") === $monster`lobsterfrogman`) {
    return false;
  }

  if (
    BackupCamera.backupTarget() &&
    get("lastCopyableMonster") === $monster`lobsterfrogman`
  ) {
    //let LX_burnDelay() run prior to forcing backing up in noob cave
    return false;
  }

  if (
    (VotingBooth.voteMonster() || Kramco.sausageGoblin()) &&
    adjustForReplaceIfPossible()
  ) {
    try {
      if (itemAmount($item`barrel of gunpowder`) < 4) {
        set("tscend_doCombatCopy", "yes");
      }
      if (VotingBooth.voteMonster() && !VotingBooth.voteMonster(true)) {
        VotingBooth.voteMonster(false, $location`Sonofa Beach`);
        return true;
      } else if (Kramco.sausageGoblin() && !VotingBooth.haveVotingBooth()) {
        Kramco.sausageGoblin($location`Sonofa Beach`);
        return true;
      }
    } finally {
      set("tscend_combatDirective", "");
      set("tscend_doCombatCopy", "no");
    }
  }

  let CForced: boolean = false;
  // skills/items that let us select monsters can have the effect of forcing
  // combat here too. Think PoP is the only one implemented for this quest (map the monsters being the other, not implemented).
  if (
    !Peridot.havePeridot() ||
    Peridot.haveUsedPeridot($location`Sonofa Beach`)
  ) {
    if (auto_haveQueuedForcedCombat()) {
      CForced = true;
      auto_log_info(
        "Not trying to force combat again at Sonofa Beach because we already have a forced combat queued",
      );
    } else {
      CForced = auto_forceNextCombat$1($location`Sonofa Beach`);
      auto_log_info(
        `Trying to force combat at Sonofa Beach: ${CForced.toString()}`,
        "blue",
      );
    }
  }
  if (!in_lar() && !CForced) {
    const combat_bonus: number = providePlusCombat(
      auto_combatModCap(),
      $location`Sonofa Beach`,
      true,
      true,
    );
    if (combat_bonus <= 0.0) {
      auto_log_warning(
        `Something is keeping us from getting a suitable combat rate for [Lobsterfrogmen] in [Sonofa Beach]. we have: ${combat_bonus}`,
        "red",
      );
      resetState();
      return false;
    }
  }

  if (itemAmount($item`barrel of gunpowder`) < 4) {
    set("tscend_doCombatCopy", "yes");
  }

  if (
    myMp() < mpCost($skill`Digitize`) &&
    auto_get_campground().has($item`Source terminal`) &&
    isUnrestricted($item`Source terminal`) &&
    get("_sourceTerminalDigitizeMonster") !== $monster`lobsterfrogman` &&
    get("_sourceTerminalDigitizeUses") < 3
  ) {
    resetState();
    return false;
  }

  if (
    possessEquipment($item`"I Voted!" sticker`) &&
    auto_unreservedAdvRemaining(false) > 13
  ) {
    if (haveSkill($skill`Meteor Lore`) && get("_macrometeoriteUses") < 10) {
      if (VotingBooth.voteMonster()) {
        set("tscend_combatDirective", "start;skill macrometeorite");
        autoEquipToSlot($slot`acc3`, $item`"I Voted!" sticker`);
      } else {
        return false;
      }
    }
  }

  AutoSourceTerminal.sourceTerminalEducate($skill`Extract`, $skill`Digitize`);

  const retval: boolean = autoAdv($location`Sonofa Beach`);
  if (!retval) {
    auto_log_error("Failed to adventure in [Sonofa Beach]");
    resetState();
  }

  set("tscend_doCombatCopy", "no");
  edAcquireHP();

  return retval;
}

export function auto_gunpowderBarrelsWanted(): number {
  if (
    get("sidequestLighthouseCompleted") !== "none" ||
    internalQuestStatus("questL12War") > 1 ||
    in_koe() ||
    auto_warEnemiesRemaining() === 0
  ) {
    return 0;
  }

  return Math.max(0, 5 - itemAmount($item`barrel of gunpowder`));
}

export function auto_spadeDigsWantedForBarrels(): number {
  if (myLevel() < 12) {
    return 0;
  }

  return Math.max(
    0,
    auto_gunpowderBarrelsWanted() -
      auto_wandererFightsLeft($monster`lobsterfrogman`),
  );
}

function auto_spadeDigsWantedForGlands(): number {
  if (
    get("sidequestOrchardCompleted") !== "none" ||
    in_tcrs() ||
    itemAmount($item`heart of the filthworm queen`) > 0
  ) {
    return 0;
  }

  const stagesDone: boolean[] = [
    itemAmount($item`filthworm hatchling scent gland`) > 0 ||
      haveEffect($effect`Filthworm Larva Stench`) > 0,
    itemAmount($item`filthworm drone scent gland`) > 0 ||
      haveEffect($effect`Filthworm Drone Stench`) > 0,
    itemAmount($item`filthworm royal guard scent gland`) > 0 ||
      haveEffect($effect`Filthworm Guard Stench`) > 0,
  ];

  // Getting a later gland means we don't need the earlier ones
  return stagesDone.length - (stagesDone.lastIndexOf(true) + 1);
}

// a summoned seal only reaches the lobsterfrogmen while the beach is still the zone we adventured in last
export const L12_clubSealsForBarrelsTask: QuestTask = registerQuestTask({
  name: "L12_clubSealsForBarrels",
  completed: () => SealClubbingClub.sealClubBattlefieldFightsLeft() === 0,
  ready: () =>
    auto_gunpowderBarrelsWanted() > 0 &&
    get("lastAdventure") === $location`Sonofa Beach`,
  do: () => SealClubbingClub.clubSealAcrossBattlefield($location`Sonofa Beach`),
});

// a dig lands in the zone we adventured in last, so the beach barrels are only reachable right after a turn there
export const L12_spadeDigBarrelsTask: QuestTask = registerQuestTask({
  name: "L12_spadeDigBarrels",
  completed: () => ArchSpade.spadeDigsRemaining() === 0,
  ready: () =>
    auto_spadeDigsWantedForBarrels() > 0 &&
    get("lastAdventure") === $location`Sonofa Beach` &&
    !auto_haveQueuedForcedCombat(),
  do: () => ArchSpade.spadeDigItem(),
});

// Runs before the seal summons, using only the digs the glands don't need
export const L12_spadeDigSpareBarrelsTask: QuestTask = registerQuestTask(
  L12_spadeDigBarrelsTask,
  {
    name: "L12_spadeDigSpareBarrels",
    completed: () =>
      ArchSpade.spadeDigsRemaining() <= auto_spadeDigsWantedForGlands(),
    do: () => ArchSpade.spadeDigItem(),
  },
);

export const L12_sonofaBeachTask: QuestTask = registerQuestTask({
  name: "L12_sonofaBeach",
  completed: () => auto_gunpowderBarrelsWanted() === 0,
  ready: () =>
    internalQuestStatus("questL12War") === 1 &&
    (get("fratboysDefeated") >= 64 || !get("tscend_hippyInstead", false)) &&
    auto_gunpowderBarrelsWanted() > 0,
  do: L12_sonofaBeachDo,
  locations: $location`Sonofa Beach`,
  desiredEncounters: () => [
    {
      monster: $monster`lobsterfrogman`,
      needAmount: auto_gunpowderBarrelsWanted(),
    },
  ],
});

function L12_sonofaFinishDo(): boolean {
  if (
    internalQuestStatus("questL12War") !== 1 ||
    get("sidequestLighthouseCompleted") !== "none"
  ) {
    return false;
  }
  if (in_koe()) {
    return false;
  }
  if (itemAmount($item`barrel of gunpowder`) < 5) {
    return false;
  }
  if (!haveWarOutfit()) {
    return false;
  }
  if (get("fratboysDefeated") < 64 && get("tscend_hippyInstead", false)) {
    return false;
  }

  equipWarOutfit();
  visitUrl("bigisland.php?place=lighthouse&action=pyro&pwd");
  visitUrl("bigisland.php?place=lighthouse&action=pyro&pwd");
  return true;
}

export const L12_sonofaFinishTask: QuestTask = registerQuestTask({
  name: "L12_sonofaFinish",
  completed: () =>
    get("sidequestLighthouseCompleted") !== "none" ||
    internalQuestStatus("questL12War") > 1,
  ready: () => internalQuestStatus("questL12War") === 1,
  do: L12_sonofaFinishDo,
});

function L12_sonofaFinish(): boolean {
  return runQuestTask(L12_sonofaFinishTask);
}

function L12_flyerBackupDo(): boolean {
  return LX_freeCombats(true);
}

registerQuestTask({
  name: "L12_flyerBackup",
  completed: () =>
    internalQuestStatus("questL12War") > 1 ||
    get("sidequestArenaCompleted") !== "none",
  ready: () =>
    internalQuestStatus("questL12War") === 1 &&
    get("flyeredML") < 10000 &&
    (itemAmount($item`rock band flyers`) > 0 ||
      itemAmount($item`jam band flyers`) > 0) &&
    Math.trunc(get("choiceAdventure1003")) < 3 &&
    !get("tscend_ignoreFlyer", false),
  do: L12_flyerBackupDo,
});

function L12_lastDitchFlyerDo(): boolean {
  auto_log_info(
    "Not enough flyer ML but we are ready for the war... uh oh",
    "blue",
  );
  if (LX_freeCombats(true)) {
    //try to use free combats to make up the difference.
    return true;
  }

  const scalezone: Location = highestScalingZone();
  let flyer_gains: number =
    myBuffedstat($stat`Moxie`) + monsterLevelAdjustment();
  switch (scalezone) {
    case $location`The Neverending Party`:
      flyer_gains += 20;
      break;
    case $location`VYKEA`:
      flyer_gains += 6;
      break;
    case $location`Uncle Gator's Country Fun-Time Liquid Waste Sluice`:
    case $location`The Deep Dark Jungle`:
    case $location`Sloppy Seconds Diner`:
      flyer_gains += 5;
      break;
  }
  const adv_needed: number = (10000.0 - get("flyeredML")) / flyer_gains;

  const plan_do_arena: WarPlan = auto_bestWarPlan();
  plan_do_arena.doArena = true;
  const plan_no_arena: WarPlan = { ...plan_do_arena, doArena: false };
  const adv_saved: number =
    auto_warTotalBattles(plan_no_arena) - auto_warTotalBattles(plan_do_arena);

  if (adv_needed > adv_saved) {
    return false; //if we lose advs by doing last ditch flyering then do not do it
  }

  if (scalezone === $location`The Neverending Party`) {
    return NeverendingParty.neverendingPartyCombat();
  }
  if (scalezone !== $location.none) {
    return autoAdv(scalezone);
  }
  return false;
}

export const L12_lastDitchFlyerTask: QuestTask = registerQuestTask({
  name: "L12_lastDitchFlyer",
  completed: () =>
    get("sidequestArenaCompleted") !== "none" ||
    internalQuestStatus("questL12War") > 1,
  ready: () =>
    !get("tscend_ignoreFlyer", false) &&
    internalQuestStatus("questL12War") === 1 &&
    get("sidequestArenaCompleted") === "none" &&
    get("flyeredML") < 10000 &&
    (itemAmount($item`rock band flyers`) > 0 ||
      itemAmount($item`jam band flyers`) > 0) &&
    (myLevel() >= 13 || isAboutToPowerlevel()) && //let the powerlevel lock release first so we can do quests that are waiting for optimal conditions.
    !(get("tscend_hippyInstead", false) && get("fratboysDefeated") < 458) && //Does hippy side have access to arena yet?
    auto_bestWarPlan().doArena,
  do: L12_lastDitchFlyerDo,
});

function L12_flyerFinishDo(): boolean {
  if (get("flyeredML") < 10000) {
    if (get("sidequestArenaCompleted") !== "none") {
      auto_log_warning(
        "Sidequest Arena detected as completed but flyeredML is not appropriate, fixing.",
        "red",
      );
      set("flyeredML", 10000);
    } else {
      return false;
    }
  }
  if (get("tscend_ignoreFlyer", false)) {
    return false;
  }
  if (robot_delay("outfit")) {
    return false; //delay for You, Robot path
  }

  auto_log_info("Done with this Flyer crap", "blue");
  equipWarOutfit$1(false);
  visitUrl("bigisland.php?place=concert&pwd");

  cliExecute("refresh inv");
  if (
    itemAmount($item`rock band flyers`) === 0 &&
    itemAmount($item`jam band flyers`) === 0
  ) {
    return true;
  }
  auto_log_warning(
    "We thought we had enough flyeredML, but we don't. Big sadness, let's try that again.",
    "red",
  );
  set("flyeredML", 9999);
  return false;
}

const L12_flyerFinishTask: QuestTask = registerQuestTask({
  name: "L12_flyerFinish",
  completed: () =>
    internalQuestStatus("questL12War") > 1 ||
    get("sidequestArenaCompleted") !== "none",
  ready: () =>
    internalQuestStatus("questL12War") === 1 &&
    (itemAmount($item`rock band flyers`) > 0 ||
      itemAmount($item`jam band flyers`) > 0) &&
    !(get("tscend_hippyInstead", false) && get("fratboysDefeated") < 458), //Does hippy side have access to arena yet?
  do: L12_flyerFinishDo,
});

export function L12_flyerFinish(): boolean {
  return runQuestTask(L12_flyerFinishTask);
}

export function L12_castleTopFloorWorthBurningLuckOn(): boolean {
  return (
    itemAmount($item`Mick's IcyVapoHotness Inhaler`) < 1 &&
    auto_is_valid($item`Mick's IcyVapoHotness Inhaler`)
  );
}

function L12_themtharHillsDo(): boolean {
  // delay nuns if we have free fights available as it would cap meat drop to 1,000
  if (get("breathitinCharges") > 0 && !isAboutToPowerlevel()) {
    return false;
  }

  if (
    (get("hippiesDefeated") < 192 && !get("tscend_hippyInstead", false)) ||
    get("tscend_skipNuns", false)
  ) {
    return false;
  } else {
    auto_log_info("Themthar Nuns!", "blue");
  }

  handleFamiliar("meat");
  //can only do this in Avant Guard in 6 turns in HC or 8 turns in Normal. Need the August Scepter. If day 1, can't get enough waffles so don't even bother with this
  set("tscend_delayWar", false);
  if (in_avantGuard()) {
    if (!AugustScepter.haveAugustScepter()) {
      // no scepter = no waffles = impossible
      // macrometeorite / replace enemy use different code and don't work for this
      set("tscend_skipNuns", true);
      return false;
    }
    if (myDaycount() === 1) {
      // don't have enough waffles yet
      return false;
    }
    auto_log_info("Checking how much meat drop we can get");
    if (
      (inHardcore() &&
        itemAmount($item`waffle`) <= 6 &&
        $location`The Themthar Hills`.turnsSpent + itemAmount($item`waffle`) >
          6) ||
      (itemAmount($item`waffle`) <= 8 &&
        $location`The Themthar Hills`.turnsSpent + itemAmount($item`waffle`) >
          8)
    ) {
      return false;
    }
    const meatProvide: number = inHardcore()
      ? Math.trunc(provideMeat$1(1800, true, true))
      : Math.trunc(provideMeat$1(1600, true, true));
    if ((inHardcore() && !(meatProvide >= 1800)) || !(meatProvide >= 1600)) {
      let bonusMeat: number = 0;
      let getInhaler: boolean = false;
      let doRufus: boolean = false;
      if (
        haveEffect($effect`Sinuses For Miles`) <= 0 &&
        L12_castleTopFloorWorthBurningLuckOn() &&
        cloversAvailable() > 0 &&
        zone_isAvailable(
          $location`The Castle in the Clouds in the Sky (Top Floor)`,
        )
      ) {
        bonusMeat += 200;
        getInhaler = true;
      }
      if (
        PayPhone.havePayPhone() &&
        !get("_shadowAffinityToday") &&
        itemAmount($item`Rufus's shadow lodestone`) < 1
      ) {
        bonusMeat += 200;
        doRufus = true;
      }
      const bonusMeatNeeded: number = inHardcore()
        ? 1800 - meatProvide
        : 1600 - meatProvide;
      if (bonusMeatNeeded - bonusMeat <= 0) {
        if (getInhaler) {
          auto_log_info("Getting Inhaler");
          return autoLuckyAdv(
            $location`The Castle in the Clouds in the Sky (Top Floor)`,
          );
        }
        if (doRufus) {
          auto_log_info("Doing Pay Phone Quest for Shadow Waters");
          return PayPhone.doPhoneQuest();
        }
      } else {
        set("tscend_delayWar", true);
        return false;
      }
    }
  }
  // Outside of AG, if we have 3+ effect wishes we'll be wishing for Sinuses for Miles instead
  let considerCloverForInhaler: boolean =
    (in_avantGuard() || auto_totalEffectWishesAvailable() < 3) &&
    auto_is_valid($item`Mick's IcyVapoHotness Inhaler`);
  considerCloverForInhaler =
    considerCloverForInhaler &&
    zone_isAvailable(
      $location`The Castle in the Clouds in the Sky (Top Floor)`,
    );
  // Target 1000 + 400% = 5000 meat per brigand. Of course we want more, but don\'t bother unless we can get this.
  let meat_need: number = 400.0;
  //count inhaler if we have one or if we have a clover to obtain one and can use one
  if (
    itemAmount($item`Mick's IcyVapoHotness Inhaler`) > 0 ||
    (cloversAvailable() > 0 && considerCloverForInhaler)
  ) {
    meat_need -= 200;
  }
  if (
    in_darkGyffte() &&
    haveSkill($skill`Wolf Form`) &&
    0 === haveEffect($effect`Wolf Form`)
  ) {
    meat_need -= 150;
  }
  if (
    AutoClan.zataraAvailable() &&
    !have($effect`Meet the Meat`) &&
    auto_is_valid$3($effect`Meet the Meat`)
  ) {
    meat_need -= 100;
  }

  const famChoice: Familiar = get("tscend_familiarChoice");
  if (canChangeFamiliar() && famChoice !== $familiar.none) {
    // if we're in a 100% run, this property returns "none" which will unequip our familiar and ruin a 100% run.
    useFamiliar(famChoice);
  }
  equipWarOutfit();
  equipMaximizedGear();
  let meatDropHave: number = provideMeat$1(1800, true, true);

  if (
    isActuallyEd() &&
    haveSkill($skill`Curse of Fortune`) &&
    itemAmount($item`Ka coin`) > 0
  ) {
    meatDropHave = meatDropHave + 200;
  }
  if (meatDropHave < meat_need) {
    auto_log_warning(
      `Meat drop (${meatDropHave}) is pretty low, (we want: ${meat_need}) probably not worth it to try this.`,
      "red",
    );

    const minget: number = 800.0 * (meatDropHave / 100.0);
    const meatneed: number = 100000 - get("currentNunneryMeat");
    auto_log_info(
      `The min we expect is: ${minget} and we need: ${meatneed}`,
      "blue",
    );

    if (minget < meatneed) {
      const curMeat: number = get("currentNunneryMeat");
      const advs: number = $location`The Themthar Hills`.turnsSpent;
      const needMeat: number = 100000 - curMeat;

      let failNuns: boolean = true;
      if (advs < 25) {
        const advLeft: number = 25 - $location`The Themthar Hills`.turnsSpent;
        const needPerAdv: number = needMeat / advLeft;
        if (minget > needPerAdv) {
          auto_log_info(
            "We don't have the desired +meat but should be able to complete the nuns to our advantage",
            "green",
          );
          failNuns = false;
        }
      }

      if (failNuns) {
        unlockWarOutfit();
        set("tscend_skipNuns", true);
        return false;
      }
    } else {
      auto_log_info("The min should be enough! Doing it!!", "purple");
    }
  }

  if (considerCloverForInhaler) {
    if (
      haveEffect($effect`Sinuses For Miles`) <= 0 &&
      itemAmount($item`Mick's IcyVapoHotness Inhaler`) < 1 &&
      cloversAvailable() > 0
    ) {
      //use clover to get inhaler
      unlockWarOutfit();
      return autoLuckyAdv(
        $location`The Castle in the Clouds in the Sky (Top Floor)`,
      );
    }
  }

  unlockWarOutfit();
  Eagle.getCitizenZone$1("meat"); //because it can take a turn, get this before getting any other buffs
  equipWarOutfit();
  provideMeat$1(1800, true, false); // Do as much as possible to get meat drops
  const famMeat = lookupFamiliarDatafile("meat");

  if (
    famMeat !== $familiar.none &&
    myFamiliar() === famMeat &&
    famMeat.experience < 400
  ) {
    provideFamExp$2(
      50,
      $location`The Themthar Hills`,
      false,
      $location`The Themthar Hills`.turnsSpent <= 2,
    );
  }

  const lastMeat: number = get("currentNunneryMeat");
  const myLastMeat: number = myMeat();
  auto_log_info(`Meat drop to start: ${meatDropModifier()}`, "blue");
  if (!autoAdv($location`The Themthar Hills`)) {
    //Maybe we passed it!
    visitUrl("bigisland.php?place=nunnery");
  }
  if (lastMonster() !== $monster`dirty thieving brigand`) {
    return true;
  }
  if (get("lastEncounter") !== $monster`dirty thieving brigand`.toString()) {
    return true;
  }

  const curMeat: number = get("currentNunneryMeat");
  if (lastMeat === curMeat) {
    const diffMeat_1: number = myMeat() - myLastMeat;
    set("currentNunneryMeat", diffMeat_1);
  }

  const advs: number = $location`The Themthar Hills`.turnsSpent + 1;

  const average: number = curMeat / advs;
  auto_log_info(`Cur Meat: ${curMeat} Average: ${average}`, "blue");

  return true;
}

const L12_themtharHillsTask: QuestTask = registerQuestTask({
  name: "L12_themtharHills",
  completed: () =>
    internalQuestStatus("questL12War") > 1 ||
    get("sidequestNunsCompleted") !== "none",
  ready: () =>
    internalQuestStatus("questL12War") === 1 &&
    get("sidequestNunsCompleted") === "none" &&
    auto_warEnemiesRemaining() > 0 &&
    !in_tcrs() &&
    !in_koe() &&
    !in_wotsf(),
  do: L12_themtharHillsDo,
  locations: $location`The Themthar Hills`,
  desiredEncounters: () => [
    {
      monster: $monster`dirty thieving brigand`,
      needAmount: Math.ceil(
        (100_000 - get("currentNunneryMeat")) / (1000 * meatDropModifier()),
      ),
    },
  ],
});

export function L12_themtharHills(): boolean {
  return runQuestTask(L12_themtharHillsTask);
}

function LX_obtainChaosButterfly(): boolean {
  if (in_bhy() || in_pokefam() || in_glover()) {
    return false;
  }
  if (get("chaosButterflyThrown")) {
    return false;
  }
  if (!isUnrestricted($item`chaos butterfly`)) {
    return false;
  }
  if (internalQuestStatus("questL10Garbage") < 8) {
    return false;
  }
  // Softcore pull
  if (
    canPull($item`chaos butterfly`) &&
    !get("chaosButterflyThrown") &&
    itemAmount($item`chaos butterfly`) === 0
  ) {
    if (pullXWhenHaveY($item`chaos butterfly`, 0)) {
      return true;
    } else {
      auto_log_warning(
        "failed to pull [chaos butterfly] for some reason",
        "red",
      );
    }
  }
  // Fight possibility giant for chaos butterfly if profitable.
  if (
    !get("chaosButterflyThrown") &&
    itemAmount($item`chaos butterfly`) === 0 &&
    auto_estimatedAdventuresForChaosButterfly() < 15
  ) {
    handleFamiliar("item");
    if (
      autoAdv($location`The Castle in the Clouds in the Sky (Ground Floor)`)
    ) {
      return true;
    } else {
      auto_log_warning(
        "For some reason failed to adventure in [The Castle in the Clouds in the Sky (Ground Floor)] for a [chaos butterfly]... skipping",
        "red",
      );
    }
  }
  // Special-case using chaos butterfly in the Barn right after acquiring it,
  // to avoid any funny business where we don't use the chaos butterfly,
  // adventure somewhere else, our CCS uses the chaos butterfly, and we
  // suddenly realize that we want to complete dooks after all.
  if (
    !get("chaosButterflyThrown") &&
    itemAmount($item`chaos butterfly`) > 0 &&
    !in_pokefam()
  ) {
    if ($location`McMillicancuddy's Barn`.turnsSpent > 0) {
      auto_log_warning(
        "I seem to have spent turns in [McMillicancuddy's Barn] without using the [chaos butterfly] which I have. Something is not right...",
        "red",
      );
    } else {
      auto_log_warning(
        "Looks like I should use the [chaos butterfly] in [McMillicancuddy's Barn]",
        "blue",
      );
      return autoAdv($location`McMillicancuddy's Barn`);
    }
  }

  return false;
}

function L12_farmDo(): boolean {
  if (get("sidequestFarmCompleted") !== "none") {
    set("tscend_skipL12Farm", true);
    return false;
  }
  if (auto_warEnemiesRemaining() === 0 && get("tscend_l12FarmStage", 0) < 4) {
    return false;
  }
  if (internalQuestStatus("questL12War") !== 1) {
    return false;
  }
  //Does fratboy side have access to farm yet?
  //TODO verify this works with pocket familiar. And if not then make special handling for pokefam
  if (auto_warSide() === "fratboy" && get("hippiesDefeated", 0) < 458) {
    return false;
  }

  const plan: WarPlan = auto_bestWarPlan();
  if (!plan.doFarm) {
    return false;
  }
  // Acquire and use chaos butterfly if needed and desired
  if (LX_obtainChaosButterfly()) {
    return true;
  }

  auto_log_info("Save McMillicancuddy's Farm from the Dooks", "blue");
  // There is no mafia tracking for stages of this sidequest
  // Because Mafia's adventures spent count also increments on a free fight, we cannot
  // rely on adventures spent count to see if a zone is clear.
  // Instead, we use the internal property tscend_l12FarmStage to determine
  // which section of the farm is available.
  // Note that this code uses switch fall-through, and does not use breaks.

  switch (get("tscend_l12FarmStage", 0)) {
    case 0:
      if (autoAdv($location`McMillicancuddy's Barn`)) {
        return true;
      }
      set("tscend_l12FarmStage", 1);
    // INTENTIONAL LACK OF BREAK
    case 1:
      if (autoAdv($location`McMillicancuddy's Pond`)) {
        return true;
      }
      set("tscend_l12FarmStage", 2);
    // INTENTIONAL LACK OF BREAK
    case 2:
      if (autoAdv($location`McMillicancuddy's Back 40`)) {
        return true;
      }
      set("tscend_l12FarmStage", 3);
    // INTENTIONAL LACK OF BREAK
    case 3:
      if (autoAdv($location`McMillicancuddy's Other Back 40`)) {
        return true;
      }
      set("tscend_l12FarmStage", 4);
    // INTENTIONAL LACK OF BREAK
    case 4:
      equipWarOutfit();
      visitUrl("bigisland.php?place=farm&action=farmer&pwd");
      if (get("sidequestFarmCompleted") !== "none") {
        return true;
      }
      auto_abort(
        "Failed to turn in L12 Farm sidequest. please finish it manually and run me again",
      );
  }
  // This really should not happen. Maybe if tscend_l12FarmStage is in an invalid state (not 0-4).
  auto_abort(
    `I am confused about where I am in the dooks. Please report this. tscend_l12FarmStage=${get("tscend_l12FarmStage")}`,
  );
  return false;
}

export const L12_farmTask: QuestTask = registerQuestTask({
  name: "L12_farm",
  completed: () =>
    get("sidequestFarmCompleted") !== "none" ||
    internalQuestStatus("questL12War") > 1 ||
    get("tscend_skipL12Farm", false) ||
    !auto_bestWarPlan().doFarm,
  ready: () =>
    !get("tscend_skipL12Farm", false) &&
    internalQuestStatus("questL12War") === 1,
  do: L12_farmDo,
  locations: $locations`McMillicancuddy's Barn, McMillicancuddy's Pond, McMillicancuddy's Back 40, McMillicancuddy's Other Back 40, The Castle in the Clouds in the Sky (Ground Floor)`,
  desiredEncounters: () => [
    {
      item: $item`chaos butterfly`,
      needAmount:
        !get("chaosButterflyThrown") && !itemAmount($item`chaos butterfly`)
          ? 1
          : 0,
    },
  ],
});

function L12_clearBattlefieldDo(): boolean {
  if (!inAftercore() && myInebriety() < inebrietyLimit()) {
    const camp: Map<Item, number> = auto_get_campground();
    if (
      camp.has($item`packet of thanksgarden seeds`) &&
      camp.has($item`cornucopia`) &&
      (camp.get($item`cornucopia`) ?? 0) > 0 &&
      internalQuestStatus("questL12War") >= 1 &&
      isUnrestricted($item`packet of thanksgarden seeds`)
    ) {
      cliExecute("garden pick");
    }
  }
  if (in_koe()) {
    return L12_koe_clearBattlefield();
  }
  if (in_pokefam()) {
    return L12_pokefam_clearBattlefield();
  }
  if (internalQuestStatus("questL12War") !== 1) {
    return false;
  }
  let enemies_defeated: number = get("hippiesDefeated");
  if (auto_warSide() === "hippy") {
    enemies_defeated = get("fratboysDefeated");
  }
  if (enemies_defeated >= 1000) {
    return false; //already done
  }

  const quest_done: WarPlan = auto_warSideQuestsState();
  const quest_planned: WarPlan = auto_bestWarPlan();
  //which sidequests have we reached already?
  const quest_reached: WarPlan = new WarPlan();
  if (auto_warSide() === "fratboy") {
    quest_reached.doArena = true;
    quest_reached.doJunkyard = true;
    quest_reached.doLighthouse = true;
    if (enemies_defeated >= 64) {
      quest_reached.doOrchard = true;
    }
    if (enemies_defeated >= 192) {
      quest_reached.doNuns = true;
    }
    if (enemies_defeated >= 458) {
      quest_reached.doFarm = true;
    }
  } else {
    quest_reached.doFarm = true;
    quest_reached.doNuns = true;
    quest_reached.doOrchard = true;
    if (enemies_defeated >= 64) {
      quest_reached.doLighthouse = true;
    }
    if (enemies_defeated >= 192) {
      quest_reached.doJunkyard = true;
    }
    if (enemies_defeated >= 458) {
      quest_reached.doArena = true;
    }
  }
  //should we wait for a sidequest to be done first before clearing out the battlefield?
  const wait_for_arena: boolean =
    !quest_done.doArena && quest_planned.doArena && quest_reached.doArena;
  const wait_for_junkyard: boolean =
    !quest_done.doJunkyard &&
    quest_planned.doJunkyard &&
    quest_reached.doJunkyard;
  const wait_for_lighthouse: boolean =
    !quest_done.doLighthouse &&
    quest_planned.doLighthouse &&
    quest_reached.doLighthouse;
  const wait_for_orchard: boolean =
    !quest_done.doOrchard && quest_planned.doOrchard && quest_reached.doOrchard;
  const wait_for_nuns: boolean =
    !quest_done.doNuns && quest_planned.doNuns && quest_reached.doNuns;
  const wait_for_farm: boolean =
    !quest_done.doFarm && quest_planned.doFarm && quest_reached.doFarm;
  if (
    wait_for_arena ||
    wait_for_junkyard ||
    wait_for_lighthouse ||
    wait_for_orchard ||
    wait_for_nuns ||
    wait_for_farm
  ) {
    return false; //we are waiting for a sidequest to finish first
  }

  {
    if (enemies_defeated < 64 && auto_is_valid($item`stuffing fluffer`)) {
      if (
        itemAmount($item`stuffing fluffer`) === 0 &&
        itemAmount($item`cashew`) >= 3
      ) {
        create(1, $item`stuffing fluffer`);
      }
      if (
        itemAmount($item`stuffing fluffer`) === 0 &&
        itemAmount($item`cornucopia`) > 0 &&
        auto_is_valid($item`cornucopia`)
      ) {
        return use(1, $item`cornucopia`);
      }
      if (itemAmount($item`stuffing fluffer`) > 0) {
        auto_log_info(
          "Detonating a [Stuffing Fluffer] which should kill 36-46 soldiers on each side.",
          "blue",
        );
        return use(1, $item`stuffing fluffer`);
      }
    }
  }

  auto_log_info("Doing the wars.", "blue");
  equipWarOutfit();
  return warAdventure();
}

export const L12_clearBattlefieldTask: QuestTask = registerQuestTask({
  name: "L12_clearBattlefield",
  completed: () =>
    (auto_warSide() === "hippy"
      ? get("fratboysDefeated")
      : get("hippiesDefeated")) >= 1000,
  ready: () => internalQuestStatus("questL12War") === 1,
  do: L12_clearBattlefieldDo,
  locations: () =>
    auto_warSide() !== "hippy"
      ? $locations`The Battlefield (Frat Uniform)`
      : $locations`The Battlefield (Hippy Uniform)`,
});

function L12_finalizeWarDo(): boolean {
  if (in_koe()) {
    return L12_koe_finalizeWar();
  }
  if (get("hippiesDefeated") < 1000 && get("fratboysDefeated") < 1000) {
    return false;
  }

  if (wildfire_warboss_check()) {
    return false;
  }
  if (robot_delay("outfit3")) {
    return false;
  }
  if (is_professor()) {
    return false; //need to wait until werewolf because can't survive combat long enough as a Prof
  }

  const dimeSpoils: Map<Item, number> = warSpoils(
    dimeSpoilsSellAll,
    dimeSpoilsSpares,
    dimeSpoilsEdOnly,
  );
  if (dimeSpoils.size > 0 && possessOutfit("War Hippy Fatigues")) {
    auto_log_info("Getting dimes.", "blue");
    wearFatigues("hippy");
    for (const [it, amount] of dimeSpoils) {
      sell(it.buyer, amount, it);
    }
  }
  const quarterSpoils: Map<Item, number> = warSpoils(
    quarterSpoilsSellAll,
    quarterSpoilsSpares,
    quarterSpoilsEdOnly,
  );
  if (quarterSpoils.size > 0 && possessOutfit("Frat Warrior Fatigues")) {
    auto_log_info("Getting quarters.", "blue");
    wearFatigues("fratboy");
    for (const [it, amount] of quarterSpoils) {
      sell(it.buyer, amount, it);
    }
  }
  // Just in case we need the extra turngen to complete this day
  if (in_darkGyffte()) {
    const have_1: number =
      itemAmount($item`Monstar energy beverage`) +
      itemAmount($item`carbonated soy milk`);
    if (have_1 < 5) {
      let need: number = 5 - have_1;
      if (!get("tscend_hippyInstead", false)) {
        need = Math.min(
          need,
          Math.floor($coinmaster`Quartersmaster`.availableTokens / 3),
        );
        cliExecute(`make ${need} Monstar energy beverage`);
      } else {
        need = Math.min(
          need,
          Math.floor($coinmaster`Dimemaster`.availableTokens / 3),
        );
        cliExecute(`make ${need} carbonated soy milk`);
      }
    }
  }

  const have: number =
    itemAmount($item`filthy poultice`) + itemAmount($item`gauze garter`);
  if (have < 10 && !isActuallyEd()) {
    let need: number = 10 - have;
    if (!get("tscend_hippyInstead", false)) {
      need = Math.min(
        need,
        Math.floor($coinmaster`Quartersmaster`.availableTokens / 2),
      );
      cliExecute(`make ${need} gauze garter`);
    } else {
      need = Math.min(
        need,
        Math.floor($coinmaster`Dimemaster`.availableTokens / 2),
      );
      cliExecute(`make ${need} filthy poultice`);
    }
  }

  const purchase = (coinmaster: Coinmaster, item: Item, price: number) => {
    let failures: number = 0;

    while (coinmaster.availableTokens >= price) {
      const lastCoins: number = coinmaster.availableTokens;
      cliExecute(
        `make ${Math.floor(coinmaster.availableTokens / price)} ${item.name}`,
      );

      if (lastCoins === coinmaster.availableTokens) {
        cliExecute("refresh inventory");

        auto_log_warning(
          `Unexpectably had ${lastCoins} reported for coinmaster ${coinmaster} instead of ${coinmaster.availableTokens}`,
        );

        if (failures++ > 5) {
          auto_abort(`tscend is failing to purchase items from ${coinmaster}`);
        }
      }
    }
  };

  if (
    $coinmaster`Dimemaster`.availableTokens > 0 &&
    possessOutfit("War Hippy Fatigues")
  ) {
    wearFatigues("hippy");
    purchase($coinmaster`Dimemaster`, $item`fancy seashell necklace`, 5);
    purchase($coinmaster`Dimemaster`, $item`filthy poultice`, 2);
    purchase($coinmaster`Dimemaster`, $item`water pipe bomb`, 1);
  }

  if (
    $coinmaster`Quartersmaster`.availableTokens > 0 &&
    possessOutfit("Frat Warrior Fatigues")
  ) {
    wearFatigues("fratboy");
    purchase($coinmaster`Quartersmaster`, $item`commemorative war stein`, 5);
    purchase($coinmaster`Quartersmaster`, $item`gauze garter`, 2);
    purchase($coinmaster`Quartersmaster`, $item`beer bomb`, 1);
  }

  restoreMpBeforeBigFight();
  equipWarOutfit();
  // This is one of the harder fights, clear modifiers we don't need
  $modifiers`Item Drop, Meat Drop`.forEach((m) => maximizer.clearWeight(m));
  //AoSOL buffs
  if (in_aosol()) {
    buffMaintain$2($effect`Queso Fustulento`, 10, 1, 10);
    buffMaintain$2($effect`Tricky Timpani`, 30, 1, 10);
  }
  // AMW buff
  if (in_amw()) {
    buffMaintain$2($effect`Stewing`, 0, 1, 10);
  }
  acquireHP();
  auto_log_info("Let's fight the boss!", "blue");

  const bossFight: Location = $location`Noob Cave`;

  if (auto_have_familiar($familiar`Machine Elf`)) {
    handleFamiliar$1($familiar`Machine Elf`);
  }
  const pages: Map<number, string> = new Map();
  pages.set(0, "bigisland.php?place=camp&whichcamp=1");
  pages.set(1, "bigisland.php?place=camp&whichcamp=2");
  pages.set(2, "bigisland.php?action=bossfight&pwd");
  if (!autoAdvBypass(0, pages, bossFight)) {
    auto_log_warning("Boss already defeated, ignoring", "red");
  }

  if (in_pokefam()) {
    visitUrl("island.php");
    council();
  }

  cliExecute("refresh quests");
  if (internalQuestStatus("questL12War") === 1) {
    auto_abort("Failing to complete the war.");
  }
  council();
  return true;
}

export const L12_finalizeWarTask: QuestTask = registerQuestTask({
  name: "L12_finalizeWar",
  completed: () => internalQuestStatus("questL12War") > 1,
  ready: () => internalQuestStatus("questL12War") === 1,
  do: L12_finalizeWarDo,
  desiredEncounters: () => [
    {
      monster: get("tscend_hippyInstead")
        ? $monster`The Man`
        : $monster`The Big Wisniewski`,
      needAmount: internalQuestStatus("questL12War") <= 0 ? 1 : 0,
    },
  ],
});

export function L12_finalizeWar(): boolean {
  return runQuestTask(L12_finalizeWarTask);
}

function L12_islandWarDo(): boolean {
  if (
    internalQuestStatus("questL12War") === 0 &&
    get("lastIslandUnlock") !== myAscensions()
  ) {
    return LX_islandAccess();
  }
  if (robot_delay("outfit")) {
    return false; //delay for You, Robot path
  }
  if (get("tscend_delayWar")) {
    set("tscend_delayWar", false);
    return false; //delay war at Nuns so we can maybe get the Inhaler
  }
  if (runTaskChain([L12_preOutfitTask, L12_getOutfitTask, L12_startWarTask])) {
    return true;
  }
  if (
    runTaskChain([
      L12_filthwormsTask,
      L12_orchardFinalizeTask,
      L12_gremlinsTask,
      L12_flyerFinishTask,
      L12_sonofaBeachTask,
      L12_sonofaFinishTask,
      L12_themtharHillsTask,
      L12_farmTask,
    ])
  ) {
    return true;
  }
  return runTaskChain([L12_clearBattlefieldTask, L12_finalizeWarTask]);
}

const L12_islandWarTask: QuestTask = registerQuestTask({
  name: "L12_islandWar",
  completed: () => internalQuestStatus("questL12War") > 1,
  do: L12_islandWarDo,
});

export function L12_islandWar(): boolean {
  return runQuestTask(L12_islandWarTask);
}

function L12_opportunisticWarStartDo(): boolean {
  // Dinghy the island if we can.
  if (get("lastIslandUnlock") !== myAscensions()) {
    if (availableAmount($item`pirate dinghy`) > 0) {
      use($item`pirate dinghy`);
    }
  }
  if (get("lastIslandUnlock") !== myAscensions()) {
    return false;
  }
  return L12_startWar();
}

registerQuestTask({
  name: "L12_opportunisticWarStart",
  completed: () => internalQuestStatus("questL12War") > 0,
  // If we have all the resources to start the war in one turn, do that.
  ready: () =>
    internalQuestStatus("questL12War") === 0 &&
    haveWarOutfit(true) &&
    L12_singleNCForWarStart() &&
    remainingNCForcesToday() > 0,
  do: L12_opportunisticWarStartDo,
});

function L12_singleNCForWarStart(): boolean {
  return CandyCane.haveCCSC() || haveSkill($skill`Comprehensive Cartography`);
}
