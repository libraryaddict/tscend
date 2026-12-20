import {
  advCost,
  appearanceRates,
  autosell,
  availableAmount,
  availableChoiceOptions,
  buy,
  canadiaAvailable,
  canAdventure,
  canEquip,
  canInteract,
  changeMcd,
  chew,
  choiceFollowsFight,
  cliExecute,
  cliExecuteOutput,
  craft,
  create,
  currentMcd,
  currentRound,
  Effect,
  effectModifier,
  Element,
  equip,
  equippedAmount,
  equippedItem,
  Familiar,
  fightFollowsChoice,
  fullnessLimit,
  getCampground,
  getIngredients,
  getMonsters,
  getPlayerId,
  getProperty,
  gnomadsAvailable,
  guildStoreAvailable,
  handlingChoice,
  haveCampground,
  haveEffect,
  haveEquipped,
  haveSkill,
  inBadMoon,
  inebrietyLimit,
  inHardcore,
  inMultiFight,
  isTrendy,
  isUnrestricted,
  Item,
  itemAmount,
  itemDropModifier,
  itemDropsArray,
  itemType,
  knollAvailable,
  lastChoice,
  lastMonster,
  lightningCost,
  Location,
  type MafiaClass,
  maximize,
  Modifier,
  Monster,
  monsterElement,
  monsterLevelAdjustment,
  mpCost,
  myAdventures,
  myAscensions,
  myBasestat,
  myClass,
  myDaycount,
  myEffects,
  myFamiliar,
  myFullness,
  myId,
  myInebriety,
  myLevel,
  myLightning,
  myLocation,
  myMaxmp,
  myMeat,
  myMp,
  myPath,
  myPrimestat,
  myRain,
  mySign,
  mySoulsauce,
  mySpleenUse,
  myThrall,
  myThunder,
  myTurncount,
  nowToInt,
  npcPrice,
  numericModifier,
  Path,
  Phylum,
  prepareForAdventure,
  preValidateAdventure,
  printHtml,
  pullsRemaining,
  rainCost,
  removeProperty,
  retrieveItem,
  reverseNumberology,
  rollover,
  Skill,
  Slot,
  soulsauceCost,
  spleenLimit,
  Stat,
  storageAmount,
  stringModifier,
  Thrall,
  thunderCost,
  timeToString,
  toBoolean,
  todayToString,
  toElement,
  toInt,
  toItem,
  toLocation,
  toPhylum,
  toSkill,
  toSlot,
  toUrl,
  turnsPerCast,
  turnsPlayed,
  turnsUntilForcedNoncombat,
  use,
  useFamiliar,
  useSkill,
  visitUrl,
} from "kolmafia";
import {
  $class,
  $classes,
  $coinmaster,
  $effect,
  $effects,
  $element,
  $elements,
  $familiar,
  $familiars,
  $item,
  $items,
  $location,
  $locations,
  $modifier,
  $monster,
  $monsters,
  $path,
  $phylum,
  $servant,
  $skill,
  $skills,
  $slot,
  $slots,
  $stat,
  $stats,
  $thrall,
  BooleanProperty,
  ChestMimic,
  get,
  have,
  Macro,
  NumericProperty,
  set,
} from "libram";

import {
  calculateTheUniverseRemaining,
  LX_calculateTheUniverse,
} from "../../autoscend";
import {
  AlliedRadioBackpack,
  AprilingBand,
  AprilShower,
  ArchSpade,
  AugustScepter,
  AutoAsdonMartin,
  AutoChestMimic,
  AutoClan,
  AutoLeprecondo,
  AutoSourceTerminal,
  Autumnaton,
  BackupCamera,
  BaseballDiamond,
  BatWings,
  BCZ,
  Bofa,
  CargoShorts,
  CatBurglar,
  Cincho,
  CombatLoversLocket,
  CursedMagnifyingGlass,
  CyberRealm,
  GenieBottle,
  GhostBusting,
  GreyGoose,
  Heartstone,
  HellsBells,
  InterestingCoin,
  Kramco,
  L11_Shen,
  McHugeLarge,
  MobiusRing,
  MonkeyPaw,
  NavelRing,
  Parka,
  PastaWand,
  PillKeeper,
  PowerfulGlove,
  PowerPlant,
  Retrocape,
  Roman,
  SealClubbingClub,
  SpaceJelly,
  SpeakEasy,
  SpringShoes,
  SwordOfSwords,
  TimeSpinner,
  TrainSet,
  VotingBooth,
} from "../../types";
import {
  auto_canChew,
  auto_canEat,
  autoChew,
  autoDrink,
  autoEat,
  can_consume,
  inebriety_left,
  spleen_left,
  stomach_left,
} from "../auto_consume";
import {
  auto_loadEquipped,
  auto_saveEquipped,
  autoEquip,
  autoEquipToSlot,
  ensureSealClubs,
  possessEquipment,
  possessOutfit,
  wearBlackSunglasses,
} from "../auto_equipment";
import { isAboutToPowerlevel } from "../auto_powerlevel";
import { providePlusCombat, providePlusNonCombat$3 } from "../auto_providers";
import {
  armSoftblock,
  isAnySoftBlockReleased,
  isSoftBlockInPlace,
  solveDelayZone,
} from "../auto_routing";
import { zone_hasLuckyAdventure } from "../auto_zone";
import { auto_combatHandler } from "../combat/auto_combat";
import {
  auto_canUse,
  banisherCombatAction$1,
  banisherCombatString,
  canUse$3,
  combat_status_check,
  getSniffer,
  getTrackedMonsters,
  isSniffed$1,
  replaceMonsterCombatString,
  useInstaKill,
  useItem,
  yellowRayCombatString,
} from "../combat/auto_combat_util";
import { auto_edCombatHandler } from "../combat/paths/auto_combat_ed";
import {
  adjustForCopyIfPossible,
  adjustForWandererCreatorIfPossible,
  auto_copierFightsLeft,
  auto_wandererFightsLeft,
  auto_wantToCopy,
  auto_wantToCreateWanderer,
  heldSummoningItem,
  nextWanderer,
} from "../combat/wanderers/copier";
import {
  desiredDropsFor,
  getDesiredMonsterDropFights,
  getDesiredMonsterFights,
  getEngine,
  getIncompleteQuestTasks,
  isTopLocationToForceNoncombat,
  monsterWants,
  QuestTask,
  runQuestTask,
  taskDesiredEncounters,
  taskLocations,
  turnsSavedByForcingNoncombatHere,
} from "../engine/engine";
import { registerQuestTask } from "../engine/registry";
import {
  autoAdvBypass,
  autoAdvBypass$1,
  CombatMacro,
  CombatMacroReturns,
  CombatMacroState,
  isTrackerMacro,
  RawCombatMacroReturns,
} from "../executors/auto_adventure";
import { handleChoiceAdv } from "../executors/auto_choice_adv";
import {
  TrackerCategory,
  TrackerEntry,
  trackerFieldNames,
  trackerProperty,
} from "../generated/tracker-types";
import {
  acquireHermitItem,
  acquireOrPull,
  auto_buyUpTo,
  auto_mall_price,
  canPull,
  npcStoreDiscountMulti,
  pullXWhenHaveY,
} from "../helpers/auto_acquire";
import { buffMaintain$2 } from "../helpers/auto_buff";
import {
  auto_famWeight,
  auto_have_familiar,
  canChangeToFamiliar,
  handleFamiliar,
  handleFamiliar$1,
  haveSpleenFamiliar,
  is100FamRun,
  pathHasFamiliar,
} from "../helpers/auto_familiar";
import { acquireMP, uneffect } from "../helpers/auto_restore";
import {
  bhy_is_item_valid,
  bhy_usable,
  in_bhy,
} from "../paths/2011/bees_hate_you";
import { in_wotsf } from "../paths/2011/way_of_the_surprising_fist";
import { borisAdjustML, is_boris } from "../paths/2012/avatar_of_boris";
import { in_class_act } from "../paths/2012/class_act";
import {
  in_zombieSlayer,
  zombieSlayer_usable,
} from "../paths/2012/zombie_slayer";
import { is_jarlsberg } from "../paths/2013/avatar_of_jarlsberg";
import { in_class_act_two } from "../paths/2013/class_act_two";
import { in_kolhs } from "../paths/2013/kolhs";
import {
  is_pete,
  pete_peelOutRemaining,
} from "../paths/2014/avatar_of_sneaky_pete";
import { in_heavyrains, rainManSummon } from "../paths/2014/heavy_rains";
import { in_picky } from "../paths/2014/picky";
import {
  handleServant,
  isActuallyEd,
} from "../paths/2015/actually_ed_the_undying";
import { in_ocrs } from "../paths/2015/one_crazy_random_summer";
import { in_nuclear } from "../paths/2016/nuclear_autumn";
import { in_lar } from "../paths/2017/live_ascend_repeat";
import { glover_usable, in_glover } from "../paths/2018/g_lover";
import { in_pokefam } from "../paths/2018/pocket_familiars";
import { bat_skillValid, in_darkGyffte } from "../paths/2019/dark_gyffte";
import { in_koe } from "../paths/2019/kingdom_of_exploathing";
import { tcrs_maximize_with_items } from "../paths/2019/two_crazy_random_summer";
import {
  in_plumber,
  plumber_skillValid,
} from "../paths/2020/path_of_the_plumber";
import { in_wildfire } from "../paths/2021/wildfire";
import { in_robot, robot_cpu } from "../paths/2021/you_robot";
import { in_journeyman } from "../paths/2022/journeyman";
import { in_aosol } from "../paths/2023/avatar_of_shadows_over_loathing";
import { auto_ItemToReplica, in_lol } from "../paths/2023/legacy_of_loathing";
import { in_small } from "../paths/2023/small";
import { in_avantGuard } from "../paths/2024/avant_guard";
import {
  iluh_famAllowed,
  iluh_foodConsumable,
  in_iluh,
} from "../paths/2024/i_love_u_hate";
import {
  in_wereprof,
  is_professor,
  is_werewolf,
  wereprof_usable,
} from "../paths/2024/wereprofessor";
import {
  getZooKickBanish,
  getZooKickInstaKill,
  getZooKickSniff,
  getZooKickYR,
  in_zootomist,
  zoo_hasGraftsLeft,
} from "../paths/2025/zootomist";
import { amw_wantMeat, in_amw } from "../paths/2026/adventurer_meats_world";
import { bluevsred_willEncounterFight } from "../paths/2026/blue_vs_red";
import { inAftercore } from "../paths/casual";
import {
  bridgeGoal,
  fastenerCount,
  L9_smutOrcsWaitingOnML,
  lumberCount,
} from "../quests/level_09";
import { auto_warSide, shouldFarmBattlefieldDrops } from "../quests/level_12";
import { haveEnoughShadowHealingItems, needStarKey } from "../quests/level_13";
import { candyBlock } from "../quests/level_any";
import { auto_check_conditions } from "./auto_conditions";
import { auto_sortedByModifier$3 } from "./auto_list";
import {
  auto_abort,
  auto_log_debug,
  auto_log_error,
  auto_log_info,
  auto_log_warning,
} from "./auto_log";
import { kmailObject } from "./autoscend_record";
import { fileAsMap } from "./kolmafiaUtils";
import { clearSpeculation, Maximizer } from "./maximizer";

//A file full of utility functions which we import into autoscend.ash

export function auto_combatModCap(): number {
  return 32;
}

export function almostRollover(): boolean {
  const warning_time: number = get("tscend_stopMinutesToRollover", 0) * 60;
  const remaining_time: number = rollover() - nowToInt() / 1000;
  if (remaining_time - 300 < warning_time) {
    // Only print debug messages less than 5 minutes before emergency bedtime
    auto_log_debug(
      `Less than ${remaining_time / 60 + 1} min until rollover, bedtime at ${warning_time / 60} min`,
      "blue",
    );
  }
  return remaining_time <= warning_time;
}

export function needToConsumeForEmergencyRollover(): boolean {
  let max_bonus_adv: number =
    Math.round(numericModifier($modifier`Adventures`)) -
    numericModifier("Base", $modifier`Adventures`);
  clearSpeculation();
  for (const [, rec] of maximize("adventures", 0, 0, true, true).entries()) {
    if (rec.item !== $item.none) {
      max_bonus_adv += Math.trunc(rec.score);
    }
  }
  const target_adv: number = 130 - max_bonus_adv;
  auto_log_debug(
    `Max bonus rollover adv: ${max_bonus_adv}, target adv: ${target_adv}`,
    "blue",
  );
  return myAdventures() < target_adv;
}

export function autoMaximize(
  build: (m: Maximizer) => void,
  simulate: boolean,
): boolean {
  const target: Maximizer = new Maximizer();
  build(target);
  const req: string = target.toString();
  if (!simulate) {
    debugMaximize(target, 0);
    tcrs_maximize_with_items(req);
  }
  clearSpeculation();
  return maximize(req, simulate);
}

export function autoMaximize$1(
  build: (m: Maximizer) => void,
  maxPrice: number,
  priceLevel: number,
  simulate: boolean,
): boolean {
  const target: Maximizer = new Maximizer();
  build(target);
  const req: string = target.toString();
  if (!simulate) {
    debugMaximize(target, maxPrice);
    tcrs_maximize_with_items(req);
  }
  clearSpeculation();
  return maximize(req, maxPrice, priceLevel, simulate);
}

function debugMaximize(target: Maximizer, meat: number): void {
  //This function will be removed.
  const debugTarget: Maximizer = target.clone();
  if (!debugTarget.has("Tie")) {
    debugTarget.require("Tie", false);
    auto_log_debug("Added -tie to maximize", "red");
  }
  const req: string = debugTarget.toString();
  auto_log_info(`Desired maximize: ${req}`, "blue");
  let situation: string = ` ${myClass()} ${myPath().name} ${mySign()}`;
  if (inHardcore()) {
    situation = `Hardcore${situation}`;
  } else {
    situation = `Softcore${situation}`;
  }
  situation += ` ${todayToString()} ${timeToString()}`;
  const acquired: Effect[] = [$effect.none];
  let tableDo: string = `<table border=1><tr><td colspan=3>Accepted: Maximizing: ${req}</td><td colspan=3>${situation}</td></tr>`;
  let tableDont: string = `<table border=1><tr><td colspan=3>Rejected: Maximizing: ${req}</td><td colspan=3>${situation}</td></tr>`;
  tableDo +=
    "<tr><td>Score</td><td>Effect</td><td>Command</td><td>Skill</td><td>Item</td><td>Display</td></tr>";
  tableDont +=
    "<tr><td>Score</td><td>Effect</td><td>Command</td><td>Skill</td><td>Item</td><td>Display</td></tr>";

  for (const [, entry] of maximize(req, 0, 0, true, true).entries()) {
    let output: string = "";

    entry.display = entry.display.replaceAll("<html>", "");
    entry.display = entry.display.replaceAll("</html>", "");

    if (entry.skill !== $skill.none) {
      output += `Skill(${entry.skill}) `;
    }
    if (entry.command !== "") {
      output += `Command(${entry.command}) `;
    }
    const display: string = `Display(${entry.display}) `;
    if (entry.item !== $item.none) {
      output += `Item(${entry.item}) `;
    }
    if (entry.effect !== $effect.none) {
      output += `Effect(${entry.effect}) `;
    }
    output += `Score(${entry.score})`;

    let doThis: boolean = true;
    if (entry.score <= 0) {
      doThis = false;
    }
    if (entry.command.startsWith("uneffect ")) {
      doThis = false;
    }
    if (entry.display.startsWith("uneffect ")) {
      doThis = false;
    }
    if (entry.display.includes("<font color=gray>")) {
      doThis = false;
    }
    if (entry.skill !== $skill.none) {
      if (turnsPerCast(entry.skill) <= 0) {
        doThis = false;
      }
      if (advCost(entry.skill) > 0) {
        doThis = false;
      }
      if (lightningCost(entry.skill) > myLightning()) {
        doThis = false;
      }
      if (mpCost(entry.skill) > myMp()) {
        doThis = false;
      }
      if (rainCost(entry.skill) > myRain()) {
        doThis = false;
      }
      if (soulsauceCost(entry.skill) > mySoulsauce()) {
        doThis = false;
      }
      if (thunderCost(entry.skill) > myThunder()) {
        doThis = false;
      }
    } else {
      //If not a skill, is it an item?
      if (entry.item !== $item.none) {
        if (entry.display.startsWith("drink ")) {
          doThis = false;
        }
        if (entry.display.startsWith("eat ")) {
          doThis = false;
        }
        if (entry.display.startsWith("play ")) {
          doThis = false;
        }
        if (entry.display.startsWith("bind ")) {
          doThis = false;
        }
        if (entry.display.startsWith("cast 1 Bind ")) {
          doThis = false;
        }
        if (entry.display.startsWith("chew ")) {
          doThis = false;
        }
        //Mafia likes to recommend pirate Ephemera that we can not buy.
        if (
          $items`pirate tract, pirate pamphlet, pirate brochure`.includes(
            entry.item,
          ) &&
          (myAscensions() !== get("lastPirateEphemeraReset") ||
            entry.item !== toItem(get("lastPirateEphemera")))
        ) {
          doThis = false;
        }

        if (entry.display.startsWith("make ")) {
          //We can this make item.
          doThis = false;
        }
        if (entry.display.startsWith("use ")) {
          //We have this item
        }
        if (entry.display.startsWith("buy ")) {
          //We can buy this item
          if (npcPrice(entry.item) > meat) {
            doThis = false;
          }
        }
      } else {
        //Not a skill or item, what is it?
        if (entry.display.startsWith("telescope ")) {
        } else if (entry.display.startsWith("grim init ")) {
        } else if (entry.display.startsWith("unequip ")) {
        } else if (entry.display.startsWith("familiar ")) {
        } else if (entry.display.startsWith("bjorn ")) {
        } else {
          doThis = false;
        }
      }
    }

    if (acquired.includes(entry.effect) && entry.effect !== $effect.none) {
      doThis = false;
    }
    if (entry.effect !== $effect.none && haveEffect(entry.effect) > 0) {
      doThis = false;
    }

    let curTable: string = `<td>${entry.score}</td>`;
    curTable += `<td>${entry.effect}</td>`;
    curTable += `<td>&nbsp;${entry.command}</td>`;
    curTable += `<td>${entry.skill}</td>`;
    curTable += `<td>${entry.item}</td>`;
    curTable += `<td>&nbsp;${entry.display}</td>`;

    if (doThis) {
      acquired.push(entry.effect);
      output = `USE: ${output}`;
      tableDo += `<tr>${curTable}</tr>`;
    } else {
      output = `REJECT: ${output}`;
      tableDont += `<tr>${curTable}</tr>`;
    }
    auto_log_info(output, "blue");
    auto_log_info(display, "green");
  }

  tableDo += "</table>";
  tableDont += "</table>";
  printHtml(tableDo);
  printHtml(tableDont);
}

function safeString(input: string): string {
  return input.replaceAll(/[\\,:]/g, (match) => `\\${match}`);
}

export type { TrackerCategory, TrackerEntry };

// A field that's absent (an omitted optional field) or KoLmafia's "none" singleton for its
// type both mean "nothing to show here" - render either as a blank cell rather than the
// literal word "none".
function trackerFieldText(value: string | MafiaClass | undefined): string {
  if (value === undefined) {
    return "";
  }
  const text = String(value);
  return text === "none" ? "" : text;
}

export function handleTracker(
  entry: TrackerEntry | ((state?: CombatMacroState) => TrackerEntry),
  state?: CombatMacroState,
): void {
  const resolved = typeof entry === "function" ? entry(state) : entry;
  const fields = resolved as unknown as Record<
    string,
    string | MafiaClass | undefined
  >;
  const property = trackerProperty[resolved.tracker];

  const parts: string[] = [myDaycount().toString()];
  for (const name of trackerFieldNames[resolved.tracker]) {
    parts.push(safeString(trackerFieldText(fields[name])));
  }
  parts.push(myTurncount().toString());

  const entries: string[] = getProperty(property)
    .split(/(?<!\\), /)
    .filter(Boolean);

  entries.push(`(${parts.join(":")})`);

  set(property, entries.join(", "));
}

export function organsFull(): boolean {
  if (myFullness() < fullnessLimit()) {
    return false;
  }
  if (myInebriety() < inebrietyLimit()) {
    return false;
  }
  if (mySpleenUse() < spleenLimit()) {
    return false;
  }
  return true;
}

const defaults: Map<string, Map<string, string>> = fileAsMap(
  "data/defaults.txt",
  [String, String, String],
);

export function backupSetting(setting: string, newValue: string): boolean {
  let found: number = 0;
  let oldValue: string = "";
  for (const [, _v0] of defaults) {
    for (const [name] of _v0) {
      if (name === setting) {
        found = 1;
        oldValue = getProperty(name);
      }
    }
  }

  if (oldValue === "") {
    oldValue = "__BLANK__";
  }

  if (found === 1) {
    if (getProperty(setting) === newValue) {
      return false;
    }

    if (getProperty(`tscend_backup_${setting}`) === "") {
      set(`tscend_backup_${setting}`, oldValue);
    }
    set(setting, newValue);
    return true;
  }
  set(setting, newValue);
  return false;
}

export function restoreAllSettings(): boolean {
  let retval: boolean = false;
  for (const [, _v0] of defaults) {
    for (const [name] of _v0) {
      retval = toBoolean(toInt(retval) | toInt(restoreSetting(name)));
    }
  }

  return retval;
}

export function restoreSetting(setting: string): boolean {
  if (getProperty(`tscend_backup_${setting}`) !== "") {
    if (getProperty(`tscend_backup_${setting}`) === "__BLANK__") {
      set(setting, "");
    } else {
      set(setting, getProperty(`tscend_backup_${setting}`));
    }
    removeProperty(`tscend_backup_${setting}`);
    return true;
  }

  return false;
}

export function loopHandler(
  turnSetting: string,
  counterSetting: string,
  abortMessage: string,
  threshold: number,
): boolean {
  if (myTurncount() === toInt(getProperty(turnSetting))) {
    set(counterSetting, toInt(getProperty(counterSetting)) + 1);
    if (toInt(getProperty(counterSetting)) > threshold) {
      auto_abort(abortMessage);
    }
    return true;
  } else {
    set(turnSetting, myTurncount());
    set(counterSetting, 0);
  }
  return false;
}

function loopHandlerDelay(
  counterSetting: string,
  threshold: number = 3,
): boolean {
  if (toInt(getProperty(counterSetting)) >= threshold) {
    set(counterSetting, toInt(getProperty(counterSetting)) - 1);
    return true;
  }
  return false;
}

export function loopHandlerDelayAll(): boolean {
  const boo: boolean = loopHandlerDelay("_tscend_lastABooCycleFix");
  const digitize: boolean = loopHandlerDelay("_tscend_digitizeAssassinCounter");
  return boo || digitize;
}

export function autoCraft(
  mode: string,
  count_1: number,
  item1: Item,
  item2: Item,
): number {
  if (mode === "combine" && !knollAvailable()) {
    if (myMeat() < 10 * count_1) {
      auto_log_warning(
        `Count not combine ${item1} and ${item2} due to lack of meat paste.`,
        "red",
      );
      return 0;
    }
    const need: number = Math.max(0, count_1 - itemAmount($item`meat paste`));
    if (need > 0) {
      cliExecute(`make ${need} meat paste`);
    }
  }
  return craft(mode, count_1, item1, item2);
}

export function internalQuestStatus(prop: string): number {
  const status: string = getProperty(prop);
  if (status === "unstarted") {
    return -1;
  }
  if (status === "started") {
    return 0;
  }
  if (status === "finished") {
    //Does not handle quests with over 9998 steps. That\'s the Gnome letter quest, yes?
    return 9999;
  }
  if (status.startsWith("step")) {
    return parseInt(status.slice(4));
  }
  return -1;
}

export function prepareYellowRayNextCombat(
  estimatedTurnsSaves: number,
  speculating: boolean = false,
): boolean {
  const allowedSizedDiet =
    estimatedTurnsSaves / Math.max(3, get("tscend_consumeMinAdvPerFill", 0.0));
  //with values like 10 to 20 turns saved, not checking get_property("tscend_consumeMinAdvPerFill").to_float()
  if (
    can_consume() &&
    auto_canChew($item`spooky jelly`) &&
    allowedSizedDiet >= $item`spooky jelly`.spleen &&
    spleen_left() >= $item`spooky jelly`.spleen &&
    acquireOrPull($item`spooky jelly`, speculating) &&
    (speculating || autoChew(1, $item`spooky jelly`))
  ) {
    return true;
  }

  const canJelly =
    can_consume() &&
    allowedSizedDiet >= $item`mixed berry jelly`.spleen &&
    auto_canChew($item`mixed berry jelly`) &&
    spleen_left() >= $item`mixed berry jelly`.spleen;

  if (
    (!canJelly || itemAmount($item`mixed berry jelly`) === 0) &&
    can_consume() &&
    allowedSizedDiet >= $item`toxic asset`.spleen &&
    auto_canChew($item`toxic asset`) &&
    spleen_left() >= $item`toxic asset`.spleen &&
    InterestingCoin.acquireInterestingItem($item`toxic asset`, speculating) &&
    (speculating || autoChew(1, $item`toxic asset`))
  ) {
    return true;
  }

  if (
    canJelly &&
    acquireOrPull($item`mixed berry jelly`, speculating) &&
    (speculating || autoChew(1, $item`mixed berry jelly`))
  ) {
    return true;
  }

  if (
    can_consume() &&
    allowedSizedDiet >= $item`toast with spooky jelly`.spleen &&
    auto_canEat($item`toast with spooky jelly`) &&
    stomach_left() >= $item`toast with spooky jelly`.fullness &&
    acquireOrPull($item`toast with spooky jelly`, speculating) &&
    (speculating || autoEat(1, $item`toast with spooky jelly`))
  ) {
    return true;
  }

  return false;
}

export function isYellowRayingNextCombat(): boolean {
  return (
    get("mixedBerryJellyUses") > 0 ||
    get("_spookyJellyUses") > 0 ||
    get("toxicAssetCharges", 0) > 0
  );
}

export function canYellowRay(target: Monster = $monster.none): boolean {
  // Use this to determine if it is safe to enter a yellow ray combat.
  if (isYellowRayingNextCombat()) {
    return true;
  }

  if (in_pokefam()) {
    return false;
  }

  if (haveEffect($effect`Everything Looks Yellow`) <= 0) {
    // parka has 100 turn cooldown, but is a free-kill and has 0 meat cost, so prioritised over yellow rocket
    if (
      Parka.hasParka() &&
      auto_is_valid$2($skill`Spit jurassic acid`) &&
      hasTorso()
    ) {
      return (
        yellowRayCombatString(
          target,
          false,
          $monsters`bearpig topiary animal, elephant (meatcar?) topiary animal, spider (duck?) topiary animal, knight (Snake)`.includes(
            target,
          ),
        ) !== undefined
      );
    }
    // Get a yellow rocket if we don't have a parka
    if (
      itemAmount($item`Clan VIP Lounge key`) > 0 &&
      get("_fireworksShop") &&
      itemAmount(
        // in a clan that has the Underground Fireworks Shop
        $item`yellow rocket`,
      ) === 0 &&
      auto_is_valid(
        // Don't buy if we already have one
        $item`yellow rocket`,
      ) &&
      myMeat() >
        npcPrice(
          // or if it's not valid
          $item`yellow rocket`,
        ) +
          meatReserve()
    ) {
      cliExecute(`acquire ${$item`yellow rocket`}`);
    }
    // Yellow rocket has the lowest cooldown, and is unlimited, so prioritize over other sources
    if (
      itemAmount($item`yellow rocket`) > 0 &&
      auto_is_valid($item`yellow rocket`) &&
      yellowRayCombatString(
        target,
        false,
        $monsters`bearpig topiary animal, elephant (meatcar?) topiary animal, spider (duck?) topiary animal, knight (Snake)`.includes(
          target,
        ),
      ) !== undefined
    ) {
      return true;
    }
    // acquire a spitball if we haven't gotten any of the above
    if (
      AprilShower.haveAprilShowerShield() &&
      itemAmount(
        //need April Shower Thoughts Shield
        $item`spitball`,
      ) === 0 &&
      auto_is_valid(
        //don't buy if we already have one
        $item`spitball`,
      ) &&
      itemAmount(
        //or if it's not valid
        $item`glob of wet paper`,
      ) > 0
    ) {
      //need at least 1 glob of wet paper to buy one
      if (buy($coinmaster`Using your Shower Thoughts`, 1, $item`spitball`)) {
        handleTracker({
          tracker: "iotmsUsed",
          iotm: $item`April Shower Thoughts shield`,
          detail: $item`spitball`.toString(),
        });
      }
    }
    // Spitball from April Shower Thoughts Shiled has a 100 turn cd, but is a free-kill but is not unlimited
    if (auto_is_valid($item`spitball`) && itemAmount($item`spitball`) > 0) {
      return (
        yellowRayCombatString(
          target,
          false,
          $monsters`bearpig topiary animal, elephant (meatcar?) topiary animal, spider (duck?) topiary animal, knight (Snake)`.includes(
            target,
          ),
        ) !== undefined
      );
    }
    // roman candelabra, also a 75 turn cooldown
    if (
      Roman.haveRoman() &&
      auto_can_equip($item`Roman Candelabra`) &&
      auto_is_valid$2($skill`Blow the Yellow Candle!`)
    ) {
      return (
        yellowRayCombatString(
          target,
          false,
          $monsters`bearpig topiary animal, elephant (meatcar?) topiary animal, spider (duck?) topiary animal, knight (Snake)`.includes(
            target,
          ),
        ) !== undefined
      );
    }

    if (Retrocape.hasRetrocape()) {
      return (
        yellowRayCombatString(
          target,
          false,
          $monsters`bearpig topiary animal, elephant (meatcar?) topiary animal, spider (duck?) topiary animal, knight (Snake)`.includes(
            target,
          ),
        ) !== undefined
      );
    }

    if (canChangeToFamiliar($familiar`Crimbo Shrub`)) {
      if (itemAmount($item`box of old Crimbo decorations`) === 0) {
        const curr: Familiar = myFamiliar();
        useFamiliar($familiar`Crimbo Shrub`);
        useFamiliar(curr);
      }
      if (get("shrubGifts") !== "yellow" && !get("_shrubDecorated")) {
        visitUrl("inv_use.php?pwd=&which=3&whichitem=7958");
        visitUrl(
          "choice.php?pwd=&whichchoice=999&option=1&topper=1&lights=1&garland=1&gift=1",
        );
      }
    }

    if (
      !get("_internetViralVideoBought") &&
      itemAmount(
        //can only buy 1 per day
        $item`BACON`,
      ) >= 20 &&
      auto_is_valid(
        //it costs 20 bacon
        $item`viral video`,
      ) &&
      !in_koe()
    ) {
      //bacon store is unreachable in kingdom of exploathing
      //do not bother buying it if it is not valid
      create(1, $item`viral video`);
    }
  }
  // Pulled Yellow Taffy	- How do we handle the underwater check?
  // He-Boulder?			- How do we do this?
  return (
    yellowRayCombatString(
      target,
      false,
      $monsters`bearpig topiary animal, elephant (meatcar?) topiary animal, spider (duck?) topiary animal, knight (Snake)`.includes(
        target,
      ),
    ) !== undefined
  );
}

export function auto_combat_appearance_rates(
  place: Location,
  queue: boolean,
): Map<Monster, number> {
  //return probability of fighting each monster if the encounter is not a noncombat
  //appearance_rates includes noncombat chance for $monster[none]
  const res_including_noncombat: Map<Monster, number> = new Map(
    Object.entries(appearanceRates(place, queue)).map(([_k, _v]) => [
      Monster.get(_k),
      _v,
    ]),
  );
  const res_excluding_noncombat: Map<Monster, number> = new Map();

  const noncombat_frequency: number =
    res_including_noncombat.get($monster.none) ?? 0.0;
  if (noncombat_frequency === 0 || noncombat_frequency >= 100) {
    return res_including_noncombat;
  }

  for (const [mob, freq] of res_including_noncombat) {
    if (mob !== $monster.none) {
      res_excluding_noncombat.set(
        mob,
        (freq / (100 - noncombat_frequency)) * 100,
      );
    }
  }
  return res_excluding_noncombat;
}

export function auto_combat_appearance_rates$1(
  place: Location,
): Map<Monster, number> {
  return auto_combat_appearance_rates(place, false);
}

export function auto_zonePhylumPercent(
  loc: Location,
  phylums: Phylum[],
): number {
  // Returns the % of encounter frequency for these phylums
  let matchingFreq: number = 0;

  for (const [mon, freq] of auto_combat_appearance_rates$1(loc)) {
    if (freq <= 0) {
      continue;
    }

    if (phylums.includes(mon.phylum)) {
      matchingFreq += freq;
    }
  }

  return matchingFreq / 100;
}

export function auto_banishesUsedAt(loc: Location): string[] {
  function auto_reallyBanishesUsedAt(loc: Location): string[] {
    const banished: string = get("banishedMonsters");
    const banishList: string[] = banished.split(":");
    const atLoc: Monster[] = getMonsters(loc);
    const used: string[] = [];

    for (let i: number = 0; i + 1 < banishList.length; i = i + 3) {
      const curMon: Monster = Monster.get(banishList[i]);
      const curUsed: string = banishList[i + 1];

      for (const mon of atLoc) {
        if (mon === curMon) {
          used.push(curUsed);
        }
      }
    }
    return used;
  }

  if (
    $locations`Next to that Barrel with Something Burning in it, Out by that Rusted-Out Car, Over Where the Old Tires Are, Near an Abandoned Refrigerator`.includes(
      loc,
    )
  ) {
    const gremlinBanishes: string[] = [];
    for (const l of $locations`Next to that Barrel with Something Burning in it, Out by that Rusted-Out Car, Over Where the Old Tires Are, Near an Abandoned Refrigerator`) {
      const used: string[] = auto_reallyBanishesUsedAt(l);
      for (const s of used) {
        gremlinBanishes.push(s);
      }
    }
    return gremlinBanishes;
  }
  return auto_reallyBanishesUsedAt(loc);
}

export function auto_wantToBanish(enemy: Monster, loc: Location): boolean {
  if ((appearanceRates(loc)[enemy.toString()] ??= 0.0) <= 0) {
    return false;
  }
  return auto_getMonsters("banish", loc).includes(enemy);
}

export function auto_wantToBanish$1(
  enemyphylum: Phylum,
  loc: Location,
): boolean {
  if (get("tscend_dontPhylumBanish", false)) {
    return false;
  }
  return auto_getPhylum("banish", loc).includes(enemyphylum);
}

function canBanish(enemy: Monster, loc: Location): boolean {
  return banisherCombatAction$1(enemy, loc) !== undefined;
}

function canBanish$1(enemyphylum: Phylum, loc: Location): boolean {
  return banisherCombatString(enemyphylum, loc) !== undefined;
}

function adjustForBanish(combat_string: RawCombatMacroReturns): boolean {
  if (combat_string === `skill${$skill`%fn, Release the Patriotic Screech!`}`) {
    return useFamiliar($familiar`Patriotic Eagle`);
  }
  if (combat_string === `skill${$skill`Mark Your Territory`}`) {
    return autoDrink(1, $item`pheromone cocktail`);
  }
  if (combat_string === $skill`Throw Latte on Opponent`) {
    return autoEquip($item`latte lovers member's mug`);
  }
  if (combat_string === $skill`Give Your Opponent the Stinkeye`) {
    return autoEquip($item`stinky cheese eye`);
  }
  if (combat_string === $skill`Creepy Grin`) {
    return autoEquip($item`V for Vivala mask`);
  }
  if (combat_string === $skill`Show them your ring`) {
    return autoEquip($item`mafia middle finger ring`);
  }
  if (combat_string === $skill`Batter Up!`) {
    cliExecute("acquire 1 seal-clubbing club");
    ensureSealClubs();
    return true;
  }
  if (combat_string === $skill`Talk About Politics`) {
    return autoEquip($item`Pantsgiving`);
  }
  if (combat_string === $skill`Heartstone: %banish`) {
    return autoEquip($item`Heartstone`);
  }
  if (combat_string === $skill`Reflex Hammer`) {
    return autoEquip($item`Lil' Doctor™ bag`);
  }
  if (combat_string === $skill`Show your boring familiar pictures`) {
    return autoEquip($item`familiar scrapbook`);
  }
  if (combat_string === $skill`Spring Kick`) {
    return autoEquip($item`spring shoes`);
  }
  if (combat_string === $skill`Use the Force`) {
    return autoEquipToSlot(
      $slot`weapon`,
      wrap_item($item`Fourth of May Cosplay Saber`),
    );
  }
  if (combat_string === $skill`KGB tranquilizer dart`) {
    return autoEquip($item`Kremlin's Greatest Briefcase`);
  }
  if (combat_string === $skill`Beancannon`) {
    for (const beancan of $items`Frigid Northern Beans, Heimz Fortified Kidney Beans, Hellfire Spicy Beans, Mixed Garbanzos and Chickpeas, Pork 'n' Pork 'n' Pork 'n' Beans, Shrub's Premium Baked Beans, Tesla's Electroplated Beans, Trader Olaf's Exotic Stinkbeans, World's Blackest-Eyed Peas`) {
      if (autoEquip(beancan)) {
        return true;
      }
    }
    return false;
  }
  if (combat_string === $skill`Monkey Slap`) {
    return autoEquip($item`cursed monkey's paw`);
  }
  if (combat_string === $skill`Sea *dent: Throw a Lightning Bolt`) {
    return autoEquip($item`Monodent of the Sea`);
  }
  if (
    combat_string === `item ${$item`handful of split pea soup`}` &&
    itemAmount($item`handful of split pea soup`) === 0
  ) {
    return create(1, $item`handful of split pea soup`);
  }
  if (
    combat_string === $skill`Breathe Out` &&
    SpaceJelly.breatheOutsLeft() === 0 &&
    availableAmount($item`hot jelly`) > 0 &&
    spleen_left() > 1
  ) {
    return autoChew(1, $item`hot jelly`);
  }
  if (
    combat_string === $skill`Punch Out your Foe` &&
    AutoLeprecondo.punchOutsLeft() === 0 &&
    availableAmount($item`scoop of pre-workout powder`) > 0 &&
    spleen_left() > 3
  ) {
    return autoChew(1, $item`scoop of pre-workout powder`);
  }
  return true;
}

export function adjustForBanishIfPossible(
  enemy: Monster,
  loc: Location,
): boolean {
  if (canBanish(enemy, loc)) {
    const banish_string: RawCombatMacroReturns = banisherCombatAction$1(
      enemy,
      loc,
    );
    auto_log_info(
      `Adjusting to have banisher available for ${enemy}: ${resolveCombatAction(banish_string)}`,
      "blue",
    );
    return adjustForBanish(banish_string);
  }
  return false;
}

export function adjustForBanishIfPossible$1(
  enemyphylum: Phylum,
  loc: Location,
): boolean {
  if (canBanish$1(enemyphylum, loc)) {
    const banish_string: RawCombatMacroReturns = banisherCombatString(
      enemyphylum,
      loc,
    );
    auto_log_info(
      `Adjusting to have phylum banisher available for ${enemyphylum}: ${resolveCombatAction(banish_string)}`,
      "blue",
    );
    return adjustForBanish(banish_string);
  }
  return false;
}
export function auto_forceFreeRun(combat: boolean): boolean {
  if (get("tscend_forceFreeRun", false) && combat) {
    set("tscend_forceFreeRun", false); //want to reset as soon as we see it as true while in combat
    return true;
  }
  if (get("tscend_forceFreeRun", false)) {
    //don't need to reset it because we haven't taken a turn to freeRun yet
    return true;
  }
  return false;
}

// If we may encounter this monster here, eg through a choice that we can't avoid
function canEncounterNaturally(enemy: Monster, loc: Location): boolean {
  // we are already fighting it, so the zone's appearance rates have nothing to say about it
  if (
    $monster`some fish` === enemy &&
    auto_parseFightActions().includes($skill`Sea *dent: Talk to Some Fish`)
  ) {
    return true;
  }
  if (
    $monsters`Protagonist, Burly Sidekick, MagiMechTech MechaMech, Spunky Princess, Quiet Healer`.includes(
      enemy,
    ) &&
    loc === $location`The Penultimate Fantasy Airship`
  ) {
    return true;
  }

  return (appearanceRates(loc)[enemy.toString()] ??= 0.0) > 0;
}

export function auto_wantToFreeRun(enemy: Monster, loc: Location): boolean {
  if (
    (!canEncounterNaturally(enemy, loc) &&
      !combat_status_check("adventureBypass")) ||
    (currentRound() > 0 && isFreeMonster(enemy, loc))
  ) {
    return false;
  }
  return auto_getMonsters("freerun", loc).includes(enemy);
}

function canFreeRun(enemy: Monster, loc: Location): boolean {
  // pokefam cannot use skills or items
  return !in_pokefam();
}
// monsters that we want to run away from before banishing
export function freeRunCombatStringPreBanish(
  enemy: Monster,
  loc: Location,
  inCombat: boolean,
): CombatMacroReturns {
  if (isFreeMonster(enemy, loc)) {
    return undefined;
  }
  if (is_werewolf()) {
    //can't freerun as a Werewolf in WereProfessor
    return undefined;
  }
  // Prefer some specalized free run items before other sources
  if (!inAftercore() && haveEffect($effect`Everything Looks Green`) === 0) {
    // todo: other ghosts
    if (
      isGhost(enemy) &&
      canUse$3($item`T.U.R.D.S. Key`) &&
      itemAmount($item`T.U.R.D.S. Key`) > 0
    ) {
      return useItem($item`T.U.R.D.S. Key`, inCombat);
    }
    //free runaway against pygmies. accelerates hidden city quest
    if (
      canUse$3($item`short writ of habeas corpus`) &&
      itemAmount($item`short writ of habeas corpus`) > 0 &&
      enemy.name.split(" ").includes("pygmy") &&
      canFreeRun(enemy, myLocation())
    ) {
      return useItem($item`short writ of habeas corpus`, inCombat);
    }
  }

  return undefined;
}

export function hasFreeRunQueued(): Skill | Item | undefined {
  // If we have a free run queued up that we should use ASAP as it has a cooldown
  // Only freeruns that are infinite uses, should appear in here.
  if (have($effect`Everything Looks Green`)) return undefined;
  if (SpringShoes.haveSpringShoes() && auto_is_valid$2($skill`Spring Away`)) {
    return $skill`Spring Away`;
  }

  if (Roman.haveRoman() && auto_is_valid$2($skill`Blow the Green Candle!`)) {
    return $skill`Blow the Green Candle!`;
  }

  return undefined;
}

export function freeRunCombatAction(
  enemy: Monster,
  loc: Location,
  inCombat: boolean,
): RawCombatMacroReturns {
  if (isFreeMonster(enemy, myLocation())) {
    return undefined;
  }
  if (is_werewolf()) {
    //can't freerun as a Werewolf in WereProfessor
    return undefined;
  }
  const pre_banish: RawCombatMacroReturns = freeRunCombatStringPreBanish(
    enemy,
    loc,
    inCombat,
  );
  if (pre_banish !== undefined) {
    return pre_banish;
  }
  if (
    !inAftercore() &&
    ((get("_seadentWaveUsed") && get("_seadentWaveZone") === loc) ||
      loc.environment === "underwater")
  ) {
    // 80% chance to freerun when underwater
    // We prioritize it because it's really situational and we'd likely save free runs
    if (canUse$3($item`ink bladder`) && itemAmount($item`ink bladder`) > 0) {
      return $item`ink bladder`;
    }
  }
  //Standard free-runs
  if (!inAftercore() && haveEffect($effect`Everything Looks Green`) === 0) {
    if (SpringShoes.haveSpringShoes() && auto_is_valid$2($skill`Spring Away`)) {
      if (!inCombat) {
        autoEquip($item`spring shoes`);
        wearBlackSunglasses();
        return $skill`Spring Away`;
      } else {
        if (auto_canUse($skill`Spring Away`)) {
          return $skill`Spring Away`;
        }
      }
    }

    if (Roman.haveRoman() && auto_is_valid$2($skill`Blow the Green Candle!`)) {
      if (!inCombat) {
        autoEquip($item`Roman Candelabra`);
        wearBlackSunglasses();
        return $skill`Blow the Green Candle!`;
      } else {
        if (auto_canUse($skill`Blow the Green Candle!`)) {
          return $skill`Blow the Green Candle!`;
        }
      }
    }

    for (const it of $items`green smoke bomb, tattered scrap of paper, GOTO`) {
      if (canUse$3(it) && itemAmount(it) > 0) {
        if (!inCombat) {
          wearBlackSunglasses();
        }
        return useItem(it, inCombat);
      }
    }
  }

  if (
    // Only if we're not trying to raise a fam
    !zoo_hasGraftsLeft() &&
    !is_professor() &&
    canChangeToFamiliar($familiar`Frumious Bandersnatch`)
  ) {
    // TODO add fam weight buffing
    const banderRunsLeft: number =
      Math.floor(auto_famWeight($familiar`Frumious Bandersnatch`) / 5) -
      get("_banderRunaways");
    if (!inCombat) {
      if (
        auto_have_skill($skill`The Ode to Booze`) &&
        banderRunsLeft > 0 &&
        (haveEffect($effect`Ode to Booze`) > 0 ||
          buffMaintain$2($effect`Ode to Booze`)) &&
        handleFamiliar$1($familiar`Frumious Bandersnatch`)
      ) {
        // update familiar already called in pre-adv so have to force.
        useFamiliar($familiar`Frumious Bandersnatch`);
        return {
          macro: "runaway",
          tracker: {
            tracker: "freeRuns",
            monster: enemy,
            source: $familiar`Frumious Bandersnatch`.toString(),
          },
        };
      }
    } else {
      if (
        myFamiliar() === $familiar`Frumious Bandersnatch` &&
        haveEffect($effect`Ode to Booze`) > 0 &&
        banderRunsLeft > 0
      ) {
        return {
          macro: "runaway",
          tracker: {
            tracker: "freeRuns",
            monster: enemy,
            source: $familiar`Frumious Bandersnatch`.toString(),
          },
        };
      }
    }
  }

  if (
    // Only if we're not trying to raise a fam
    !zoo_hasGraftsLeft() &&
    !is_professor() &&
    canChangeToFamiliar($familiar`Pair of Stomping Boots`)
  ) {
    // TODO add fam weight buffing
    // boots and bander share same counter
    const banderRunsLeft: number =
      Math.floor(auto_famWeight($familiar`Pair of Stomping Boots`) / 5) -
      get("_banderRunaways");
    if (!inCombat) {
      if (
        banderRunsLeft > 0 &&
        handleFamiliar$1($familiar`Pair of Stomping Boots`)
      ) {
        // update familiar already called in pre-adv so have to force.
        useFamiliar($familiar`Pair of Stomping Boots`);
        return {
          macro: "runaway",
          tracker: {
            tracker: "freeRuns",
            monster: enemy,
            source: $familiar`Pair of Stomping Boots`.toString(),
          },
        };
      }
    } else {
      if (
        myFamiliar() === $familiar`Pair of Stomping Boots` &&
        banderRunsLeft > 0
      ) {
        return {
          macro: "runaway",
          tracker: {
            tracker: "freeRuns",
            monster: enemy,
            source: $familiar`Pair of Stomping Boots`.toString(),
          },
        };
      }
    }
  }

  if (NavelRing.hasNavelRing()) {
    // currently only prioritize equipping if at least 80% chance of free run away
    if (!inCombat && NavelRing.navelFreeRunChance() >= 80) {
      if (in_lol()) {
        autoEquip($item`replica navel ring of navel gazing`);
      } else {
        autoEquip($item`navel ring of navel gazing`);
      }
      return {
        macro: "runaway",
        tracker: {
          tracker: "freeRuns",
          monster: enemy,
          source: $item`navel ring of navel gazing`.toString(),
        },
      };
    } else {
      // Use at 80% chance of a frre run, or above 10% chance when level 13
      if (
        (haveEquipped($item`navel ring of navel gazing`) ||
          haveEquipped($item`replica navel ring of navel gazing`)) &&
        NavelRing.navelFreeRunChance() > (myLevel() >= 13 ? 10 : 80)
      ) {
        return {
          macro: "runaway",
          tracker: {
            tracker: "freeRuns",
            monster: enemy,
            source: $item`navel ring of navel gazing`.toString(),
          },
        };
      }
    }
  }

  if (auto_canUse($skill`Peel Out`) && pete_peelOutRemaining() > 0) {
    return $skill`Peel Out`;
  }
  // these free runs also banish, which is wasted on a monster the zone was never going to spawn
  const banishWouldStick: boolean =
    (appearanceRates(loc)[enemy.toString()] ?? 0.0) > 0;
  // Bowling ball is a banish as well, but is available enough that we want to use it as a free run source too
  // bowling ball is only in inventory if it is available to use in combat. While on cooldown, it is not in inventory
  if (
    banishWouldStick &&
    (inCombat
      ? auto_have_skill($skill`Bowl a Curveball`)
      : itemAmount($item`cosmic bowling ball`) > 0) &&
    auto_is_valid$2($skill`Bowl a Curveball`)
  ) {
    return $skill`Bowl a Curveball`;
  }
  // We have a lot of banishes - we can use handful of split pea soup as runaway, but not our last
  const potential_split_pea_soup: number =
    availableAmount($item`whirled peas`) / 2 +
    availableAmount($item`handful of split pea soup`);
  if (
    banishWouldStick &&
    potential_split_pea_soup > 1 &&
    auto_is_valid($item`handful of split pea soup`)
  ) {
    return $item`handful of split pea soup`;
  }
  //Non-standard free-runs
  if (!inAftercore()) {
    for (const it of $items`giant eraser`) {
      //assuming additional ones will be added, eventually
      if (canUse$3(it) && itemAmount(it) > 0) {
        return useItem(it, inCombat);
      }
    }
  }

  return undefined;
}

export function adjustForFreeRunIfPossible(
  enemy: Monster,
  loc: Location,
): boolean {
  if (canFreeRun(enemy, loc)) {
    const free_run_string: RawCombatMacroReturns = freeRunCombatAction(
      enemy,
      loc,
      false,
    );
    if (free_run_string !== undefined) {
      auto_log_info(
        `Adjusted to have free run available for ${enemy}: ${resolveCombatAction(free_run_string)}`,
        "blue",
      );
      return true;
    }
  }
  return false;
}

function adjustForYellowRay(combat_string: RawCombatMacroReturns): boolean {
  //Adjust equipment/familiars to have access to the desired Yellow Ray
  // No Everything Looks Yellow from these
  if (
    !$skills`Asdon Martin: Missile Launcher, Northern Explosion, Feel Envy, Use the Force, Shocking Lick`.includes(
      combat_string as Skill,
    )
  ) {
    wearBlackSunglasses();
  }
  if (combat_string === $skill`Open a Big Yellow Present`) {
    handleFamiliar("yellowray");
    return true;
  }
  if (combat_string === $skill`Use the Force`) {
    return autoEquipToSlot(
      $slot`weapon`,
      wrap_item($item`Fourth of May Cosplay Saber`),
    );
  }
  if (combat_string === $skill`Spit jurassic acid`) {
    Parka.configureParka("acid");
  }
  if (combat_string === $skill`Unleash the Devil's Kiss`) {
    Retrocape.configureRetrocape("heck", "kiss");
  }
  if (combat_string === $skill`Blow the Yellow Candle!`) {
    return autoEquipToSlot($slot`off-hand`, wrap_item($item`Roman Candelabra`));
  }
  // craft and consume 9-volt battery if we are using shocking lick and don't have any charges already
  if (
    combat_string === $skill`Shocking Lick` &&
    get("shockingLickCharges") < 1
  ) {
    if (PowerPlant.getBattery($item`battery (9-Volt)`)) {
      use(1, $item`battery (9-Volt)`);
    } else {
      auto_log_error(
        "Failed to prepare a yellow ray. yellowRayCombatString thinks we can craft a 9-volt battery but we actually could not",
      );
    }
  }
  if (combat_string === $skill`Northern Explosion`) {
    return autoEquip($item`April Shower Thoughts shield`);
  }
  return true;
}

export function adjustForYellowRayIfPossible(
  target: Monster = $monster.none,
  speculative: boolean = false,
): boolean {
  // No need to prepare
  if (currentRound() > 0 && combat_status_check("droptablereplacedbysword")) {
    return false;
  }
  if (
    target !== $monster.none &&
    isDropsCapped(target) &&
    // A gaze swaps in the rest of the zone's drops, so only skip the YR if nothing
    // we're still hunting could show up on that replaced table
    (combat_status_check("refractedgazed")
      ? auto_wantedDropMonsters(myLocation()).length === 0
      : !combat_status_check("droptablereplaced"))
  ) {
    return true;
  }
  if (!canYellowRay(target)) {
    return false;
  }

  if (isYellowRayingNextCombat()) {
    auto_log_info(
      `YR is active for next combat, aiming at (${target})`,
      "blue",
    );
    return true;
  }

  const yr_string: RawCombatMacroReturns = yellowRayCombatString(
    target,
    false,
    $monsters`bearpig topiary animal, elephant (meatcar?) topiary animal, spider (duck?) topiary animal, knight (Snake)`.includes(
      target,
    ),
  );
  if (speculative) return yr_string !== undefined;
  auto_log_info(
    `Adjusting to have YR available for ${target}: ${yr_string === undefined ? "none" : resolveCombatAction(yr_string)}`,
    "blue",
  );
  return adjustForYellowRay(yr_string);
}

function canReplace(target: Monster): boolean {
  //Use this to determine if it is safe to enter a replace monster combat.
  return replaceMonsterCombatString(target) !== undefined;
}

function adjustForReplace(
  combat_string: RawCombatMacroReturns,
  target: Monster,
  loc: Location,
): boolean {
  //Adjust equipment/familiars to have access to the desired replace monster
  if (combat_string === $skill`Macrometeorite`) {
    return true;
  }
  if (combat_string === $skill`CHEAT CODE: Replace Enemy`) {
    return PowerfulGlove.forceEquipPowerfulGlove();
  }
  if (combat_string === $skill`Exercise Liquidity`) {
    if (get("exerciseLiquidityCharges", 0) > 0) {
      return true;
    }

    return InterestingCoin.chewLiquidAsset(auto_replaceTurnsSaved(target, loc));
  }
  return false;
}

export function adjustForReplaceIfPossible(
  target: Monster = $monster.none,
  loc: Location = myLocation(),
): boolean {
  if (!canReplace(target)) {
    return false;
  }

  const rep_string: RawCombatMacroReturns = replaceMonsterCombatString(target);
  auto_log_info(
    `Adjusting to have replace available for ${target}: ${resolveCombatAction(rep_string)}`,
    "blue",
  );
  return adjustForReplace(rep_string, target, loc);
}

export function canSniff(enemy: Monster, loc: Location): boolean {
  if (!auto_wantToSniff(enemy, loc)) {
    return false;
  }
  return getSniffer(enemy, false) !== $skill.none;
}

export function adjustForSniffingIfPossible(target: Monster): boolean {
  const sniffer: Skill = getSniffer(target, false);
  if (
    [
      $skill`%fn, fire a Red, White and Blue Blast`,
      $skill`Hunt`,
      $skill`Motif`,
    ].includes(sniffer)
  ) {
    wearBlackSunglasses();
  }
  if (sniffer === $skill`%fn, fire a Red, White and Blue Blast`) {
    return handleFamiliar$1($familiar`Patriotic Eagle`);
  }
  if (sniffer === $skill`McHugeLarge Slash`) {
    return autoEquip($item`McHugeLarge left pole`);
  }
  if (sniffer === $skill`Monkey Point`) {
    return autoEquip($item`cursed monkey's paw`);
  }
  if (sniffer !== $skill.none) {
    return acquireMP(mpCost(sniffer));
  }
  return false;
}

export function banishSources(): number {
  //This should only look at banishes we have programmed
  //IOTM-derived skills should be checked against the IOTM, not the skill/item if the skill/IOTM is not tradeable
  //
  // Look at auto_combat_util.ash
  // Monster Banishes
  // Spring Kick: Equipment
  // Peel Out: Skill
  // Howl of the Alpha: Skill
  // Throw Latte on Opponent: Equipment
  // Give Your Opponent The Stinkeye: Equipment
  // Creepy Grin: Equipment
  // Baleful Howl: Skill
  // Thunder Clap: Skill
  // Asdon Martin: Campground
  // Curse of Vacation: Skill
  // Show Them Your Ring: Equipment
  // Breathe Out: Skill, from hot jelly
  // Batter Up!: Skill
  // Zootomist Kick Banish: Skill
  // Banishing Shout: Skill
  // Walk Away From Explosion: Skill
  // Talk About Politics: Equipment
  // Heartstone: %banish: Equipment
  // Reflex Hammer: Equipment
  // Show Your Boring Familiar Pictures: Equipment
  // Bowl a Curveball: Item
  // Feel Hatred: Skill
  // [7510]Punt: Skill
  // Snokebomb: Skill
  // stuffed yam stinkbomb: Item
  // handful of split pea soup: Item
  // Punch Out Your Foe: Skill, from pre-workout powder, which is automatically consumed if necessary
  // [28021]Punt: Skill
  // Saber Force Banish: Equipment
  // KGB Tranquilizer Dart: Equipment
  // Monkey Slap: Equipment
  // Sea *dent Lightning Bolt: Equipment
  // Order a Kneecapping: Skill
  // Unleash Nanites: Familiar
  // Beancannon: Skill
  // human musk: Item
  // Louder Than Bomb: Item
  // tennis ball: Item
  // deathchucks: Item
  // divine champagne popper: Item
  // anchor bomb: Item
  // Mark Your Territory: Skill, from pheromone cocktail
  //
  // Phylum Banishes
  // Patriotic Screech: Familiar

  let count_1: number = 0;
  for (const sk of Skill.get([
    "Peel Out",
    "Howl of the Alpha",
    "Baleful Howl",
    "Thunder Clap",
    "Curse of Vacation",
    "Breathe Out",
    "Batter Up!",
    "Banishing Shout",
    "Walk Away From Explosion",
    "Feel Hatred",
    "[7510]Punt",
    "Snokebomb",
    "Punch Out your Foe",
    "[28021]Punt",
    "Beancannon",
    "Mark Your Territory",
    "Order a Kneecapping",
  ])) {
    if (auto_have_skill(sk)) {
      count_1 += 1;
      continue;
    }
  }
  if (auto_canUse(getZooKickBanish())) {
    count_1 += 1;
  }
  //equipment
  for (const eq of $items`spring shoes, latte lovers member's mug, stinky cheese eye, V for Vivala mask, mafia middle finger ring, Pantsgiving, Lil' Doctor™ bag, familiar scrapbook, Fourth of May Cosplay Saber, Kremlin's Greatest Briefcase, cursed monkey's paw, Monodent of the Sea`) {
    if (possessEquipment(eq) && auto_can_equip(eq)) {
      count_1 += 1;
      continue;
    }
  }
  // Heartstone may be socketed into the Eternity Codpiece rather than worn directly
  if (
    possessEquipment(Heartstone.getItemToEquipHeartstone()) &&
    auto_can_equip(Heartstone.getItemToEquipHeartstone())
  ) {
    count_1 += 1;
  }
  //combat items/IOTMs/IOTM-Derived items that aren't equipment
  for (const it of $items`cosmic bowling ball, stuffed yam stinkbomb, handful of split pea soup, human musk, Louder Than Bomb, tennis ball, deathchucks, divine champagne popper, anchor bomb, hot jelly, scoop of pre-workout powder, pheromone cocktail`) {
    if (auto_is_valid(it) && itemAmount(it) > 0) {
      count_1 += 1;
      continue;
    }
  }
  //campground equipment
  for (const it of $items`Asdon Martin keyfob (on ring)`) {
    if (have_workshed() && auto_get_campground().has(it)) {
      count_1 += 1;
      continue;
    }
  }
  //familiars
  for (const fam of $familiars`Nanorhino, Patriotic Eagle`) {
    if (auto_have_familiar(fam) && canChangeToFamiliar(fam)) {
      count_1 += 1;
      continue;
    }
  }
  return count_1;
}

export function freeRunSources(): number {
  //This should only look at free runs we have programmed, not specialized free runs like the short writ of habeas corpus
  //IOTM-derived skills should be checked against the IOTM, not the skill/item if the skill/IOTM is not tradeable
  //
  // Look at auto_util.ash
  // Spring Away: Equipment
  // Blow the Green Candle!: Equipment
  // green smoke bomb: Item
  // tattered scrap of paper: Item
  // GOTO: Item
  // Bandersnatch: Familiar
  // Boots: Familiar
  // (replica) navel ring: Equipment
  // Peel Out: Skill
  // Bowl a Curveball: Item
  // handful of split pea soup: Item
  // giant eraser: Item

  let count_1: number = 0;
  for (const sk of $skills`Peel Out`) {
    if (auto_have_skill(sk)) {
      count_1 += 1;
      continue;
    }
  }
  //equipment
  for (const eq of $items`spring shoes, Roman Candelabra, navel ring of navel gazing, replica navel ring of navel gazing`) {
    if (possessEquipment(eq) && auto_can_equip(eq)) {
      count_1 += 1;
      continue;
    }
  }
  //combat items/IOTMs/IOTM-Derived items that aren't equipment
  for (const it of $items`green smoke bomb, tattered scrap of paper, GOTO, cosmic bowling ball, handful of split pea soup, giant eraser`) {
    if (auto_is_valid(it) && itemAmount(it) > 0) {
      count_1 += 1;
      continue;
    }
  }
  //familiars
  for (const fam of $familiars`Frumious Bandersnatch, Pair of Stomping Boots`) {
    if (auto_have_familiar(fam) && canChangeToFamiliar(fam)) {
      count_1 += 1;
      continue;
    }
  }
  return count_1;
}

export function freeKillSources(): number {
  //This should only look at free kills we have programmed
  //IOTM-derived skills should be checked against the IOTM, not the skill/item if the skill/IOTM is not tradeable
  //
  // Look at auto_combat_default_stage2.ash
  // Kill without Items
  // Club 'Em Back in Time: Equipment
  // groveling gravel: Item
  // Kill with Items
  // power pill: Item
  // Lightning Strike: Skill
  // Dart Bullseye: Equipment
  // Zootomist Kick Kill: Skill
  // Chest X-Ray: Equipment
  // Shattering Punch: Skill
  // Gingerbread Mob Hit: Skill
  // Free-For-All: Skill
  // replica bat-oomerang: Item
  // shadow brick: Item
  // Fire the Jokester's Gun: Equipment
  // Breathitin outdoor fights: Campground
  // Sweat Bullets: Equipment
  // Wrath Enthusiast: Skill
  let count_1: number = 0;
  for (const sk of $skills`Lightning Strike, Shattering Punch, Gingerbread Mob Hit, Free-For-All, Wrath Enthusiast`) {
    if (auto_have_skill(sk)) {
      count_1 += 1;
      continue;
    }
  }
  if (auto_canUse(getZooKickInstaKill())) {
    count_1 += 1;
  }
  //equipment
  for (const eq of $items`legendary seal-clubbing club, Everfull Dart Holster, Lil' Doctor™ bag, The Jokester's gun`) {
    if (possessEquipment(eq) && auto_can_equip(eq)) {
      count_1 += 1;
      continue;
    }
  }
  // blood cubic zirconia may be socketed into the Eternity Codpiece rather than worn directly
  if (
    possessEquipment(BCZ.getItemToEquipBCZ()) &&
    auto_can_equip(BCZ.getItemToEquipBCZ())
  ) {
    count_1 += 1;
  }
  //campground equipment
  for (const it of $items`cold medicine cabinet`) {
    if (have_workshed() && auto_get_campground().has(it)) {
      count_1 += 1;
      continue;
    }
  }
  //combat items/IOTMs/IOTM-Derived items that aren't equipment
  for (const it of $items`power pill, groveling gravel, replica bat-oomerang, shadow brick, partial tombstone`) {
    if (auto_is_valid(it) && itemAmount(it) > 0) {
      count_1 += 1;
      continue;
    }
  }
  return count_1;
}

export function instaKillSources(): number {
  //This should only look at instakills we have programmed
  //IOTM-derived skills should be checked against the IOTM, not the skill/item if the skill/IOTM is not tradeable
  //
  // Look at auto_combat_default_stage2.ash
  // Slaughter: Skill
  // exploding cigar: Item
  // Release the Boots: Familiar
  let count_1: number = 0;
  for (const sk of $skills`Slaughter`) {
    if (auto_have_skill(sk)) {
      count_1 += 1;
      continue;
    }
  }
  //combat items/IOTMs/IOTM-Derived items that aren't equipment
  for (const it of $items`exploding cigar`) {
    if (auto_is_valid(it) && itemAmount(it) > 0) {
      count_1 += 1;
      continue;
    }
  }
  //familiars
  for (const fam of $familiars`Pair of Stomping Boots`) {
    if (auto_have_familiar(fam) && canChangeToFamiliar(fam)) {
      count_1 += 1;
      continue;
    }
  }
  return count_1;
}

export function prepareInstaKillNextCombat(
  enemy: Monster,
  loc: Location,
): boolean {
  if (!auto_wantToInstaKill(enemy, loc)) {
    return false;
  }

  const instakill_string: RawCombatMacroReturns = useInstaKill(enemy, false);
  if (instakill_string === undefined) {
    return false;
  }

  auto_log_info(
    `Adjusting to have instakill available for ${enemy}: ${resolveCombatAction(instakill_string)}`,
    "blue",
  );
  return adjustForInstaKill(instakill_string);
}

function adjustForInstaKill(combat_string: RawCombatMacroReturns): boolean {
  if (combat_string === $skill`Heartstone: %kill`) {
    return autoEquip(Heartstone.getItemToEquipHeartstone());
  }
  if (combat_string === $skill`Carbohydrate Cudgel`) {
    return acquireOrPull($item`dry noodles`);
  }
  return false;
}

type InstaKillReservation = {
  monster: Monster;
  reserveCount: () => number;
};

const INSTAKILL_RESERVATIONS: InstaKillReservation[] = [
  {
    monster: $monster`giant squid`,
    reserveCount: () =>
      SwordOfSwords.wantToBladdermax() &&
      internalQuestStatus("questL10Garbage") < 3 &&
      canChangeToFamiliar($familiar`Sword of S Words`) &&
      SwordOfSwords.swordFamiliarWantsMonsterDrops($monster`giant squid`) &&
      SwordOfSwords.swordOfSwordsTracking() !== $monster`giant squid`
        ? 1
        : 0,
  },
];

export function instaKillsToReserve(): number {
  return INSTAKILL_RESERVATIONS.reduce(
    (total, reservation) => total + reservation.reserveCount(),
    0,
  );
}

export function yellowRaySources(): number {
  //This should only look at YRs we have programmed
  //IOTM-derived skills should be checked against the IOTM, not the skill/item if the skill/IOTM is not tradeable
  //
  // Look at auto_combat_util.ash
  // Zootomist Kick YR: Skill
  // Fondeluge: Skill
  // yellowcake bomb: Item
  // yellow rocket: Item (we don't buy it if we have a parka, but having the key doesn't prove we can buy it)
  // Spit Jurassic Acid: Equipment
  // spitball: Item
  // Blow the Yellow Candle!: Equipment
  // Unleash the Devil's Kiss: Equipment
  // Disintegrate: Skill
  // Ball Lightning: Skill
  // Wrath of Ra: Skill
  // mayo lance: Campground
  // Flash Headlight: Skill (only if Ultrabright, but overcounting is ok)
  // Golden Light: Item
  // pumpkin bomb: Item
  // Unbearable Light: Item
  // viral video: Item
  // micronova: Item
  // Unleash Cowrruption: Skill, from effect from corrupted marrow
  // Open a Big Yellow Present: Familiar
  // Asdon Martin: Campground
  // Northern Explosion w/ April Shower Thoughts Shield: Equipment
  // Feel Envy: Skill
  // Saber Force: Equipment
  // Shocking Lick: Skill, from 9-Volt battery

  let count_1: number = 0;
  for (const sk of $skills`Fondeluge, Disintegrate, Ball Lightning, Wrath of Ra, Flash Headlight, Unleash Cowrruption, Feel Envy, Shocking Lick`) {
    if (auto_have_skill(sk)) {
      count_1 += 1;
      continue;
    }
  }
  if (auto_canUse(getZooKickYR())) {
    count_1 += 1;
  }
  //equipment
  for (const eq of $items`Jurassic Parka, Roman Candelabra, unwrapped knock-off retro superhero cape, April Shower Thoughts shield, Fourth of May Cosplay Saber`) {
    if (possessEquipment(eq) && auto_can_equip(eq)) {
      count_1 += 1;
      continue;
    }
  }
  //combat items/IOTMs/IOTM-Derived items that aren't equipment
  for (const it of $items`yellowcake bomb, yellow rocket, spitball, Golden Light, pumpkin bomb, unbearable light, viral video, micronova`) {
    if (auto_is_valid(it) && itemAmount(it) > 0) {
      count_1 += 1;
      continue;
    }
  }
  //campground equipment
  for (const it of $items`portable Mayo Clinic, Asdon Martin keyfob (on ring)`) {
    if (have_workshed() && auto_get_campground().has(it)) {
      count_1 += 1;
      continue;
    }
  }
  //familiars
  for (const fam of $familiars`Crimbo Shrub`) {
    if (auto_have_familiar(fam) && canChangeToFamiliar(fam)) {
      count_1 += 1;
      continue;
    }
  }
  return count_1;
}

export function copySources(): number {
  //This should only look at copiers/replacers/summons we have programmed, and not specialised summons like Calculate the Universe
  //IOTM-derived skills should be checked against the IOTM, not the skill/item if the skill/IOTM is not tradeable
  //
  // Look at auto_combat_util.ash: replaceMonsterCombatString
  // Replaces
  // Macrometeorite: Skill
  // Replace Enemy: Equipment
  // waffle: Item
  // Look at auto_combat_default_stage1.ash
  // and auto_combat_default_stage4.ash
  // and then at auto_util: handleCopiedMonster for the items
  // Copies
  // Recall Facts Monster Habitats: Skill
  // Fire a Red, White and Blue Blast: Familiar
  // Back-Up to your Last Enemy: Equipment
  // Rain-Doh black box: Item
  // Digitize: Skill
  // Club 'Em Into Next Week: Skill
  // Blow the Purple Candle!: Equipment
  // Look at auto_util.ash: summonMonster
  // Summons (Calculate the Universe, Cargo Shorts and Burly Bodyguard in AG are all overly specialised)
  // Rain Man: Skill
  // Lust Enthusiast: Skill
  // Time-Spinner: Item
  // Spooky Putty sheet: Item
  // 4-d camera: Item
  // unfinished ice sculpture: Item
  // print screen button: Item
  // Chest Mimic: Familiar
  // combat lover's locket: Item (does not need to be equipped to reminisce)
  // deluxe fax machine: Clan
  // Wishing: Item

  let count_1: number = 0;
  for (const sk of $skills`Macrometeorite, Recall Facts: Monster Habitats, Digitize, Club 'Em Into Next Week, Rain Man, Lust Enthusiast`) {
    if (auto_have_skill(sk)) {
      count_1 += 1;
      continue;
    }
  }
  //equipment
  for (const eq of $items`Powerful Glove, backup camera, Roman Candelabra`) {
    if (possessEquipment(eq) && auto_can_equip(eq)) {
      count_1 += 1;
      continue;
    }
  }
  //combat items/IOTMs/IOTM-Derived items that aren't equipment
  for (const it of $items`waffle, Rain-Doh black box, Spooky Putty sheet, 4-d camera, unfinished ice sculpture, print screen button, Time-Spinner, combat lover's locket`) {
    if (auto_is_valid(it) && itemAmount(it) > 0) {
      count_1 += 1;
      continue;
    }
  }
  //clan equipment
  for (const it of $items`deluxe fax machine`) {
    if (AutoClan.get_clan_lounge().has(it)) {
      count_1 += 1;
      continue;
    }
  }
  //familiars
  for (const fam of $familiars`Patriotic Eagle, Chest Mimic`) {
    if (auto_have_familiar(fam) && canChangeToFamiliar(fam)) {
      count_1 += 1;
      continue;
    }
  }
  if (GenieBottle.wishesAvailable() > 0) {
    count_1 += 1;
  }
  return count_1;
}

export function sniffSources(): number {
  //This should only look at sniffs we have programmed
  //IOTM-derived skills should be checked against the IOTM, not the skill/item if the skill/IOTM is not tradeable
  //
  // Look at auto_combat_util.ash: getSniffer
  // Transcendent Olfaction: Skill
  // Make Friends: Skill
  // Hunt: Skill
  // Long Con: Skill
  // Perceive Soul: Skill
  // Motif: Skill
  // Monkey Point: Equipment
  // McHugeLarge Slash: Equipment
  // Gallapagosian Mating Call: Skill
  // Get a Good Whiff of This Guy: Familiar
  // Offer Latte to Opponent: Equipment
  // Zootomist Kick Sniff: Skill
  // Meat Cute: Skill
  let count_1: number = 0;
  for (const sk of $skills`Transcendent Olfaction, Make Friends, Hunt, Long Con, Perceive Soul, Motif, Gallapagosian Mating Call, Meat Cute`) {
    if (auto_have_skill(sk)) {
      count_1 += 1;
      continue;
    }
  }
  if (auto_canUse(getZooKickSniff())) {
    count_1 += 1;
  }
  //equipment
  for (const eq of $items`cursed monkey's paw, McHugeLarge left pole, latte lovers member's mug`) {
    if (possessEquipment(eq) && auto_can_equip(eq)) {
      count_1 += 1;
      continue;
    }
  }
  //familiars
  for (const fam of $familiars`Nosy Nose`) {
    if (auto_have_familiar(fam) && canChangeToFamiliar(fam)) {
      count_1 += 1;
      continue;
    }
  }
  return count_1;
}

export function hasTorso(): boolean {
  return (
    haveSkill($skill`Torso Awareness`) ||
    haveSkill($skill`Best Dressed`) ||
    robot_cpu(9, false)
  );
}

export function isGuildClass(): boolean {
  return $classes`Seal Clubber, Turtle Tamer, Sauceror, Pastamancer, Disco Bandit, Accordion Thief`.includes(
    myClass(),
  );
}

export function elemental_resist_value(resistance: number): number {
  let bonus: number = 0;
  if (
    myClass() === $class`Pastamancer` ||
    myClass() === $class`Sauceror` ||
    isActuallyEd()
  ) {
    bonus = 5;
  }
  if (resistance <= 3) {
    return 10.0 * resistance + bonus;
  }
  let scale: number = 1.0;
  resistance = resistance - 4;
  while (resistance > 0) {
    scale = (scale * 5.0) / 6.0;
    resistance = resistance - 1;
  }
  return 90.0 - 50.0 * scale + bonus;
}

export function elemental_resist(goal: Element): number {
  return Math.trunc(numericModifier(`${goal} resistance`));
}

export function preferredLibram(): Skill {
  if (auto_have_skill($skill`Summon BRICKOs`) && get("_brickoEyeSummons") < 3) {
    return $skill`Summon BRICKOs`;
  }
  if (
    auto_have_skill($skill`Summon Party Favor`) &&
    get("_favorRareSummons") < 3
  ) {
    return $skill`Summon Party Favor`;
  }
  if (auto_have_skill($skill`Summon Resolutions`)) {
    return $skill`Summon Resolutions`;
  }
  if (auto_have_skill($skill`Summon Taffy`)) {
    return $skill`Summon Taffy`;
  }
  return $skill.none;
}

export function lastAdventureSpecialNC(): boolean {
  if (myClass() === $class`Turtle Tamer`) {
    if (
      [
        "Nantucket Snapper",
        "Blue Monday",
        "Capital!",
        "Training Day",
        "Boxed In",
        "Duel Nature",
        "Slow Food",
        "A Rolling Turtle Gathers No Moss",
        "The Horror...",
        "Slow Road to Hell",
        "C'mere, Little Fella",
        "The Real Victims",
        "Like That Time in Tortuga",
        "Cleansing your Palette",
        "Harem Scarum",
        "Turtle in peril",
        "No Man, No Hole",
        "Slow and Steady Wins the Brawl",
        "Stormy Weather",
        "Turtles of the Universe",
        "O Turtle Were Art Thou",
        "Allow 6-8 Weeks For Delivery",
        "Kick the Can",
        "Turtles All The Way Around",
        "More eXtreme Than Usual",
        "Jewel in the Rough",
        "The worst kind of drowning",
        "Even Tamer Than Usual",
        "Never Break the Chain",
        "Close, but Yes Cigar",
        "Armchair Quarterback",
        "This Turtle Rocks!",
        "Really Sticking Her Neck Out",
        "It Came from Beneath the Sewer? Great!",
        "Don't Be Alarmed, Now",
        "Puttin' it on Wax",
        "More Like... Hurtle",
        "Musk! Musk! Musk!",
        "Silent Strolling",
      ].includes(get("lastEncounter"))
    ) {
      return true;
    }
  }
  //I suppose we really do not need to validate that we have a Haunted Doghouse actually.
  if (
    [
      "Wooof! Wooooooof!",
      "Playing Fetch*",
      "Your Dog Found Something Again",
      "Dog Diner Afternoon",
      "Labrador Conspirator",
      "Doggy Heaven",
      "Lava Dogs",
      "Fruuuuuuuit",
      "Boooooze Hound",
      "Baker's Dogzen",
      "Dog Needs Food Badly",
      "Ratchet-catcher",
      "Something About Hot Wings",
      "Seeing-Eyes Dog",
      "Carpenter Dog",
      "Are They Made of Real Dogs?",
      "Gunbowwowder",
      "It Isn't a Poodle",
    ].includes(get("lastEncounter"))
  ) {
    return true;
  }

  return false;
}

export function whatStatSmile(): Effect {
  switch (myClass()) {
    case $class`Seal Clubber`:
    case $class`Turtle Tamer`:
      return $effect`Patient Smile`;
    case $class`Sauceror`:
    case $class`Pastamancer`:
      if (haveSkill($skill`Inscrutable Gaze`)) {
        return $effect`Inscrutable Gaze`;
      }
      return $effect`Wry Smile`;
    case $class`Disco Bandit`:
    case $class`Accordion Thief`:
      return $effect`Knowing Smile`;
  }
  return $effect.none;
}

export function ovenHandle(): boolean {
  if (
    auto_get_campground().has($item`Dramatic™ range`) &&
    !get("tscend_haveoven", false)
  ) {
    if (
      auto_get_campground().has($item`Certificate of Participation`) &&
      isActuallyEd()
    ) {
      auto_log_error(
        "Mafia reports we have an oven but we do not. Logging back in will resolve this.",
      );
    } else {
      auto_log_info("Oven found! We can cook!", "blue");
      set("tscend_haveoven", true);
    }
  }

  if (
    !get("tscend_haveoven", false) &&
    myMeat() >= npcPrice($item`Dramatic™ range`) + 1000 &&
    isGeneralStoreAvailable()
  ) {
    auto_buyUpTo(1, $item`Dramatic™ range`);
    use(1, $item`Dramatic™ range`);
    set("tscend_haveoven", true);
  }
  return get("tscend_haveoven", false);
}

export function isGhost(mon: Monster): boolean {
  const ghosts: Monster[] = $monsters`ancient ghost, angry ghost, banshee librarian, Battlie Knight Ghost, Bettie Barulio, chalkdust wraith, Claybender Sorcerer Ghost, coaltergeist, cold ghost, contemplative ghost, Dusken Raider Ghost, ghost, ghost actor, ghost miner, ghost of Elizabeth Spookyraven, hot ghost, hustled spectre, lovesick ghost, Marcus Macurgeon, Marvin J. Sunny, Mayor Ghost, Mer-kin specter, model skeleton, Mortimer Strauss, plaid ghost, Protector Spectre, restless ghost, sexy sorority ghost, sheet ghost, sleaze ghost, Space Tourist Explorer Ghost, spooky ghost, stench ghost, the ghost of Phil Bunion, The Unknown Accordion Thief, The Unknown Disco Bandit, The Unknown Pastamancer, The Unknown Sauceror, The Unknown Seal Clubber, The Unknown Turtle Tamer, Whatsian Commando Ghost, Wonderful Winifred Wongle`;
  if (ghosts.includes(mon) && !mon.boss) {
    return true;
  }
  return isProtonGhost(mon);
}

function isProtonGhost(mon: Monster): boolean {
  const ghosts: Monster[] = $monsters`boneless blobghost, Emily Koops\, a spooky lime, The ghost of Ebenoozer Screege, The ghost of Jim Unfortunato, The ghost of Lord Montague Spookyraven, the ghost of Monsieur Baguelle, the ghost of Oily McBindle, The ghost of Richard Cockingham, The ghost of Sam McGee, The ghost of Vanillica "Trashblossom" Gorton, The ghost of Waldo the Carpathian, The Headless Horseman, The Icewoman`;
  return ghosts.includes(mon);
}

export function cloversAvailable(
  // overload to not override clover usage by default as this is the general case
  override: boolean = false,
): number {
  // set override to true to not reserve a clover for the wand of nagamar.
  //count 11-leaf clovers
  let numClovers: number = 0;

  if (!in_glover()) {
    numClovers += availableAmount($item`11-leaf clover`);
    //if none on hand, try to buy from hermit
    if (numClovers === 0) {
      acquireHermitItem($item`11-leaf clover`);
      numClovers += itemAmount($item`11-leaf clover`);
    }
    //if none at hermit, try to pull one
    if (numClovers === 0) {
      pullXWhenHaveY($item`11-leaf clover`, itemAmount($item`11-leaf clover`));
      numClovers += itemAmount($item`11-leaf clover`);
    }
    //Get from August Scepter
    if (
      AugustScepter.haveAugustScepter() &&
      get("_augSkillsCast") < 5 &&
      !get("_aug2Cast")
    ) {
      numClovers += 1;
    }
    //Get from April band
    numClovers += AprilingBand.AprilSaxLuckyLeft();
    //heartstone
    numClovers += Heartstone.heartstoneLuckRemaining();
  }
  //count Astral Energy Drinks which we have room to chew. Must specify ID since there are now 2 items with this name
  numClovers += Math.min(
    availableAmount($item`[10883]astral energy drink`),
    Math.floor(spleen_left() / 5),
  );
  //other known sources which aren't counted here:
  // Lucky Lindy, Optimal Dog, Pillkeeper

  if (
    get("tscend_wandOfNagamar", false) &&
    !override &&
    myDaycount() > 1 &&
    inHardcore()
  ) {
    // in Normal we will just pull the missing pieces. Which is always an N because no one goes to the Valley of Rof L'm Fao
    numClovers--;
  }

  return numClovers;
}

export function auto_unusedPerishableLuckySources(): number {
  // Sources of Lucky! that expire and would otherwise be wasted
  if (in_glover()) {
    return 0;
  }
  let sources: number = 0;
  sources += Heartstone.heartstoneLuckRemaining();
  sources += AprilingBand.AprilSaxLuckyLeft();
  if (
    AugustScepter.haveAugustScepter() &&
    get("_augSkillsCast") < 5 &&
    !get("_aug2Cast")
  ) {
    sources += 1;
  }
  return sources;
}

export function cloverUsageInit(override: boolean): boolean {
  if (cloversAvailable(override) === 0) {
    auto_abort("Called cloverUsageInit but have no clovers");
  }
  //do we already have Lucky!?
  if (haveEffect($effect`Lucky!`) > 0) {
    return true;
  }

  set("tscend_luckySource", "none");

  if (Heartstone.heartstoneLuckRemaining() > 0) {
    useSkill($skill`Heartstone: %luck`);
    if (haveEffect($effect`Lucky!`) > 0) {
      auto_log_info("Clover usage initialized, using Heartstone LUCK.");
      set("tscend_luckySource", $item`Heartstone`);
      return true;
    } else {
      auto_log_warning("Did not acquire Lucky! after using heartstone LUCK.");
    }
  }

  if (AprilingBand.AprilSaxLuckyLeft() > 0) {
    if (AprilingBand.playAprilSax()) {
      auto_log_info("Clover usage initialized, using Apriling sax.");
      set("tscend_luckySource", $item`Apriling band saxophone`);
      return true;
    } else {
      auto_log_warning(
        "Did not acquire Lucky! after playing the Apriling sax.",
      );
    }
  }
  //Use August Scepter skill if we can
  if (
    AugustScepter.haveAugustScepter() &&
    get("_augSkillsCast") < 5 &&
    !get("_aug2Cast")
  ) {
    useSkill($skill`Aug. 2nd: Find an Eleven-Leaf Clover Day`);
    if (haveEffect($effect`Lucky!`) > 0) {
      auto_log_info("Clover usage initialized using August Scepter.");
      set("tscend_luckySource", $item`august scepter`);
      return true;
    } else {
      auto_log_warning(
        "Did not acquire Lucky! after casting Aug. 2nd: Find an Eleven-Leaf Clover Day!",
      );
    }
  }
  //use a clover if we have one in inventory or closet
  if (itemAmount($item`11-leaf clover`) < 1) {
    //try to get one out of closet, catch to avoid an error being thrown
    try {
      retrieveItem(1, $item`11-leaf clover`);
    } catch {}
  }
  if (itemAmount($item`11-leaf clover`) > 0) {
    use(1, $item`11-leaf clover`);
    if (haveEffect($effect`Lucky!`) > 0) {
      auto_log_info("Clover usage initialized using clover.");
      set("tscend_luckySource", $item`11-leaf clover`);
      return true;
    } else {
      auto_log_warning("Did not acquire Lucky! after using an 11-Leaf Clover");
    }
  }
  //use Astral Energy Drinks if we have room
  if (spleen_left() >= 5) {
    if (itemAmount($item`[10883]astral energy drink`) < 1) {
      //try to get one out of closet
      retrieveItem(1, $item`[10883]astral energy drink`);
    }
    if (itemAmount($item`[10883]astral energy drink`) > 0) {
      chew(1, $item`[10883]astral energy drink`);
      if (haveEffect($effect`Lucky!`) > 0) {
        auto_log_info("Clover usage initialized using Astral Energy Drink");
        set("tscend_luckySource", $item`[10883]astral energy drink`);
        return true;
      } else {
        auto_log_warning(
          "Did not acquire Lucky! after drinking an Astral Energy Drink",
        );
      }
    }
  }

  auto_abort(
    "We tried to initialize clover usage but was unable to get Lucky!",
  );
  return false;
}

export function cloverUsageInit$1(): boolean {
  // overload to not override clover usage by default as this is the general case
  return cloverUsageInit(false);
}

export function cloverUsageRestart(): boolean {
  if (haveEffect($effect`Lucky!`) === 0) {
    return false;
  }
  if (
    equippedAmount($item`June cleaver`) > 0 &&
    [
      "Poetic Justice",
      "Aunts not Ants",
      "Beware of Aligator",
      "Beware of Alligator",
      "Teacher's Pet",
      "Lost and Found",
      "Summer Days",
      "Bath Time",
      "Delicious Sprouts",
      "Hypnotic Master",
    ].includes(get("lastEncounter"))
  ) {
    //got interrupted and should adventure again in same location
    return true;
  }
  return false;
}

export function cloverUsageFinish(): boolean {
  if (haveEffect($effect`Lucky!`) > 0) {
    auto_abort(
      `Wandering adventure interrupted our clover adventure (${myLocation()}).`,
    );
  } else {
    handleTracker({
      tracker: "luckyAdventures",
      source: get("tscend_luckySource"),
      location: myLocation(),
      encounter: get("lastEncounter"),
    });
    set("tscend_luckySource", "none");
  }
  return true;
}

export function isHermitAvailable(): boolean {
  if (in_nuclear()) {
    return false;
  }
  if (in_zombieSlayer()) {
    return false;
  }
  if (in_koe()) {
    return false;
  }
  return true;
}

export function isGalaktikAvailable(): boolean {
  if (in_nuclear()) {
    return false;
  }
  if (in_zombieSlayer()) {
    return false;
  }
  if (in_koe()) {
    return false;
  }
  return true;
}

export function isGeneralStoreAvailable(): boolean {
  if (in_nuclear()) {
    return false;
  }
  if (is_werewolf()) {
    return false;
  }
  return true;
}

export function isArmoryAndLeggeryStoreAvailable(): boolean {
  if (in_nuclear()) {
    return false;
  }
  if (in_zombieSlayer()) {
    return false;
  }
  if (in_koe()) {
    return false;
  }
  return true;
}

export function isMusGuildStoreAvailable(): boolean {
  if (
    $classes`Seal Clubber, Turtle Tamer`.includes(myClass()) &&
    guildStoreAvailable()
  ) {
    return true;
  }
  if (
    myClass() === $class`Accordion Thief` &&
    myLevel() >= 9 &&
    guildStoreAvailable()
  ) {
    return true;
  }
  return false;
}

export function isMystGuildStoreAvailable(): boolean {
  if (
    $classes`Pastamancer, Sauceror`.includes(myClass()) &&
    guildStoreAvailable()
  ) {
    return true;
  }
  if (
    myClass() === $class`Accordion Thief` &&
    myLevel() >= 9 &&
    guildStoreAvailable()
  ) {
    return true;
  }
  return false;
}

export function isArmoryAvailable(): boolean {
  if (in_nuclear()) {
    return false;
  }
  if (in_zombieSlayer()) {
    return false;
  }
  if (in_koe()) {
    return false;
  }
  return true;
}

export function isUnclePAvailable(): boolean {
  if (in_nuclear()) {
    return false;
  }
  if (in_zombieSlayer()) {
    return false;
  }
  if (in_koe()) {
    return false;
  }
  const page_text: string = visitUrl("place.php?whichplace=desertbeach");
  return !page_text.includes("You don't know where a desert beach is");
}

export function isDesertAvailable(): boolean {
  //Is this workaround still needed or is mafia correctly recognizing desert is available in koe?
  if (in_koe()) {
    auto_log_info("The desert exploded so no need to build a meatcar...");
    set("lastDesertUnlock", myAscensions());
  }

  return get("lastDesertUnlock") === myAscensions();
}

export function inKnollSign(): boolean {
  return ["Mongoose", "Vole", "Wallaby"].includes(mySign());
}

export function inCanadiaSign(): boolean {
  return ["Marmot", "Opossum", "Platypus"].includes(mySign());
}

export function inGnomeSign(): boolean {
  return ["Blender", "Packrat", "Wombat"].includes(mySign());
}

export function stunnable(mon: Monster): boolean {
  if (mon.randomModifiers.includes("unstoppable")) {
    return false;
  }
  if (mon.randomModifiers.includes("rabbit mask")) {
    return false;
  }
  // Incomplete, because challenge paths are a thing
  const unstunnable_monsters: Monster[] = Monster.get([
    // Standard
    "wall of skin",
    "wall of bones",
    "Eldritch Tentacle",
    // Cargo Cultist Shorts
    "Astrologer of Shub-Jigguwatt",
    "Burning Daughter",
    "Chosen of Yog-Urt",
    "Herald of Fridgr",
    "Tentacle of Sssshhsssblllrrggghsssssggggrrgglsssshhssslblgl",
    // Vampyre
    "Your Lack of Reflection",
    "%alucard%",
    // Heavy Rains
    "storm cow",
    // Witchess Monsters
    "Witchess Witch",
    "Witchess Queen",
    "Witchess King",
    // Other
    "Cyrus the Virus",
    "broctopus",
    "cocktail shrimp",
  ]);

  if (
    $monsters`Naughty Sorceress, Naughty Sorceress (2)`.includes(mon) &&
    !get("tscend_confidence", false)
  ) {
    return false;
  }

  return !unstunnable_monsters.includes(mon);
}

export function combatItemDamageMultiplier(): number {
  let retval: number = 1;
  if (auto_have_skill($skill`Deft Hands`)) {
    retval += 0.25;
  }
  if (haveEffect($effect`Mathematically Precise`) > 0) {
    retval += 0.5;
  }
  if (haveEquipped($item`V for Vivala mask`)) {
    retval += 0.5;
  }
  return retval;
}

export function MLDamageToMonsterMultiplier(): number {
  //Positive ML gives monsters damage resistance
  //Negative ML increases the damage inflicted on monsters
  let retval: number = 1 - 0.004 * monsterLevelAdjustment();
  if (retval < 0.5) {
    //damage resistance is capped at 50%
    retval = 0.5;
  }
  return retval;
}

export function auto_freeCrafts(): number {
  let retval: number = 0;
  if (
    haveSkill($skill`Rapid Prototyping`) &&
    isUnrestricted($item`Crimbot ROM: Rapid Prototyping`)
  ) {
    retval += 5 - get("_rapidPrototypingUsed");
  }
  if (
    haveSkill($skill`Expert Corner-Cutter`) &&
    isUnrestricted($item`LyleCo Contractor's Manual`)
  ) {
    retval += 5 - get("_expertCornerCutterUsed");
  }
  retval += haveEffect($effect`Inigo's Incantation of Inspiration`) / 5;
  retval += get("homebodylCharges");

  return retval;
}

/**
 * Returns if this monster is naturally free in itself, used for monsters that have their first X combats free or free due to circumstances where this monster was tagged as free, changing it would make it non-free.
 *
 * Or to rephrase, can the reason this fight be called free, be attributed to the monster and not an outside force
 */
function isNaturallyFree(mon: Monster): boolean {
  if (mon === $monster`Eldritch Tentacle`) {
    return get("eldritchTentaclesFought") < 11;
  }

  if (mon.attributes.includes("FREE")) return true;

  if (mon === $monster`time cop` && MobiusRing.timeCopFights() < 11) {
    return true;
  }

  if (
    $monsters`angry ghost, annoyed snake, government bureaucrat, slime blob, terrible mutant`.includes(
      mon,
    ) &&
    get("_voteFreeFights") < 3
  ) {
    return true;
  }

  if (
    $monsters`biker, burnout, jock, party girl, "plain" girl`.includes(mon) &&
    get("_neverendingPartyFreeTurns") < 10
  ) {
    return true;
  }

  if (
    $monster`X-32-F Combat Training Snowman` === mon &&
    get("_snojoFreeFights") < 10
  ) {
    return true;
  }

  if (
    $monsters`void guy, void slab, void spider`.includes(mon) &&
    get("_voidFreeFights") < 5
  ) {
    return true;
  }

  if (mon.randomModifiers.includes("optimal")) {
    return true;
  }

  return false;
}

function isSpadeDugSkeleton(monster: Monster): boolean {
  return (
    combat_status_check("adventureBypass") &&
    lastChoice() === 1596 &&
    monster.phylum === $phylum`undead`
  );
}

function isRoseGardenMonster(monster: Monster): boolean {
  return (
    combat_status_check("adventureBypass") &&
    lastChoice() === 1637 &&
    monster.image.includes("rosemonster")
  );
}

// Zones that make whatever we fight there free, until their own free fights run out
export function freeFightZones(): Map<Location, number> {
  const zones = new Map<Location, number>();

  for (const loc of $locations`Cyberzone 1, Cyberzone 2, Cyberzone 3`) {
    zones.set(loc, CyberRealm.cyberrealmFreeFights());
  }
  zones.set(
    $location`An Unusually Quiet Barroom Brawl`,
    SpeakEasy.remainingSpeakeasyFreeFights(),
  );

  return zones;
}

export function isFreeMonster(
  mon: Monster,
  loc: Location = $location.none,
): boolean {
  //No free fights in Avant Guard. Well, there are, but they now have non-free bodyguards so anything that is free now costs a turn
  if (in_avantGuard()) {
    return false;
  }

  if (
    !bluevsred_willEncounterFight(mon) &&
    (currentRound() === 0 || lastMonster() !== mon)
  ) {
    return false;
  }

  if (isSpadeDugSkeleton(mon) || isRoseGardenMonster(mon)) return true;

  if (isNaturallyFree(mon)) {
    return true;
  }

  if (
    mon === BaseballDiamond.baseballFreefightMonster() &&
    BaseballDiamond.baseballFreefightsRemaining() > 0
  ) {
    return true;
  }

  if (
    mon === $monster`vibrating demon` &&
    HellsBells.auto_hellsBellsFreeFightsRemaining() > 0
  ) {
    return true;
  }

  if (
    $monster`drunk pygmy` === mon &&
    itemAmount($item`Bowl of Scorpions`) > 0 &&
    bluevsred_willEncounterFight(mon)
  ) {
    return true;
  }

  if (
    !combat_status_check("replacer") &&
    (freeFightZones().get(loc) ?? 0) > 0
  ) {
    return true;
  }

  if (
    myThrall() === $thrall`Vermincelli` &&
    myThrall().level >= 11 &&
    mon.attributes.split(" ").includes("RAT") &&
    get("_legendaryVermincelliFreeRats") < 3
  ) {
    return true;
  }

  if (
    $monsters`Perceiver of Sensations, Performer of Actions, Thinker of Thoughts`.includes(
      mon,
    )
  ) {
    if (
      myFamiliar() === $familiar`Machine Elf` &&
      get("_machineTunnelsAdv") < 5 &&
      myLocation() === $location`The Deep Machine Tunnels`
    ) {
      return true;
    }
  }

  if (get("breathitinCharges") > 0 && loc.environment === "outdoor") {
    return true;
  }

  if (
    $locations`Shadow Rift (The Ancient Buried Pyramid), Shadow Rift (The Hidden City), Shadow Rift (The Misspelled Cemetary)`.includes(
      loc,
    ) &&
    haveEffect($effect`Shadow Affinity`) > 0 &&
    !in_avantGuard()
  ) {
    return true;
  }

  return false;
}

export function auto_burningDelay(): boolean {
  if (
    (VotingBooth.voteMonster(true) ||
      AutoSourceTerminal.isOverdueDigitize() ||
      SealClubbingClub.isOverdueClubIntoNextWeek() ||
      Kramco.sausageGoblin() ||
      BackupCamera.backupTarget() ||
      CursedMagnifyingGlass.voidMonster()) &&
    myLocation() === solveDelayZone()
  ) {
    return true;
  }
  return false;
}

export function auto_gettingLucky(): boolean {
  return (
    haveEffect($effect`Lucky!`) > 0 && zone_hasLuckyAdventure(myLocation())
  );
}

export function auto_queueIgnore(): boolean {
  // Encounter priorities can be read on here
  // https://github.com/loathers/encounter/blob/main/hierarchy.mermaid
  if (
    auto_burningDelay() ||
    auto_gettingLucky() ||
    auto_haveQueuedForcedNonCombat()
  ) {
    return true;
  }
  return false;
}

export function auto_deleteMail(msg: kmailObject): boolean {
  if (
    msg.fromid === 0 &&
    msg.message.includes(
      "We found this telegram at the bottom of an old bin of mail.",
    )
  ) {
    return true;
  }
  if (
    msg.fromid === 0 &&
    msg.message.includes(
      "One of my agents found a copy of a telegram in the Council's fileroom",
    )
  ) {
    return true;
  }
  if (get("tscend_consultChoice") !== "") {
    const id: number = toInt(getPlayerId(get("tscend_consultChoice")));
    if (
      msg.fromid === id &&
      msg.message.includes("completed your relationship fortune test") &&
      get("tscend_hideAdultery", false)
    ) {
      return true;
    }
  }
  if (
    msg.fromid === 3690803 &&
    msg.message.includes("completed your relationship fortune test") &&
    get("tscend_hideAdultery", false)
  ) {
    return true;
  }

  if (
    msg.fromid === -1 &&
    msg.message.includes(
      "Your dedication to helping me fight crime in Gotpork city almost makes me forget about the fact that crime in Gotpork city cost me my parents.",
    )
  ) {
    return true;
  }

  if (msg.fromname === "Lady Spookyraven\\'s Ghost") {
    return true;
  }
  if (msg.fromname === "Lady Spookyraven's Ghost") {
    return true;
  }
  return false;
}

function LX_summonMonsterDo(): boolean {
  // summon mountain man if we know the ore we need and still need 2 or more
  // don't summon if we have model train set as it is an easy source of ore
  const oreGoal: Item = get("trapperOre");
  if (
    internalQuestStatus("questL08Trapper") < 2 &&
    !TrainSet.haveTrainSet() &&
    oreGoal !== $item.none &&
    itemAmount(oreGoal) < 3 &&
    bluevsred_willEncounterFight($monster`mountain man`)
  ) {
    // We block on mountain man as it's higher priority

    const result =
      auto_summonMountainManImpl(!isAnySoftBlockReleased(), "summon") ===
      "pass";

    // If we don't have more than one summon available, then we don't let summon get used
    if (result || summonMonsterCount($monster`mountain man`, true) < 2) {
      return result;
    }
  }
  // summon screambat if we are at last wall to knock down and don't have a sonar-in-a-biscuit
  if (
    internalQuestStatus("questL04Bat") === 2 &&
    (!auto_is_valid($item`sonar-in-a-biscuit`) ||
      itemAmount($item`sonar-in-a-biscuit`) === 0) &&
    // If we have no bat wings left
    (!BatWings.haveBatWings() ||
      (get("batWingsGuanoJunction") && get("batWingsBatratBurrow"))) &&
    // If we're not going to backfarm for the enchanted bean
    (internalQuestStatus("questL10Garbage") > 0 ||
      itemAmount($item`enchanted bean`) > 0) &&
    // If we're not going to map our way to a bat
    (!auto_have_skill($skill`Comprehensive Cartography`) ||
      get("lastCartographyGuanoJunction") === myAscensions()) &&
    // If shen does not want this zone
    !L11_Shen.shenShouldDelayZone($location`The Batrat and Ratbat Burrow`) &&
    canSummonMonster($monster`screambat`)
  ) {
    if (summonMonster($monster`screambat`)) {
      return true;
    }
  }

  if (
    auto_is_valid($item`smut orc keepsake box`) &&
    itemAmount($item`smut orc keepsake box`) === 0 &&
    myLevel() >= 9 &&
    (lumberCount() < bridgeGoal() || fastenerCount() < bridgeGoal()) &&
    canSummonMonster($monster`smut orc pervert`)
  ) {
    // summon pervert here but handling of L9 quest will open box
    if (GreyGoose.haveGreyGoose()) {
      handleFamiliar$1($familiar`Grey Goose`);
    }
    if (summonMonster($monster`smut orc pervert`)) {
      return true;
    }
  }
  // summon LFM if don't have autumnaton since that guarantees 1 turn to get 5 barrels
  const gunpowder_left: number =
    5 - itemAmount($item`barrel of gunpowder`) - ArchSpade.spadeDigsRemaining();
  function canCopyLFM(): boolean {
    return (
      Bofa.canHabitat() ||
      BackupCamera.backupUsesLeft() >= Math.max(gunpowder_left - 1, 0)
    );
  }
  if (
    get("sidequestLighthouseCompleted") === "none" &&
    gunpowder_left > 0 &&
    myLevel() >= 12 &&
    auto_wandererFightsLeft($monster`lobsterfrogman`) === 0 &&
    canSummonMonster($monster`lobsterfrogman`) &&
    (canCopyLFM() || gunpowder_left === 1) &&
    get("lastEncounter") !== $monster`lobsterfrogman`.toString() &&
    !Autumnaton.hasAutumnaton()
  ) {
    if (summonMonster($monster`lobsterfrogman`)) {
      return true;
    }
  }
  // get war outfit if have yr available.
  // check for lvl 9 as that is when "L12_preOutfit" will try to get the prewar outfit. Better to summon and skip to war outfit
  if (
    !possessOutfit("Frat Warrior Fatigues") &&
    auto_warSide() === "fratboy" &&
    canYellowRay() &&
    myLevel() >= 9 &&
    (canSummonMonster($monster`War Frat 151st Infantryman`) ||
      (calculateTheUniverseRemaining() === 0 &&
        (canSummonMonster($monster`War Frat Mobile Grill Unit`) ||
          canSummonMonster($monster`Orcish Frat Boy Spy`))))
  ) {
    if (!adjustForYellowRayIfPossible()) {
      prepareYellowRayNextCombat(12);
    }

    // attempt to use calculate the universe
    if (summonMonster($monster`War Frat 151st Infantryman`)) {
      return true;
    }
    if (calculateTheUniverseRemaining() === 0) {
      // attempt to summon other sources of outfit
      if (summonMonster($monster`War Frat Mobile Grill Unit`)) {
        return true;
      }
      if (summonMonster($monster`Orcish Frat Boy Spy`)) {
        return true;
      }
    }
  }
  if (
    !possessOutfit("War Hippy Fatigues") &&
    auto_warSide() === "hippy" &&
    canYellowRay() &&
    myLevel() >= 12 &&
    (canSummonMonster($monster`War Hippy Airborne Commander`) ||
      canSummonMonster($monster`War Hippy Spy`))
  ) {
    adjustForYellowRayIfPossible();
    if (summonMonster($monster`War Hippy Airborne Commander`)) {
      return true;
    }
    if (summonMonster($monster`War Hippy Spy`)) {
      return true;
    }
  }
  // summon astronomer if only missing star chart for star key
  // only in Hardcore or if we have no pulls remaining as we can just pull a star chart in Normal
  if (
    needStarKey() &&
    itemAmount($item`star`) >= 8 &&
    itemAmount($item`line`) >= 7 &&
    canSummonMonster($monster`Astronomer`) &&
    (inHardcore() || pullsRemaining() < 1)
  ) {
    if (summonMonster($monster`Astronomer`)) {
      return true;
    }
  }
  // summon additional monsters in heavy rains with rain man when available
  if (haveSkill($skill`Rain Man`) && myRain() >= 50) {
    // summon Family Jewels or Bush to get only stars
    if (
      needStarKey() &&
      itemAmount($item`star`) < 8 &&
      itemAmount($item`line`) >= 7
    ) {
      if (
        canSummonMonster($monster`Family Jewels`) &&
        summonMonster($monster`Family Jewels`)
      ) {
        return true;
      }
      if (canSummonMonster($monster`Bush`) && summonMonster($monster`Bush`)) {
        return true;
      }
    }
    // summon Trouser Snake or Box to get only lines
    if (
      needStarKey() &&
      itemAmount($item`star`) >= 8 &&
      itemAmount($item`line`) < 7
    ) {
      if (
        canSummonMonster($monster`Trouser Snake`) &&
        summonMonster($monster`Trouser Snake`)
      ) {
        return true;
      }
      if (canSummonMonster($monster`Box`) && summonMonster($monster`Box`)) {
        return true;
      }
    }
    // summon Skinflute or Camel's Toe to get both stars and lines
    if (
      needStarKey() &&
      itemAmount($item`star`) < 8 &&
      itemAmount($item`line`) < 7
    ) {
      if (
        canSummonMonster($monster`Skinflute`) &&
        summonMonster($monster`Skinflute`)
      ) {
        return true;
      }
      if (
        canSummonMonster($monster`Camel's Toe`) &&
        summonMonster($monster`Camel's Toe`)
      ) {
        return true;
      }
    }
  }

  return false;
}

export const LX_summonMonsterTask: QuestTask = registerQuestTask({
  name: "LX_summonMonster",
  completed: () => false,
  do: LX_summonMonsterDo,
  // We don't list the possible desired encounters, it'd be a decent idea to, but it makes it harder to maintain
});

export function canSummonMonster(mon: Monster): boolean {
  return summonMonster(mon, true);
}

export function summonMonster(
  mon: Monster,
  speculative: boolean = false,
): boolean {
  return summonMonsterCount(mon, speculative) > 0;
}

function lustEnthusiastSummon(mon: Monster, speculative: boolean): boolean {
  if (
    !auto_have_skill($skill`Lust Enthusiast`) ||
    get("_tscend_lustEnthusiastUsed") ||
    get("lastCopyableMonster") !== mon
  ) {
    return false;
  }
  if (speculative) return true;

  auto_log_info(`Lust Enthusiast will summon: ${mon}`, "blue");
  set("_tscend_lustEnthusiastUsed", true);

  if (
    !autoAdvBypass$1(
      `runskillz.php?action=Skillz&whichskill=${$skill`Lust Enthusiast`.id}&quantity=1&targetplayer=${myId()}&pwd`,
    )
  ) {
    return false;
  }

  handleTracker({
    tracker: "summons",
    monster: mon,
    source: $skill`Lust Enthusiast`.toString(),
  });
  return true;
}

export function summonMonsterCount(
  mon: Monster,
  speculative: boolean = true,
): number {
  let summonSources: number = 0;
  if (!speculative) {
    auto_log_debug(`Trying to summon ${mon}`, "blue");
    set("tscend_nonAdvLoc", true);
  }

  if (!speculative) {
    // Equip the combat lover's locket if we're missing a monster about to be summoned
    if (
      CombatLoversLocket.haveCombatLoversLocket() &&
      mon.id > 0 &&
      mon.copyable &&
      !CombatLoversLocket.monsterInLocket(mon)
    ) {
      auto_log_info(
        `We want to get the "${mon}" monster into the combat lover's locket from summoning, so we're bringing it along.`,
        "blue",
      );
      autoEquip($item`combat lover's locket`);
    }
    // Equip a copier if we want to copy it
    if (auto_wantToCopy(mon)) {
      auto_log_info(
        `We want to copy the ${mon} so adjusting for our equipment if possible.`,
      );
      adjustForCopyIfPossible(mon);
    }
    // the chain that follows allows no gear change, so this has to be worn for the summon itself
    if (auto_wantToCreateWanderer(myLocation(), mon)) {
      adjustForWandererCreatorIfPossible(mon);
    }
  }
  // methods which can only summon monsters should be attempted first
  // Here we're checking mimic first, but only if it already has the monster egg and we are not speculating
  if (
    !speculative &&
    ChestMimic.eggMonsters().has(mon) &&
    AutoChestMimic.meggFight(mon, speculative)
  ) {
    auto_log_debug(
      `${speculative ? "Can" : "Did"} summon ${mon} via chest mimics`,
      "blue",
    );
    summonSources += Math.floor(
      ($familiar`Chest Mimic`.experience + (speculative ? 0 : 100)) / 100,
    );

    if (!speculative) return summonSources;
  }
  // methods which require specific circumstances
  if (mon === $monster`War Frat 151st Infantryman`) {
    // calculate the universe's only summon we want, so prioritize using it
    if (LX_calculateTheUniverse(speculative)) {
      auto_log_debug(
        `${speculative ? "Can" : "Did"} summon ${mon} via calculate the universe`,
        "blue",
      );
      summonSources++;
      if (!speculative) return summonSources;
    }
    // Never consider an alternative if we can calculate this
    if (calculateTheUniverseRemaining() > 0) {
      return summonSources;
    }
  }
  if (rainManSummon(mon, speculative)) {
    auto_log_debug(
      `${speculative ? "Can" : "Did"} summon ${mon} via rain man`,
      "blue",
    );
    summonSources++;
    if (!speculative) return summonSources;
  }
  if (lustEnthusiastSummon(mon, speculative)) {
    auto_log_debug(
      `${speculative ? "Can" : "Did"} summon ${mon} via Lust Enthusiast`,
      "blue",
    );
    summonSources++;
    if (!speculative) return summonSources;
  }
  const copyItem: Item = heldSummoningItem(mon);
  if (
    copyItem !== $item.none &&
    (speculative || handleCopiedMonster(copyItem))
  ) {
    auto_log_debug(
      `${speculative ? "Can" : "Did"} summon ${mon} via ${copyItem}`,
      "blue",
    );
    summonSources++;
    if (!speculative) return summonSources;
  }
  // todo add support for Baa'baa'bu'ran with deck of every card sheep card
  if (TimeSpinner.timeSpinnerCombat(mon, speculative)) {
    auto_log_debug(
      `${speculative ? "Can" : "Did"} summon ${mon} via time spinner`,
      "blue",
    );
    summonSources++;
    if (!speculative) return summonSources;
  }
  // methods which can only summon monsters should be attempted first
  if (AutoChestMimic.meggFight(mon, speculative)) {
    auto_log_debug(
      `${speculative ? "Can" : "Did"} summon ${mon} via chest mimics`,
      "blue",
    );
    summonSources += Math.floor(
      ($familiar`Chest Mimic`.experience + (speculative ? 0 : 100)) / 100,
    );

    if (!speculative) return summonSources;
  }

  if (CombatLoversLocket.fightLocketMonster(mon, speculative)) {
    auto_log_debug(
      `${speculative ? "Can" : "Did"} summon ${mon} via combat lover's locket`,
      "blue",
    );
    summonSources++;
    if (!speculative) return summonSources;
  }
  if (AutoClan.handleFaxMonster(mon, !speculative)) {
    auto_log_debug(
      `${speculative ? "Can" : "Did"} summon ${mon} via fax`,
      "blue",
    );
    summonSources++;
    if (!speculative) return summonSources;
  }
  // methods which can do more than summon monsters
  if (CargoShorts.cargoShortsOpenPocket$2(mon, speculative)) {
    auto_log_debug(
      `${speculative ? "Can" : "Did"} summon ${mon} via cargo shorts`,
      "blue",
    );
    summonSources++;
    if (!speculative) return summonSources;
  }
  if (speculative && GenieBottle.canGenieCombat(mon)) {
    auto_log_debug(`Can summon ${mon} via wishing`, "blue");
    let wishesAvailable = itemAmount($item`pocket wish`);

    if (
      itemAmount($item`genie bottle`) > 0 &&
      auto_is_valid($item`genie bottle`)
    ) {
      wishesAvailable += 3 - get("_genieWishesUsed");
    }
    summonSources += Math.min(wishesAvailable, 3) - get("_genieFightsUsed");
  } else if (!speculative && GenieBottle.makeGenieCombat(mon)) {
    auto_log_debug(`Did summon ${mon} via wishing`, "blue");
    summonSources++;
    if (!speculative) return summonSources;
  }

  return summonSources;
}

// "pass": summoned a mountain man this turn
// "delay": held off summoning because waiting should get us a better ore payout
// "fail": held off summoning with no reason to expect waiting will help
type MountainManSummonResult = "pass" | "delay" | "fail";

// "baseball" doesn't look at the lineup, so the baseball side can ask us without recursing
type MountainManSummonMode = "summon" | "speculate" | "baseball";

// won't summon at all if we need an extra ore drop but can't guarantee one via Cat Burglar or YR+McTwist
export function auto_summonMountainMan(
  canDelay: boolean = !isAnySoftBlockReleased(),
): boolean {
  return (
    internalQuestStatus("questL08Trapper") <= 1 &&
    auto_summonMountainManImpl(canDelay, "summon") === "pass"
  );
}

// true if auto_summonMountainMan() would currently hold off summoning to wait for a better payout,
// rather than because it can't summon at all. Never attempts a summon itself.
export function auto_summonMountainManIsDelaying(): boolean {
  return (
    internalQuestStatus("questL08Trapper") <= 1 &&
    auto_summonMountainManImpl(!isAnySoftBlockReleased(), "speculate") ===
      "delay"
  );
}

export function auto_mountainManWantsBaseballYellowRay(): boolean {
  return (
    internalQuestStatus("questL08Trapper") <= 1 &&
    auto_summonMountainManImpl(false, "baseball") === "pass"
  );
}

function mountainManYellowRayOnCooldown(canDelay: boolean): boolean {
  return (
    haveEffect($effect`Everything Looks Yellow`) > 0 &&
    !isYellowRayingNextCombat() &&
    !adjustForYellowRayIfPossible($monster`mountain man`, true) &&
    // waiting out the cooldown is better than spending consumables on a ray
    (canDelay || !prepareYellowRayNextCombat(6, true))
  );
}

function auto_summonMountainManImpl(
  canDelay: boolean,
  mode: MountainManSummonMode,
): MountainManSummonResult {
  if (
    internalQuestStatus("questL08Trapper") > 1 ||
    !bluevsred_willEncounterFight($monster`mountain man`)
  ) {
    return "fail";
  }

  if (!canSummonMonster($monster`mountain man`)) {
    // If we could still gain the exp for mimic
    if (
      AutoChestMimic.haveChestMimic() &&
      canChangeToFamiliar($familiar`Chest Mimic`)
    ) {
      return "delay";
    }
    return "fail";
  }
  const oreGoal: Item = get("trapperOre");
  if (oreGoal === $item.none) return "fail";
  const drops = getMonsterDrops($monster`mountain man`).filter(
    (d) => oreGoal === d.item,
  );
  const dropCount = drops.length;

  // the full remaining need, unclamped by what a single kill can realistically produce
  const oreShortfall: number = 3 - itemAmount(oreGoal);

  // a pull saves us a second fight for whatever this one can't drop, nothing more
  const pullableOres: number = canPull(oreGoal) ? 1 : 0;
  const oresNeededFromFight: number = oreShortfall - pullableOres;
  if (oresNeededFromFight <= 0) return "fail";

  let neededDropCount = oreShortfall;

  const canPlayBaseball: boolean =
    BaseballDiamond.haveBaseballDiamond() &&
    BaseballDiamond.baseballInningsRemaining() > 0;
  // the baseball's yellow ray finisher gives 2 ores on top of the fight's own drops
  const baseballOres: number = (
    mode === "baseball"
      ? canPlayBaseball
      : BaseballDiamond.baseballRecruitWouldFinish(
          $monster`mountain man`,
          $element`hot`,
        )
  )
    ? 2
    : 0;

  // Without the Cat Burglar a summon can never give more than its drops, doubled by McTwist.
  // Waiting for a bigger payout than that is waiting forever, so aim for what we can reach.
  if (!auto_have_familiar($familiar`Cat Burglar`)) {
    const maxOresPerSummon =
      dropCount * (auto_can_equip($item`pro skateboard`) ? 2 : 1) +
      baseballOres;
    neededDropCount = Math.min(neededDropCount, maxOresPerSummon);
  }

  if (neededDropCount <= 0) return "fail";

  // The count of ores that will drop without further interaction required from us
  const oresAlreadyDropping: number = drops.filter((d) =>
    isDropCapped(d),
  ).length;
  let oresAcquired: number = oresAlreadyDropping;
  let shouldUseKitten: boolean = false;
  let shouldYR: boolean = false;
  let shouldMcTwist: boolean = false;
  let shouldBaseballYR: boolean = false;
  const willUse: string[] = [];

  if (oresAlreadyDropping > 0) {
    willUse.push(
      `We can naturally drop ${oresAlreadyDropping} of the ${neededDropCount} ${oreGoal}${neededDropCount !== 1 ? "s" : ""} we need`,
    );
  } else {
    willUse.push(
      `We can't naturally drop the ${neededDropCount} ${oreGoal}${neededDropCount !== 1 ? "s" : ""} that we need`,
    );
  }

  // If we can use the kitten to get every ore, then do so, we do this deliberately because if we can save a YR, then save it.
  if (
    CatBurglar.catBurglarHeistsLeft() > 0 &&
    oresAcquired < neededDropCount &&
    oresAcquired + CatBurglar.catBurglarHeistsLeft() >= oresAcquired
  ) {
    const willGive = Math.min(
      CatBurglar.catBurglarHeistsLeft(),
      neededDropCount - oresAcquired,
    );
    willUse.push(
      `We will Kitten Burglar Heist for an extra ${willGive} ${oreGoal}${willGive !== 1 ? "s" : ""} = ${oresAcquired + willGive}`,
    );
    oresAcquired += willGive;
    shouldUseKitten = true;
  }

  // If we could use baseball diamond to grab the ores, then, do so, delay if needed
  const wantsBaseballYellowRay =
    oresAcquired < neededDropCount && canPlayBaseball;

  if (mode === "baseball") return wantsBaseballYellowRay ? "pass" : "fail";

  if (wantsBaseballYellowRay) {
    if (baseballOres > 0) {
      willUse.push(
        `We will baseball diamond YR for an extra ${baseballOres} ${oreGoal}s = ${oresAcquired + baseballOres}`,
      );
      oresAcquired += baseballOres;
      shouldBaseballYR = true;
    } else if (
      canDelay &&
      isSoftBlockInPlace(
        "baseballDiamond",
        `waiting for a baseball lineup that can finish a yellow ray on a ${$monster`mountain man`}`,
      )
    ) {
      return "delay";
    }
  }

  // Use a YR if we need more ores and we did not cap the drop
  if (
    oresAcquired < neededDropCount &&
    oresAlreadyDropping < dropCount &&
    // Our yellow rays are merely on cooldown, so don't count on one we can't fire today
    !mountainManYellowRayOnCooldown(canDelay)
  ) {
    const wouldGain = dropCount - oresAlreadyDropping;
    willUse.push(`We will Yellow Ray for an extra ${wouldGain} ${oreGoal}`);
    oresAcquired += wouldGain;
    shouldYR = true;
  }

  // If we didn't use the kitten, and still need ores
  if (
    !shouldUseKitten &&
    neededDropCount < oresAcquired &&
    CatBurglar.catBurglarHeistsLeft() > 0
  ) {
    const willGive = Math.min(
      CatBurglar.catBurglarHeistsLeft(),
      neededDropCount - oresAcquired,
    );
    willUse.push(
      `We will Kitten Burglar Heist for an extra ${willGive} ${oreGoal}${willGive !== 1 ? "s" : ""} = ${oresAcquired + willGive}`,
    );
    oresAcquired += CatBurglar.catBurglarHeistsLeft();
    shouldUseKitten = true;
  }

  if (
    (shouldYR || oresAlreadyDropping > 0) &&
    oresAcquired < neededDropCount &&
    auto_can_equip($item`pro skateboard`) &&
    !get("_epicMcTwistUsed")
  ) {
    const willGive = shouldYR ? drops.length : oresAlreadyDropping;
    willUse.push(
      `We will '${$skill`Do an epic McTwist!`}' for an extra ${willGive} ${oreGoal}${willGive !== 1 ? "s" : ""} = ${oresAcquired + willGive}`,
    );
    oresAcquired += willGive;
    shouldMcTwist = true;
  }

  if (
    canDelay &&
    oresAcquired < Math.min(neededDropCount, oresNeededFromFight)
  ) {
    return "delay";
  }

  if (oresAcquired === 0) return "fail";

  // We'd summon at this point, but this call was only checking the verdict
  if (mode !== "summon") return "pass";

  auto_log_info(
    `We need ${neededDropCount} ${oreGoal}${neededDropCount !== 1 ? "s" : ""}, trying to summon a mountain man`,
  );

  willUse.forEach((s) => auto_log_info(s));

  // This kill's drops, even after every boost above, won't cover the full ore need -
  // let copy.dat know so an available copier can fight it again this same encounter
  // instead of us having to summon a whole separate mountain man later.
  set("tscend_mountainManWantCopy", oresAcquired < oresNeededFromFight);

  // If we failed to setup a YR
  if (
    shouldYR &&
    !adjustForYellowRayIfPossible($monster`mountain man`) &&
    !prepareYellowRayNextCombat(6)
  ) {
    return "fail";
  }
  if (shouldMcTwist && !autoEquip($item`pro skateboard`)) {
    auto_log_info(
      `Failed to equip pro skatebard so we can ${$skill`Do an epic McTwist!`} for Mountain Man`,
    );
    // If we can quietly exit
    if (!isYellowRayingNextCombat()) {
      return "fail";
    }
    auto_log_info(`But we're continuing regardless, we've already setup a YR.`);
  }
  if (shouldBaseballYR && !autoEquip($item`Baseball Diamond`)) {
    auto_log_info(`Failed to equip baseball diamond for Mountain Man`);
    // If we can quietly exit
    if (!isYellowRayingNextCombat()) {
      return "fail";
    }
    auto_log_info(`But we're continuing regardless, we've already setup a YR.`);
  }

  if (shouldUseKitten && !handleFamiliar$1($familiar`Cat Burglar`)) {
    auto_log_info(`Failed to use the familiar Cat Burglar for Mountain Man`);
    // If we can quietly exit
    if (!isYellowRayingNextCombat()) {
      return "fail";
    }
    auto_log_info(`But we're continuing regardless, we've already setup a YR.`);
  }

  const summoned: boolean = summonMonster($monster`mountain man`);
  // the fight (and any chained copy) has now fully resolved, so this desire is spent
  set("tscend_mountainManWantCopy", false);
  return summoned ? "pass" : "fail";
}

export function summonedMonsterToday(mon: Monster): boolean {
  const summonedMonsters: string = get("tscend_summons");
  const searchString: string = `(${myDaycount()}:${mon.toString()}`;
  return summonedMonsters.includes(searchString);
}

export function handleCopiedMonster(itm: Item, option?: CombatMacro): boolean {
  let id: number = 0;
  switch (itm) {
    case $item`Rain-Doh black box`:
      return handleCopiedMonster($item`Rain-Doh box full of monster`, option);
    case $item`Spooky Putty sheet`:
      return handleCopiedMonster($item`Spooky Putty monster`, option);
    case $item`4-d camera`:
      return handleCopiedMonster($item`shaking 4-d camera`, option);
    case $item`unfinished ice sculpture`:
      return handleCopiedMonster($item`ice sculpture`, option);
    case $item`print screen button`:
      return handleCopiedMonster($item`screencapped monster`, option);
    case $item`Rain-Doh box full of monster`:
      if (get("rainDohMonster") === $monster.none) {
        auto_abort(`${itm} has no monster so we can't use it`);
      }
      id = itm.id;
      break;
    case $item`Spooky Putty monster`:
      if (get("spookyPuttyMonster") === $monster.none) {
        auto_abort(`${itm} has no monster so we can't use it`);
      }
      id = itm.id;
      break;
    case $item`shaking 4-d camera`:
      if (get("cameraMonster") === $monster.none) {
        auto_abort(`${itm} has no monster so we can't use it`);
      }
      if (get("_cameraUsed")) {
        auto_abort(`${itm} already used today. We can not continue`);
      }
      id = itm.id;
      break;
    case $item`ice sculpture`:
      if (itemAmount(itm) === 0) {
        auto_abort(`We do not have any ${itm}`);
      }
      if (get("iceSculptureMonster") === $monster.none) {
        auto_abort(`${itm} has no monster so we can't use it`);
      }
      if (get("_iceSculptureUsed")) {
        auto_abort(`${itm} already used today. We can not continue`);
      }
      id = itm.id;
      break;
    case $item`screencapped monster`:
      if (get("screencappedMonster") === $monster.none) {
        auto_abort(`${itm} has no monster so we can't use it`);
      }
      id = itm.id;
      break;
  }
  if (id !== 0) {
    return autoAdvBypass$1(
      `inv_use.php?pwd&which=3&whichitem=${id}`,
      $location`Noob Cave`,
      option,
    );
  }
  return false;
}

export function maxSealSummons(): number {
  if (itemAmount($item`Claw of the Infernal Seal`) > 0) {
    return 10;
  }
  return 5;
}

export function acquireCombatMods(amt: number, doEquips: boolean): boolean {
  if (amt < 0) {
    return providePlusNonCombat$3(
      Math.min(auto_combatModCap(), -1 * amt),
      doEquips,
    );
  } else if (amt > 0) {
    const desiredAmount = Math.min(auto_combatModCap(), amt);

    return (
      providePlusCombat(desiredAmount, myLocation(), doEquips) >= desiredAmount
    );
  }
  return true;
}

export function basicAdjustML(): boolean {
  if (is_boris()) {
    return borisAdjustML();
  }
  if (in_plumber()) {
    // We don't get many stats from combat - no point running ML.
    auto_change_mcd(0);
    return false;
  }
  if (monsterLevelAdjustment() > 150 && monsterLevelAdjustment() <= 160) {
    const base: number = monsterLevelAdjustment() - currentMcd();
    if (base <= 150) {
      const canhave: number = 150 - base;
      auto_change_mcd(canhave);
    }
  } else {
    if (
      (get("flyeredML") >= 10000 || get("tscend_ignoreFlyer", false)) &&
      myLevel() >= 13 &&
      !get("tscend_disregardInstantKarma", false)
    ) {
      auto_change_mcd(0);
    } else if (monsterLevelAdjustment() + (10 - currentMcd()) <= 150) {
      auto_change_mcd(11);
    }
  }
  return false;
}

export function highest_available_mcd(): number {
  if (in_koe()) {
    return 0;
  }

  if (knollAvailable() && itemAmount($item`detuned radio`) > 0) {
    if (in_glover()) {
      return 0;
    } else {
      return 10;
    }
  } else if (inGnomeSign() && gnomadsAvailable()) {
    return 10;
  } else if (canadiaAvailable()) {
    return 11;
  }
  //in_bad_moon() availability is special since it costs a turn and highest is 8 to 11 by RNG

  return currentMcd();
}

export function auto_change_mcd(
  mcd: number,
  immediately: boolean = false,
): boolean {
  let best: number = highest_available_mcd();
  if (inBadMoon()) {
    best = 11;
  }
  //under level 13 we want to level up. level 14+ we already missed the instant karma, no point in holding back anymore.
  if (myLevel() === 13 && !get("tscend_disregardInstantKarma", false)) {
    if (
      get("questL12War") === "finished" ||
      get("sidequestArenaCompleted") !== "none" ||
      get("flyeredML") >= 10000 ||
      get("tscend_ignoreFlyer", false)
    ) {
      mcd = 0;
    }
  }
  mcd = Math.min(mcd, best);
  const next: number = Math.max(0, mcd);

  set("tscend_mcd_target", next); // if we return without setting this, we will flip-flop the mcd every adventure...

  if (next === currentMcd()) {
    return true;
  }

  if (immediately) {
    return changeMcd(next);
  }
  //for non immediate changes we still return true because the mafia setting was changed and MCD will be changed later.
  return true;
}

export function evokeEldritchHorror(option?: CombatMacro): boolean {
  if (!haveSkill($skill`Evoke Eldritch Horror`)) {
    return false;
  }
  if (get("_eldritchHorrorEvoked")) {
    return false;
  }
  if (myMp() < mpCost($skill`Evoke Eldritch Horror`)) {
    return false;
  }

  const pages: Map<number, string> = new Map();
  pages.set(
    0,
    `runskillz.php?pwd=&targetplayer${myId()}&quantity=1&whichskill=168`,
  );
  return autoAdvBypass(0, pages, $location`Noob Cave`, option);
}

export function fightScienceTentacle(): boolean {
  if (in_koe() || in_avantGuard()) {
    return false;
  }
  if (get("_eldritchTentacleFought")) {
    return false;
  }

  if (!handleServant($servant`Scribe`)) {
    handleServant($servant`Cat`);
  }

  visitUrl("place.php?whichplace=forestvillage&action=fv_scientist");

  const choices: Map<number, string> = new Map(
    Object.entries(availableChoiceOptions()).map(([_k, _v]) => [toInt(_k), _v]),
  );
  let abortChoice: number = 0;
  for (const [idx, text] of choices) {
    if (text === "Great!") {
      abortChoice = idx;
      break;
    }
  }

  if (
    (choices.get(1) ?? "") !==
      "Can I fight that tentacle you saved for science?" ||
    abortChoice === 0
  ) {
    set("_eldritchTentacleFought", true);
    visitUrl(`choice.php?whichchoice=1201&pwd=&option=${abortChoice}`);
    return false;
  }

  set("tscend_nonAdvLoc", true);
  visitUrl(`choice.php?whichchoice=1201&pwd=&option=${abortChoice}`);
  set("tscend_nextEncounter", "Eldritch Tentacle");
  const pages: Map<number, string> = new Map();
  pages.set(0, "place.php?whichplace=forestvillage&action=fv_scientist");
  pages.set(1, "choice.php?whichchoice=1201&pwd=&option=1");
  return autoAdvBypass(0, pages, $location`Noob Cave`);
}

export type SealSummon = {
  figurine: Item;
  monster: Monster;
  candles: number;
  level: number;
  fromHermit: boolean;
};

// ordered weakest first, so the last usable entry is the strongest seal we can summon
const sealSummons: SealSummon[] = [
  {
    figurine: $item`figurine of a wretched-looking seal`,
    monster: $monster`Spawn of Wally`,
    candles: 1,
    level: 1,
    fromHermit: false,
  },
  {
    figurine: $item`figurine of a cute baby seal`,
    monster: $monster`broodling seal`,
    candles: 5,
    level: 5,
    fromHermit: false,
  },
  {
    figurine: $item`figurine of an armored seal`,
    monster: $monster`Centurion of Sparky`,
    candles: 10,
    level: 9,
    fromHermit: false,
  },
  {
    figurine: $item`figurine of an ancient seal`,
    monster: $monster`hermetic seal`,
    candles: 3,
    level: 6,
    fromHermit: true,
  },
];

function canAcquireSealFigurine(summon: SealSummon): boolean {
  if (itemAmount(summon.figurine) > 0) {
    return true;
  }

  // hermit figurines cost worthless items we only want to spend on day 1
  return summon.fromHermit
    ? myDaycount() === 1 && isHermitAvailable()
    : guildStoreAvailable();
}

export function bestSealSummon(): SealSummon {
  const usable = sealSummons.filter(
    (summon) =>
      myLevel() >= summon.level &&
      canAcquireSealFigurine(summon) &&
      bluevsred_willEncounterFight(summon.monster),
  );
  return usable[usable.length - 1];
}

function sealSummonCost(
  summon: SealSummon,
  figurinesOwned: number,
  candlesOwned: number,
): number {
  return (
    (figurinesOwned > 0 ? 0 : npcPrice(summon.figurine)) +
    npcPrice($item`seal-blubber candle`) *
      Math.max(0, summon.candles - candlesOwned)
  );
}

function ownedSealFigurines(): Map<SealSummon, number> {
  return new Map(
    sealSummons
      .filter((summon) => myLevel() >= summon.level)
      .map((summon) => [summon, itemAmount(summon.figurine)]),
  );
}

function cheapestAffordableSeal(
  figurinesOwned: Map<SealSummon, number>,
  candlesOwned: number,
  meat: number,
): { summon: SealSummon; owned: number; cost: number } | undefined {
  return [...figurinesOwned.entries()]
    .filter(([summon, owned]) => owned > 0 || !summon.fromHermit)
    .map(([summon, owned]) => ({
      summon,
      owned,
      cost: sealSummonCost(summon, owned, candlesOwned),
    }))
    .sort((a, b) => a.cost - b.cost)
    .find(({ cost }) => cost <= meat);
}

export function cheapestSealSummon(): SealSummon | undefined {
  return cheapestAffordableSeal(
    ownedSealFigurines(),
    itemAmount($item`seal-blubber candle`),
    myMeat(),
  )?.summon;
}

export function sealSummonsAffordable(cap: number): number {
  const figurinesOwned = ownedSealFigurines();
  let meat: number = myMeat();
  let candles: number = itemAmount($item`seal-blubber candle`);

  let affordable = 0;
  while (affordable < cap) {
    const next = cheapestAffordableSeal(figurinesOwned, candles, meat);
    if (!next) {
      break;
    }

    meat -= next.cost;
    candles = Math.max(0, candles - next.summon.candles);
    figurinesOwned.set(next.summon, Math.max(0, next.owned - 1));
    affordable++;
  }
  return affordable;
}

export function summonSeal(summon: SealSummon, option?: CombatMacro): boolean {
  const haveFigurine: boolean =
    itemAmount(summon.figurine) > 0 ||
    (summon.fromHermit
      ? acquireHermitItem(summon.figurine)
      : auto_buyUpTo(1, summon.figurine));

  if (
    !haveFigurine ||
    !auto_buyUpTo(summon.candles, $item`seal-blubber candle`)
  ) {
    return false;
  }

  return handleSealNormal(summon.figurine, option);
}

function handleSealNormal(it: Item, option?: CombatMacro): boolean {
  const summon = sealSummons.find(({ figurine }) => figurine === it);
  if (!summon) {
    return false;
  }

  if (
    get("_sealsSummoned") < maxSealSummons() &&
    itemAmount(it) > 0 &&
    itemAmount($item`seal-blubber candle`) >= summon.candles &&
    myLevel() >= summon.level
  ) {
    ensureSealClubs();
    return autoAdvBypass$1(
      `inv_use.php?pwd=&whichitem=${it.id}&checked=1`,
      $location`Noob Cave`,
      option,
    );
  } else {
    auto_abort(`Can't use ${it} for some raisin`);
  }
  return false;
}
export function handleSealElement(
  flavor: Element,
  option?: CombatMacro,
): boolean {
  let page: string = "";
  if (
    flavor === $element`hot` &&
    get("_sealsSummoned") < maxSealSummons() &&
    itemAmount($item`figurine of a charred seal`) > 0 &&
    itemAmount($item`imbued seal-blubber candle`) > 0
  ) {
    page = "inv_use.php?pwd=&whichitem=3909&checked=1";
  }
  if (
    flavor === $element`cold` &&
    get("_sealsSummoned") < maxSealSummons() &&
    itemAmount($item`figurine of a cold seal`) > 0 &&
    itemAmount($item`imbued seal-blubber candle`) > 0
  ) {
    page = "inv_use.php?pwd=&whichitem=3910&checked=1";
  }
  if (
    flavor === $element`sleaze` &&
    get("_sealsSummoned") < maxSealSummons() &&
    itemAmount($item`figurine of a slippery seal`) > 0 &&
    itemAmount($item`imbued seal-blubber candle`) > 0
  ) {
    page = "inv_use.php?pwd=&whichitem=3911&checked=1";
  }
  if (
    flavor === $element`spooky` &&
    get("_sealsSummoned") < maxSealSummons() &&
    itemAmount($item`figurine of a shadowy seal`) > 0 &&
    itemAmount($item`imbued seal-blubber candle`) > 0
  ) {
    page = "inv_use.php?pwd=&whichitem=3907&checked=1";
  }
  if (
    flavor === $element`stench` &&
    get("_sealsSummoned") < maxSealSummons() &&
    itemAmount($item`figurine of a stinking seal`) > 0 &&
    itemAmount($item`imbued seal-blubber candle`) > 0
  ) {
    page = "inv_use.php?pwd=&whichitem=3908&checked=1";
  }
  return autoAdvBypass$1(page, $location`Noob Cave`, option);
}

export function handleBarrelFullOfBarrels(daily: boolean): boolean {
  if (!get("barrelShrineUnlocked")) {
    return false;
  }
  if (daily && get("_tscend_didBarrelBustToday", false)) {
    return false;
  }
  if (!isUnrestricted($item`shrine to the Barrel god`)) {
    return false;
  }

  const page: string = visitUrl("barrel.php");

  if (!page.includes("The Barrel Full of Barrels")) {
    return false;
  }

  let smashed: number = 0;
  for (const mimic_matcher of page.matchAll(
    /<div class="ex">((?:<div class="mimic">!<\/div>)|)<a class="spot" href="choice.php[?]whichchoice=1099[&]pwd=(?:.*?)[&]option=1[&]slot=(\d\d)"><img title="(.*?)"/gs,
  )) {
    const mimic: string = mimic_matcher[1];
    const slotID: string = mimic_matcher[2];
    const label: string = mimic_matcher[3];

    if (mimic !== "") {
      auto_log_warning(`Found mimic in slot: ${slotID}`, "red");
    } else if (label === "A barrel") {
      smashed = smashed + 1;
      visitUrl(`choice.php?whichchoice=1099&pwd&option=1&slot=${slotID}`);
    }
  }
  set("_tscend_didBarrelBustToday", true);
  return smashed > 0;
}
export function auto_autosell(quantity: number, toSell: Item): boolean {
  if (myMeat() > 100000) {
    return false;
  }

  if (itemAmount(toSell) < quantity) {
    return false;
  }

  if (!in_wotsf() && !in_amw()) {
    return autosell(quantity, toSell);
  }
  if (get("totalCharitableDonations") < 1000000) {
    return autosell(quantity, toSell);
  }
  return false;
}

export function auto_runChoiceText(page_text: string): string {
  while (page_text.includes("choice.php")) {
    //# Get choice adventure number
    const begin_choice_adv_num: number =
      page_text.indexOf("whichchoice value=") + 18;
    const end_choice_adv_num: number = page_text.indexOf(
      "><input",
      begin_choice_adv_num,
    );
    const choice_adv_num: string = page_text.substring(
      begin_choice_adv_num,
      end_choice_adv_num,
    );

    const choice_adv_prop: string = `choiceAdventure${choice_adv_num}`;
    const choice_num: string = getProperty(choice_adv_prop);
    if (choice_num === "") {
      auto_abort("Unsupported Choice Adventure!");
    }

    const url: string = `choice.php?pwd&whichchoice=${choice_adv_num}&option=${choice_num}`;
    page_text = visitUrl(url);
  }
  return page_text;
}

export function doNumberology(
  goal: "battlefield" | "adventures3",
  doIt: boolean = true,
  option?: CombatMacro,
): number {
  if (!auto_have_skill($skill`Calculate the Universe`)) {
    return -1;
  }
  if (get("_universeCalculated") >= Math.min(3, get("skillLevel144"))) {
    return -1;
  }
  if (myMp() < 2) {
    return -1;
  }

  let numberwang: number = 69; // default to adventures3
  if (goal === "battlefield") {
    numberwang = 51;
  }

  const numberology: Map<number, number> = new Map(
    Object.entries(reverseNumberology()).map(([_k, _v]) => [toInt(_k), _v]),
  );

  if (numberology.has(numberwang)) {
    auto_log_info(
      `Found option for Numberology: ${numberwang} (${goal})`,
      "blue",
    );
    if (!doIt) {
      return numberology.get(numberwang) ?? 0;
    }

    if (goal === "battlefield") {
      set("tscend_nonAdvLoc", true);
      const pages: Map<number, string> = new Map();
      pages.set(0, "runskillz.php?pwd&action=Skillz&whichskill=144&quantity=1");
      pages.set(
        1,
        `choice.php?whichchoice=1103&pwd=&option=1&num=${numberology.get(numberwang) ?? 0}`,
      );
      autoAdvBypass(0, pages, $location`Noob Cave`, option);
      handleTracker({
        tracker: "summons",
        monster: $monster`War Frat 151st Infantryman`,
        source: $skill`Calculate the Universe`.toString(),
      });
    } else {
      visitUrl(
        "runskillz.php?pwd&action=Skillz&whichskill=144&quantity=1",
        true,
      );
      visitUrl(
        `choice.php?whichchoice=1103&pwd=&option=1&num=${numberology.get(numberwang) ?? 0}`,
      );
    }
    return numberology.get(numberwang) ?? 0;
  }
  return -1;
}

export function candyEggDeviler(): boolean {
  if (!(
    itemAmount($item`candy egg deviler`) > 0 ||
    storageAmount($item`candy egg deviler`) > 0
  )) {
    //do we have a Candy Egg Deviler?
    return false;
  }
  if (get("_candyEggsDeviled") >= 3) {
    //already generated our 3 deviled candy eggs today
    return false;
  }

  //Below is modified from the synthesis code
  let maxprice: number = 2500;
  if (get("tscend_maxCandyPrice", 0) !== 0) {
    maxprice = get("tscend_maxCandyPrice", 0);
  }

  const candyList: Item[] = [];
  for (const it of $items.all()) {
    for (const ut of $items`Comet Pop, black candy heart, explosion-flavored chewing gum`) {
      if (it === ut && itemAmount(it) > 0) {
        candyList.push(it);
      }
    }
    if (
      it.candy &&
      itemAmount(it) > 0 &&
      auto_mall_price(it) <= maxprice &&
      it.tradeable
    ) {
      candyList.push(it);
    }
  }
  if (candyList.length === 0) {
    getCandy();
    for (const it of $items.all()) {
      for (const ut of $items`Comet Pop, black candy heart, explosion-flavored chewing gum`) {
        if (it === ut && itemAmount(it) > 0) {
          candyList.push(it);
        }
      }
      if (
        it.candy &&
        itemAmount(it) > 0 &&
        auto_mall_price(it) <= maxprice &&
        it.tradeable
      ) {
        candyList.push(it);
      }
    }
  }
  // We skip the deviler if it's D1 and we don't have at least 3 candies
  if (
    candyList.map((i) => itemAmount(i)).reduce((l, r) => l + r, 0) <
    (myDaycount() === 1 ? 3 : 1)
  ) {
    auto_log_info("Not enough candy for a devilled candy egg");
    return false;
  }

  if (storageAmount($item`candy egg deviler`) > 0) {
    pullXWhenHaveY($item`candy egg deviler`, 0);
  }
  candyList.sort((i1, i2) => auto_mall_price(i1) - auto_mall_price(i2));
  return cliExecute(`devilcandyegg ${candyList[0]}`);
}

function getCandy(): void {
  for (const sk of $skills`Summon Crimbo Candy, Summon Candy Heart, Chubby and Plump, Summon Hilarious Objects`) {
    //use a skill if we can
    if (auto_have_skill(sk)) {
      useSkill(1, sk);
      return;
    }
  }
  if (
    ["wombat", "blender", "packrat"].includes(mySign().toLowerCase()) &&
    canAdventure($location`South of the Border`)
  ) {
    //buy some candy from gno-mart if we have gnomes
    if (auto_buyUpTo(1, $item`lime-and-chile-flavored chewing gum`)) {
      return;
    }
  }
  if (candyBlock()) {
    return;
  }
  auto_log_info("Can't get any candy");
  return;
}

export function auto_have_skill(sk: Skill): boolean {
  return auto_is_valid$2(sk) && haveSkill(sk);
}

//From Bale\'s woods.ash relay script.
function woods_questStartDo(): boolean {
  visitUrl("place.php?whichplace=woods");
  visitUrl("place.php?whichplace=forestvillage&action=fv_mystic");
  if (!in_zombieSlayer()) {
    visitUrl(
      "choice.php?pwd=&whichchoice=664&option=1&choiceform1=Sure%2C+old+man.++Tell+me+all+about+it.",
    );
    visitUrl(
      "choice.php?pwd=&whichchoice=664&option=1&choiceform1=Against+my+better+judgment%2C+yes.",
    );
    visitUrl(
      "choice.php?pwd=&whichchoice=664&option=1&choiceform1=Er,+sure,+I+guess+so...",
    );
  }
  if (knollAvailable()) {
    visitUrl("place.php?whichplace=knoll_friendly&action=dk_innabox");
    visitUrl("place.php?whichplace=forestvillage&action=fv_untinker");
  } else {
    visitUrl(
      "place.php?whichplace=forestvillage&preaction=screwquest&action=fv_untinker_quest",
    );
  }
  return true;
}

const woods_questStartTask: QuestTask = registerQuestTask({
  name: "woods_questStart",
  completed: () => possessEquipment($item`continuum transfunctioner`),
  ready: () =>
    myLevel() >= 2 &&
    !in_koe() && // no access to woods or forest village in KoE
    // distant woods access is gated behind level 2 quest & whitey's grove quest.
    // for some reason mafia doesn't track this any other way
    (internalQuestStatus("questL02Larva") >= 0 ||
      internalQuestStatus("questG02Whitecastle") >= 0) &&
    availableAmount($item`continuum transfunctioner`) === 0,
  do: woods_questStartDo,
});

export function woods_questStart(): boolean {
  return runQuestTask(woods_questStartTask);
}

export function hasShieldEquipped(): boolean {
  return itemType(equippedItem($slot`off-hand`)) === "shield";
}

export function careAboutDrops(mon: Monster): boolean {
  if (
    $monsters`Astronomer, Axe Wound, Beaver, Box, Burrowing Bishop, Bush, Camel's Toe, Family Jewels, Flange, Honey Pot, Hooded Warrior, Junk, Little Man in the Canoe, Muff, One-Eyed Willie, Pork Sword, Skinflute, Trouser Snake, Twig and Berries`.includes(
      mon,
    )
  ) {
    if (!needStarKey()) {
      return false;
    }
    if ($monster`Astronomer` === mon && itemAmount($item`star chart`) > 0) {
      return false;
    }
    //We could refine this to get rid of all the all stars / lines mobs but meh.
    if (
      $monster`Astronomer` !== mon &&
      (itemAmount($item`star`) < 8 || itemAmount($item`line`) < 7)
    ) {
      return true;
    }
    return false;
  }
  /*
pygmy bowler
pygmy witch accountant
white lion
white snake
baseball bat
briefcase bat
doughbat
perpendicular bat
skullbat
vampire bat
batrat
ratbat
beanbat
banshee librarian
knob Goblin Harem Girl
spiny skelelton
toothy sklelton
sassy pirate
smarmy pirate
swarthy pirate
tetchy pirate
toothy pirate
tipsy pirate
chatty pirate
cleanly pirate
clingy pirate
creamy pirate
crusty pirate
curmudgeonly pirate
dairy goat
ninja snowman assassin
smut orc jacker
smut orc nailer
smut orc pervert
smut orc pipelayer
smut orc screwer
Whatsian Commando Ghost
Space Tourist Explorer Ghost
Dusken Raider Ghost
Claybender Sorcerer Ghost
Battlie Knight Ghost
bearpig topiary animal
elephant (meatcar?) topiary animal
spider (duck?) topiary animal
oil cartel
oil baron
oil tycoon
Burly Sidekick
Quiet Healer
lobsterfrogman
possessed wine rack
cabinet of Dr. Limpieza
*/
  return false;
}

export function auto_recipeIngredients(
  item: Item,
  onlyMissing: boolean = false,
  doneAlready: Set<Item> = new Set(),
): Map<Item, number> {
  const map: Map<Item, number> = new Map();

  // Uh oh. Weird recipe detected.
  if (doneAlready.has(item)) return map;
  doneAlready.add(item);

  const ingreds = getIngredients(item);

  for (const [ing, amount] of Object.entries(ingreds).map(
    ([item, amount]) => [Item.get(item), amount] as [Item, number],
  )) {
    const have = onlyMissing ? itemAmount(item) : 0;

    if (amount <= have) continue;

    map.set(ing, (map.get(ing) ?? 0) + 1);

    const recipe = auto_recipeIngredients(ing, onlyMissing, doneAlready);

    for (const [i, a] of recipe) {
      map.set(i, (map.get(i) ?? 0) + a * (amount - have));
    }
  }

  return map;
}

export function effectiveDropChance(it: Item, baseDropRate: number): number {
  //0 to 100 chance to drop at end of fight
  let item_modifier: number = itemDropModifier();

  if (baseDropRate > 0) {
    if (itemType(it) === "food") {
      //todo? cooking ingredients
      item_modifier += numericModifier($modifier`Food Drop`);
    }
    if (itemType(it) === "booze") {
      //todo? cocktailcrafting ingredients
      item_modifier += numericModifier($modifier`Booze Drop`);
    }
    if (it.candy) {
      item_modifier += numericModifier($modifier`Candy Drop`);
    }
    if (
      toSlot(it) !== $slot.none &&
      $slots`hat, shirt, weapon, off-hand, pants, acc1, acc2, acc3, back`.includes(
        toSlot(it),
      )
    ) {
      item_modifier += numericModifier($modifier`Gear Drop`);

      if (toSlot(it) === $slot`hat`) {
        item_modifier += numericModifier($modifier`Hat Drop`);
      }
      if (toSlot(it) === $slot`shirt`) {
        item_modifier += numericModifier($modifier`Shirt Drop`);
      }
      if (toSlot(it) === $slot`weapon`) {
        item_modifier += numericModifier($modifier`Weapon Drop`);
      }
      if (toSlot(it) === $slot`off-hand`) {
        item_modifier += numericModifier($modifier`Offhand Drop`);
      }
      if (toSlot(it) === $slot`pants`) {
        item_modifier += numericModifier($modifier`Pants Drop`);
      }
      if ($slots`acc1, acc2, acc3`.includes(toSlot(it))) {
        item_modifier += numericModifier($modifier`Accessory Drop`);
      }
    }
  }

  let retval: number = (baseDropRate * (100 + item_modifier)) / 100.0;
  retval = Math.min(100, retval); //final drop chance % before special modifiers

  if (retval > 0) {
    if (in_lar()) {
      if (retval * 2 >= 100) {
        retval = 100;
      } else {
        retval = 0;
      }
    }

    if (in_heavyrains()) {
      let depth: number = Math.trunc(
        myLocation().waterLevel + numericModifier($modifier`Water Level`),
      );
      depth = Math.max(1, depth);
      depth = Math.min(6, depth);
      let heavyrainsWashChance: number = (5.0 * depth) / 100;
      if (haveEffect($effect`Fishy Whiskers`) > 0) {
        heavyrainsWashChance -= 0.1;
      }
      if (equippedAmount($item`fishbone catcher's mitt`) > 0) {
        //todo exact rate?
        heavyrainsWashChance -= 0.1;
      }
      retval = retval * (1 - Math.max(0, heavyrainsWashChance));
    }

    if (in_wildfire()) {
      let wildfireBurnChance: number;
      switch (myLocation().fireLevel) {
        case 5:
          wildfireBurnChance = 1;
          break;
        case 4:
          wildfireBurnChance = 0.768;
          break;
        case 3:
          wildfireBurnChance = 0.361;
          break;
        case 2:
          wildfireBurnChance = 0.109;
          break;
        default:
          wildfireBurnChance = 0;
          break;
      }
      retval = retval * (1 - wildfireBurnChance);
    }

    if (myFamiliar() === $familiar`Black Cat`) {
      //todo actual chance to lose drop?
      retval = retval * 0.75;
    } else if (myFamiliar() === $familiar`O.A.F.`) {
      //todo actual chance to lose drop?
      retval = retval * 0.75;
    }
  }

  return Math.max(0, retval);
}

export function ATSongList(): Effect[] {
  // This List contains ALL AT songs in order from Most to Least Important as to determine what effect to shrug off.
  const songs: Effect[] = [
    $effect`Inigo's Incantation of Inspiration`,
    $effect`The Ballad of Richie Thingfinder`,
    $effect`Chorale of Companionship`,
    // under normal circumstances we should never get this, but if we do we want to keep it
    $effect`Dirge of Dreadfulness (Remastered)`,
    $effect`Ode to Booze`,
    $effect`Ur-Kel's Aria of Annoyance`,
    $effect`Carlweather's Cantata of Confrontation`,
    $effect`The Sonata of Sneakiness`,
    $effect`Fat Leon's Phat Loot Lyric`,
    $effect`Polka of Plenty`,
    $effect`Psalm of Pointiness`,
    $effect`Aloysius' Antiphon of Aptitude`,
    $effect`Paul's Passionate Pop Song`,
    $effect`Donho's Bubbly Ballad`,
    $effect`Prelude of Precision`,
    $effect`Elron's Explosive Etude`,
    $effect`Benetton's Medley of Diversity`,
    $effect`Dirge of Dreadfulness`,
    $effect`Stevedave's Shanty of Superiority`,
    $effect`Brawnee's Anthem of Absorption`,
    $effect`Jackasses' Symphony of Destruction`,
    $effect`Power Ballad of the Arrowsmith`,
    $effect`Cletus's Canticle of Celerity`,
    $effect`Cringle's Curative Carol`,
    $effect`The Magical Mojomuscular Melody`,
    $effect`The Moxious Madrigal`,
  ];

  return songs;
}

export function shrugAT(anticipated: Effect): void {
  if (
    is_boris() ||
    is_jarlsberg() ||
    is_pete() ||
    isActuallyEd() ||
    in_darkGyffte() ||
    in_plumber()
  ) {
    return;
  }
  //If you think we are handling song overages, you are cray cray....
  if (haveEffect(anticipated) > 0) {
    //We have the effect, we do not need to shrug it, just let it propagate.
    return;
  }

  if (!auto_have_skill(toSkill(anticipated))) {
    //We don't know that song anyway
    return;
  }

  let maxSongs: number = 3;
  if (
    haveEquipped($item`Brimstone Beret`) ||
    haveEquipped(wrap_item($item`Operation Patriot Shield`)) ||
    haveEquipped($item`plexiglass pendant`) ||
    haveEquipped($item`Scandalously Skimpy Bikini`) ||
    haveEquipped($item`Sombrero De Vida`) ||
    haveEquipped($item`super-sweet boom box`)
  ) {
    maxSongs = 4;
  }

  if (haveEquipped($item`La Hebilla del Cinturón de Lopez`)) {
    maxSongs += 1;
  }
  if (haveEquipped($item`zombie accordion`)) {
    maxSongs += 1;
  }
  if (auto_have_skill($skill`Mariachi Memory`)) {
    maxSongs += 1;
  }

  let count_1: number = 1;

  for (const ATsong of ATSongList()) {
    if (haveEffect(ATsong) > 0) {
      count_1 += 1;
      if (count_1 > maxSongs) {
        auto_log_info(`Shrugging song: ${ATsong}`, "blue");
        uneffect(ATsong);
      }
    }
  }
  auto_log_info(`I think we're good to go to apply ${anticipated}`, "blue");
}

let $_auto_get_campground_didCheck: boolean | undefined;

let campgroundCache: { key: string; items: Map<Item, number> } | undefined;

export function auto_get_campground(): Map<Item, number> {
  //Wrapper for get_campground(), primarily deals with the oven issue in Ed.
  //Also uses Garden item as identifier for the garden in addition to what get_campground() does

  if (!haveCampground()) {
    return new Map();
  }
  const raw = getCampground();
  const key = `${JSON.stringify(raw)}|${get("tscend_haveoven", false)}|${get("tscend_haveSourceTerminal", false)}`;
  if (campgroundCache?.key === key) {
    return campgroundCache.items;
  }

  const campItems: Map<Item, number> = new Map(
    Object.entries(raw).map(([_k, _v]) => [Item.get(_k), _v]),
  );

  if (campItems.has($item`ice harvest`)) {
    campItems.set($item`packet of winter seeds`, 1);
  }
  if (campItems.has($item`frost flower`)) {
    campItems.set($item`packet of winter seeds`, 1);
  }
  if (campItems.has($item`handful of barley`)) {
    campItems.set($item`packet of beer seeds`, 1);
  }
  if (campItems.has($item`fancy beer label`)) {
    campItems.set($item`packet of beer seeds`, 1);
  }
  if (campItems.has($item`skeleton`)) {
    campItems.set($item`packet of dragon's teeth`, 1);
  }
  if (campItems.has($item`giant candy cane`)) {
    campItems.set($item`Peppermint Pip Packet`, 1);
  }
  if (campItems.has($item`peppermint sprout`)) {
    campItems.set($item`Peppermint Pip Packet`, 1);
  }
  if (campItems.has($item`ginormous pumpkin`)) {
    campItems.set($item`packet of pumpkin seeds`, 1);
  }
  if (campItems.has($item`huge pumpkin`)) {
    campItems.set($item`packet of pumpkin seeds`, 1);
  }
  if (campItems.has($item`pumpkin`)) {
    campItems.set($item`packet of pumpkin seeds`, 1);
  }
  if (campItems.has($item`cornucopia`)) {
    campItems.set($item`packet of thanksgarden seeds`, 1);
  }
  if (campItems.has($item`megacopia`)) {
    campItems.set($item`packet of thanksgarden seeds`, 1);
  }
  if (campItems.has($item`Poké-Gro fertilizer`)) {
    campItems.set($item`packet of tall grass seeds`, 1);
  }
  if (campItems.has($item`pressed black garden rose`)) {
    campItems.set($item`black garden rose`, 1);
  }

  if (
    campItems.has($item`Source terminal`) &&
    !get("tscend_haveSourceTerminal", false)
  ) {
    set("tscend_haveSourceTerminal", true);
  }

  $_auto_get_campground_didCheck ??= false;
  if (in_nuclear() && !$_auto_get_campground_didCheck) {
    $_auto_get_campground_didCheck = true;
    const temp: string = visitUrl(
      "place.php?whichplace=falloutshelter&action=vault_term",
    );
    if (temp.includes("Source Terminal")) {
      set("tscend_haveSourceTerminal", true);
    }
  }

  if (!campItems.has($item`Dramatic™ range`) && get("tscend_haveoven", false)) {
    campItems.set($item`Dramatic™ range`, 1);
  }
  if (
    !campItems.has($item`Source terminal`) &&
    get("tscend_haveSourceTerminal", false)
  ) {
    campItems.set($item`Source terminal`, 1);
  }

  campgroundCache = { key, items: campItems };
  return campItems;
}

export function haveCampgroundMaid(): boolean {
  const campItems: Map<Item, number> = auto_get_campground();
  if (campItems.has($item`Meat maid`)) {
    return true;
  }
  if (campItems.has($item`clockwork maid`)) {
    return true;
  }
  if (campItems.has($item`Meat Butler`)) {
    return true;
  }
  return false;
}

export function auto_is_valid(it: Item): boolean {
  if (!glover_usable(it.toString())) {
    if (it !== $item`protonic accelerator pack`) {
      return false;
    } else if (
      !GhostBusting.expectGhostReport() &&
      !GhostBusting.haveGhostReport()
    ) {
      return false;
    }
  }
  if (it === $item`grimstone mask`) {
    if (!isGuildClass()) {
      //it seems like all non core classes are disallowed. need to spade this to verify if any class is exempt
      return false;
    }
  }
  if (in_bhy()) {
    return bhy_is_item_valid(it);
  }
  if (in_iluh() && it.fullness > 0) {
    // only care about foods being consumable in iluh
    return iluh_foodConsumable(it.toString());
  }
  if (myPath() === $path`Trendy`) {
    return isTrendy(it);
  }

  return isUnrestricted(it);
}

export function auto_is_valid$1(fam: Familiar): boolean {
  if (is100FamRun()) {
    return get("tscend_100familiar") === fam;
  }
  if (myPath() === $path`Trendy`) {
    return isTrendy(fam);
  }
  return (
    bhy_usable(fam.toString()) &&
    glover_usable(fam.toString()) &&
    zombieSlayer_usable(fam) &&
    wereprof_usable(fam.toString()) &&
    iluh_famAllowed(fam.toString()) &&
    isUnrestricted(fam)
  );
}

export function auto_is_valid$2(sk: Skill): boolean {
  // trendy restricts which skills are valid
  if (myPath() === $path`Trendy`) {
    return isTrendy(sk);
  }
  // Hack for Legacy of Loathing as is_unrestricted returns false for Source Terminal skills
  if (
    in_lol() &&
    $skills`Extract, Turbo, Digitize, Duplicate, Portscan, Compress`.includes(
      sk,
    )
  ) {
    return true;
  }
  // No skills for the Professor except Advanced Research in WereProf
  if (is_professor() && sk !== toSkill(7512)) {
    return false;
  }
  //do not check check for B in bees hate you path. it only restricts items and not skills.
  return (
    (glover_usable(sk.toString()) ||
      (sk.passive && sk !== $skill`Disco Nap`)) &&
    bat_skillValid(sk) &&
    plumber_skillValid(sk) &&
    isUnrestricted(sk)
  );
}

export function auto_is_valid$3(eff: Effect): boolean {
  return glover_usable(eff.toString());
}

export function auto_is_valid$4(str: string): boolean {
  // unknown entries, presumably Bookshelf skills
  if (myPath() === $path`Trendy`) {
    return isTrendy(str);
  }

  return isUnrestricted(str);
}

export function auto_turbo(): boolean {
  return get("tscend_turbo", false);
}

export function auto_can_equip(it: Item, s: Slot = toSlot(it)): boolean {
  if (s === $slot`shirt` && !hasTorso()) {
    return false;
  }

  if (
    s === $slot`off-hand` &&
    toSlot(it) === $slot`weapon` &&
    !auto_have_skill($skill`Double-Fisted Skull Smashing`)
  ) {
    return false;
  }

  if (
    (s === $slot`weapon` || s === $slot`off-hand`) &&
    (in_wotsf() || (is_boris() && it !== $item`Trusty`))
  ) {
    return false;
  }

  if (
    itemType(it) === "chefstaff" &&
    (!(
      auto_have_skill($skill`Spirit of Rigatoni`) ||
      (myClass() === $class`Sauceror` &&
        equippedAmount($item`special sauce glove`) > 0) ||
      myClass() === $class`Avatar of Jarlsberg`
    ) ||
      s !== $slot`weapon`)
  ) {
    return false;
  }

  return auto_is_valid(it) && canEquip(it);
}

const monsters_text: Map<
  string,
  Map<number, Map<Monster, string[]>>
> = fileAsMap("tscend_monsters.txt", [String, Number, Monster, "string[]"]);

export function auto_getMonsters(
  category: string,
  loc: Location = myLocation(),
): Monster[] {
  return getEngine().getContext().categoryMonsters(category, loc);
}

export function auto_getMonstersAt(category: string, loc: Location): Monster[] {
  const res: Monster[] = [];
  const monsters = monsters_text.get(category);

  if (!monsters) {
    return res;
  }

  for (const [, _v0] of monsters) {
    for (const [thisMonster, conds] of _v0) {
      if (thisMonster === $monster.none) {
        auto_log_warning(
          `"${thisMonster}" does not convert to a monster properly!`,
          "red",
        );
        continue;
      }
      if (!auto_check_conditions(conds, loc)) {
        continue;
      }
      res.push(thisMonster);
    }
  }
  return res;
}

// Reads a numeric "tag:value" entry (e.g. "turnssaved:6") off a monster's line in the given
// category's .dat file
function auto_getMonsterNumberTag(
  category: string,
  monster: Monster,
  loc: Location,
  tag: string,
  fallback: number,
): number {
  const conditions = monsters_text.get(category);

  if (!conditions) return fallback;

  for (const [, byName] of conditions) {
    for (const [thisMonster, conds] of byName) {
      if (thisMonster !== monster || !auto_check_conditions(conds, loc)) {
        continue;
      }
      const match = conds.find((c) => c.startsWith(`${tag}:`));

      if (!match) continue;

      return toInt(match.slice(tag.length + 1));
    }
  }

  return fallback;
}

// The estimated turns saved by replacing this monster, as set by a "turnssaved:N" entry
// on its data/monsters/replace.dat line. Falls back to a default when unset.
export function auto_replaceTurnsSaved(enemy: Monster, loc: Location): number {
  return auto_getMonsterNumberTag("replace", enemy, loc, "turnssaved", 2);
}

// Set by a "sameday:1" entry on the monster's data/monsters/copy.dat line.
export function auto_copiesMustFinishToday(
  enemy: Monster,
  loc: Location = myLocation(),
): boolean {
  return auto_getMonsterNumberTag("copy", enemy, loc, "sameday", 0) > 0;
}

// Set by a "reserve:1" entry on the monster's data/monsters/copy.dat line.
export function auto_copiesAreReserved(
  enemy: Monster,
  loc: Location = myLocation(),
): boolean {
  return auto_getMonsterNumberTag("copy", enemy, loc, "reserve", 0) > 0;
}

// A copy.dat line's loc: is where the copy itself has to be fought, so a wanderer we bank off
// this monster only counts if we redeem it there. $location.none when it counts anywhere.
export function auto_copyRequiredZone(enemy: Monster): Location {
  for (const [, byName] of monsters_text.get("copy") ?? new Map()) {
    for (const [name, conds] of byName) {
      if (Monster.get(name) !== enemy) continue;

      const required = conds.find((c: string) => c.startsWith("loc:"));
      const where = required ? Location.get(required.slice(4)) : myLocation();

      if (!auto_check_conditions(conds, where)) continue;

      return required ? where : $location.none;
    }
  }
  return $location.none;
}

// How many more copies of this monster the tasks wanting it still expect, or undefined when nothing
// names a count and we only know that we want more.
export function auto_copiesStillNeeded(enemy: Monster): number | undefined {
  const needed =
    getDesiredMonsterFights(enemy) ?? getDesiredMonsterDropFights(enemy);

  if (needed === undefined) {
    return undefined;
  }

  // needAmount is derived from state that only updates once the fight ends, so we subtract 1 for the next fight we would otherwise get into

  return (
    needed - auto_wandererFightsLeft(enemy) - auto_copierFightsLeft(enemy) - 1
  );
}

// Caps banked wanderer fights at the monster's remaining desired fight count.
export function auto_shouldCopySomeMore(enemy: Monster): boolean {
  return (auto_copiesStillNeeded(enemy) ?? 1) > 0;
}

// A banked wanderer lands wherever we redeem it, so turns spent here re-earn what we hold.
export function auto_waitingOnQueuedWanderers(task: QuestTask): boolean {
  const { drops, fights } = taskDesiredEncounters(task);
  if (drops.length === 0 && fights.length === 0) {
    return false;
  }
  const context = getEngine().getContext();
  const zoneMonsters = taskLocations(task).flatMap((location) =>
    context
      .zoneMonsters(location)
      // Multiply's the combat rate so that the appearance rate is a spread from the monsters, not including the NC which is $monster[none]
      .map(
        ([mon, rate]) =>
          [mon, rate * (100 / location.combatPercent)] as [Monster, number],
      ),
  );

  for (const fight of fights) {
    const monsters: Monster[] = (
      Array.isArray(fight.monster) ? fight.monster : [fight.monster]
    ).filter((monster): monster is Monster => monster instanceof Monster);

    const queued = monsters.reduce(
      (total, monster) => total + auto_wandererFightsLeft(monster),
      0,
    );

    if (queued === 0) return false;
    if (queued >= fight.needAmount) continue;

    // Short on copies, but a zone already set up to always give us the monster, means we should go there regardless to save on resources
    const guaranteedHere = monsters.some((monster) =>
      zoneMonsters.some(([mon, rate]) => mon === monster && rate >= 95),
    );
    if (guaranteedHere) return false;
  }

  for (const drop of drops) {
    let queued = 0;
    for (const [monster] of zoneMonsters) {
      queued +=
        auto_wandererFightsLeft(monster) *
        ensuredDropsPerFight(monster, drop.item);
    }

    if (queued === 0) return false;
    if (queued >= drop.needAmount) continue;

    const guaranteedHere = zoneMonsters.some(
      ([mon, rate]) => rate >= 95 && ensuredDropsPerFight(mon, drop.item) > 0,
    );
    if (guaranteedHere) return false;
  }

  return isSoftBlockInPlace(
    "queuedWanderer",
    `${task.name} only wants fights we already have queued as wanderers`,
  );
}

const phylum_text: Map<string, Map<number, Map<string, string[]>>> = fileAsMap(
  "tscend_phylums.txt",
  [String, Number, String, "string[]"],
);
function auto_getPhylum(category: string, loc: Location): Phylum[] {
  const res: Phylum[] = [];
  if (!phylum_text.size) {
    auto_log_error("Could not load tscend_phylums.txt. This is bad!");
  }
  for (const [, _v0] of phylum_text.get(category) ?? new Map()) {
    for (const [name, _v1] of _v0) {
      const conds = _v1;
      const thisPhylum: Phylum = toPhylum(name);
      if (thisPhylum === $phylum.none) {
        auto_log_warning(
          `"${name}" does not convert to a phylum properly!`,
          "red",
        );
        continue;
      }
      if (!auto_check_conditions(conds, loc)) {
        continue;
      }
      res.push(thisPhylum);
    }
  }
  return res;
}

export function auto_wantToSniff(enemy: Monster, loc: Location): boolean {
  return (
    auto_getMonsters("sniff", loc).includes(enemy) &&
    (auto_combat_appearance_rates$1(loc).get(enemy) ?? 0.0) < 100
  );
}

// A sniff row without a loc: condition matches every zone, so also check the monster shows up
function auto_sniffTargetHere(mon: Monster, loc: Location): boolean {
  return (
    auto_locationMonsters(loc).some(([m, rate]) => m === mon && rate > 0) &&
    auto_wantToSniff(mon, loc)
  );
}

// Keyed off the zones we still have tasks in rather than where we are standing, so that the
// answer does not change with every zone we walk into.
function auto_stillWantSniffed(mon: Monster): boolean {
  return getEngine()
    .getContext()
    .availableTaskZones()
    .some((zone) => auto_sniffTargetHere(mon, zone));
}

// A source tracks one monster at a time, so one still aimed at a monster we want is not ours
// to re-aim.
export function auto_committedSniffs(): string[] {
  return getTrackedMonsters()
    .filter(({ monster }) => auto_stillWantSniffed(monster))
    .map(({ source }) => source);
}

export function auto_holdingWantedSniff(locs: Location[]): boolean {
  return getTrackedMonsters().some(({ monster }) =>
    locs.some((loc) => auto_sniffTargetHere(monster, loc)),
  );
}

// A sniff only earns while we spend turns in its zone, so opening a second one leaves both
// half-farmed with the sources locked to them.
export function auto_wouldSplitSniffFocus(locs: Location[]): boolean {
  if (auto_holdingWantedSniff(locs)) {
    return false;
  }

  const wantsOwnSniff = locs.flatMap((loc) =>
    auto_getMonsters("sniff", loc)
      .filter((mon) => auto_sniffTargetHere(mon, loc) && !isSniffed$1(mon))
      .map((mon) => `${mon} in ${loc}`),
  );
  if (wantsOwnSniff.length === 0) {
    return false;
  }

  const farming: [Monster, string][] = getTrackedMonsters()
    .filter(({ monster }) => auto_stillWantSniffed(monster))
    .map(({ monster, source }) => [monster, source]);

  if (farming.length === 0) {
    return false;
  }

  return (
    // If a single location does not have a sniffed monster
    !locs.every((l) =>
      auto_locationMonsters(l).some(([mon]) =>
        farming.some(([fMon]) => fMon === mon),
      ),
    ) &&
    isSoftBlockInPlace(
      "sniffFocus",
      `${wantsOwnSniff.join(", ")} would want a sniff of its own, but we are still farming ${farming.map(([mon, source]) => `${mon} via ${source}`).join(", ")}`,
    )
  );
}

export function auto_wantToYellowRay(enemy: Monster, loc: Location): boolean {
  return auto_getMonsters("yellowray", loc).includes(enemy);
}

export function auto_wantToReplace(enemy: Monster, loc: Location): boolean {
  return auto_getMonsters("replace", loc).includes(enemy);
}

export function auto_wantToInstaKill(enemy: Monster, loc: Location): boolean {
  return INSTAKILL_RESERVATIONS.some((r) => r.monster === enemy);
}

export function zoneRank(mon: Monster, loc: Location): number {
  if (mon === $monster.none) return 999;

  if (mon.boss) return 0;

  if (auto_wantToYellowRay(mon, loc)) {
    return 1;
  }
  if (auto_wantToCopy(mon)) {
    return 2;
  }
  if (auto_wantToSniff(mon, loc)) {
    return 3;
  }
  if (
    auto_wantToBanish(mon, loc) ||
    auto_wantToFreeRun(mon, loc) ||
    auto_wantToReplace(mon, loc)
  ) {
    return 999;
  }
  return 4;
}

export function total_items(items: Item[]): number {
  let total: number = 0;
  for (const it of items) {
    total += itemAmount(it);
  }
  return total;
}

export function auto_badassBelt(): boolean {
  if (
    (itemAmount($item`batskin belt`) > 0 ||
      equippedAmount($item`batskin belt`) > 0) &&
    (itemAmount($item`skull of the Bonerdagon`) > 0 ||
      equippedAmount($item`skull of the Bonerdagon`) > 0)
  ) {
    if (haveEquipped($item`skull of the Bonerdagon`)) {
      equip($slot`off-hand`, $item.none);
    }
    if (haveEquipped($item`batskin belt`)) {
      if (equippedItem($slot`acc1`) === $item`batskin belt`) {
        equip($slot`acc1`, $item.none);
      } else if (equippedItem($slot`acc2`) === $item`batskin belt`) {
        equip($slot`acc2`, $item.none);
      } else if (equippedItem($slot`acc3`) === $item`batskin belt`) {
        equip($slot`acc3`, $item.none);
      }
    }
    return create(1, $item`badass belt`);
  } else {
    return false;
  }
}

export function meatReserveMessage(): void {
  const reserve: number = meatReserve();
  if (reserve > 0) {
    auto_log_info(
      `tscend thinks that you need ${reserve} meat for remaining quest requirements this ascension.`,
    );
  }
  return;
}

function auto_interruptZoneCheck(): boolean {
  const currentZone: string = myLocation().toString();
  const interruptZones: string = get("tscend_interruptZones");
  let interruptedZones: string = get("tscend_interruptedZones");
  if (interruptZones === "" || interruptedZones.includes(currentZone)) {
    return false;
  }

  for (const zone of interruptZones.split(";")) {
    if (toLocation(zone) === myLocation()) {
      interruptedZones += `${currentZone};`;
      set("tscend_interruptedZones", interruptedZones);
      return true;
    }
  }

  return false;
}

export class AutoStopError {
  constructor(
    public message: string = "tscend_stop requested that the script quietly stop",
  ) {}
}

export function auto_interruptCheck(
  source: "main" | "pre/post script" = "main",
  debug: boolean = true,
): void {
  //we check for interrupt at multiple locations. but we only want to set it once per loop in debug mode.
  if (get("tscend_interrupt", false)) {
    set("tscend_interrupt", false);
    restoreAllSettings();
    meatReserveMessage();
    auto_abort(
      "tscend_interrupt detected and aborting, tscend_interrupt disabled.",
    );
  } else if (source === "main" && get("tscend_stop", false)) {
    //tscend_stop is not reset here, only the main script's main() may consume the setting.
    throw new AutoStopError();
  } else if (auto_interruptZoneCheck()) {
    throw new AutoStopError(
      `tscend_interruptZones detected, aborting at ${myLocation().toString()}`,
    );
  } else if (get("tscend_debugging", false) && debug) {
    set("tscend_interrupt", true);
    auto_log_info("tscend_debugging detected, tscend_interrupt enabled.");
  }
}

export function currentFlavour(): Element {
  if (haveEffect($effect`Spirit of Peppermint`) !== 0) {
    return $element`cold`;
  }
  if (haveEffect($effect`Spirit of Bacon Grease`) !== 0) {
    return $element`sleaze`;
  }
  if (haveEffect($effect`Spirit of Garlic`) !== 0) {
    return $element`stench`;
  }
  if (haveEffect($effect`Spirit of Cayenne`) !== 0) {
    return $element`hot`;
  }
  if (haveEffect($effect`Spirit of Wormwood`) !== 0) {
    return $element`spooky`;
  }

  return $element.none;
}

export function setFlavour(ele: Element): boolean {
  if (!auto_have_skill($skill`Flavour of Magic`)) {
    return false;
  }
  set("_tscend_tunedElement", ele);
  return true;
}

export function executeFlavour(): boolean {
  if (!auto_have_skill($skill`Flavour of Magic`)) {
    return false;
  }

  if (get("_tscend_tunedElement") === "") {
    autoFlavour(myLocation());
  }
  if (get("_tscend_tunedElement") === "") {
    return false;
  }
  const ele: Element = toElement(get("_tscend_tunedElement"));
  if (ele !== currentFlavour()) {
    switch (ele) {
      case $element.none:
        return useSkill(1, $skill`Spirit of Nothing`);
      case $element`hot`:
        return useSkill(1, $skill`Spirit of Cayenne`);
      case $element`cold`:
        return useSkill(1, $skill`Spirit of Peppermint`);
      case $element`stench`:
        return useSkill(1, $skill`Spirit of Garlic`);
      case $element`spooky`:
        return useSkill(1, $skill`Spirit of Wormwood`);
      case $element`sleaze`:
        return useSkill(1, $skill`Spirit of Bacon Grease`);
    }
  }

  return true;
}

function autoFlavour(place: Location): boolean {
  if (!auto_have_skill($skill`Flavour of Magic`)) {
    return false;
  }

  switch (place) {
    case $location`Hobopolis Town Square`:
      // don't mess with scare hobos
      return false;
    case $location`Dreadsylvanian Woods`:
    case $location`Dreadsylvanian Castle`:
    case $location`Dreadsylvanian Village`:
      // dread is complicated
      return setFlavour($element.none);
  }

  if (in_ocrs()) {
    // monsters can randomly be any element in OCRS
    setFlavour($element.none);
    return true;
  }

  switch (place) {
    case $location`The Ancient Hobo Burial Ground`: // Everything here is immune to elemental damage
      setFlavour($element.none);
      return true;
    case $location`The Ice Hotel`:
      if (
        get("walfordBucketItem") === "rain" &&
        equippedItem($slot`off-hand`) === $item`Walford's bucket`
      ) {
        setFlavour($element`hot`); // doing 100 hot damage in a fight will fill bucket faster
        return true;
      }
    // INTENTIONAL LACK OF BREAK
    case $location`VYKEA`:
      // INTENTIONAL LACK OF BREAK
      if (
        get("walfordBucketItem") === "ice" &&
        equippedItem($slot`off-hand`) === $item`Walford's bucket`
      ) {
        setFlavour($element`cold`);
        return true;
      }
      break;
  }

  const superEffective: Map<Element, number> = new Map();
  const perfect: Map<Element, boolean> = new Map();
  const ineffective: Map<Element, number> = new Map();

  for (const ele of $elements`cold, hot, sleaze, spooky, stench, none`) {
    superEffective.set(ele, 0);
    ineffective.set(ele, 0);
    perfect.set(ele, true);
  }

  function weaknesses(ele: Element): Element[] {
    switch (ele) {
      case $element`cold`:
        return [$element`hot`, $element`spooky`];
      case $element`spooky`:
        return [$element`hot`, $element`stench`];
      case $element`hot`:
        return [$element`stench`, $element`sleaze`];
      case $element`stench`:
        return [$element`sleaze`, $element`cold`];
      case $element`sleaze`:
        return [$element`cold`, $element`spooky`];
      default:
        return [$element.none];
    }
  }

  function handle_monster(mon: Monster, chance: number): void {
    if (chance === 0 || mon === $monster.none) {
      return;
    }

    for (const ele of $elements`cold, hot, sleaze, spooky, stench`) {
      if (ele === monsterElement(mon)) {
        ineffective.set(ele, (ineffective.get(ele) ?? 0.0) + chance);
      }

      if (weaknesses(monsterElement(mon)).includes(ele)) {
        superEffective.set(ele, (superEffective.get(ele) ?? 0.0) + chance);
      } else {
        perfect.set(ele, false);
      }
    }
  }

  for (const [mon, chance] of Object.entries(appearanceRates(place)).map(
    ([_k, _v]) => [Monster.get(_k), _v] as [Monster, number],
  )) {
    handle_monster(mon, chance);
  }

  if (equippedAmount(wrap_item($item`Kramco Sausage-o-Matic™`)) > 0) {
    handle_monster($monster`sausage goblin`, 0.5);
  }

  let flavour: Element = $element.none;
  let bestScore: number = -1;
  let bestSpellDamage: number = -99999;

  for (const ele of $elements`cold, hot, sleaze, spooky, stench`) {
    const spellDamage: number = numericModifier(
      `${ele.toString()} Spell Damage`,
    );
    let scoreDiff: number = (superEffective.get(ele) ?? 0.0) - bestScore;
    scoreDiff = scoreDiff < 0 ? -scoreDiff : scoreDiff;
    if (
      (ineffective.get(ele) ?? 0.0) === 0 &&
      ((superEffective.get(ele) ?? 0.0) > bestScore ||
        (scoreDiff < 0.00001 && spellDamage > bestSpellDamage))
    ) {
      flavour = ele;
      bestScore = superEffective.get(ele) ?? 0.0;
      bestSpellDamage = spellDamage;
    }
  }

  return setFlavour(flavour);
}

export function knapsack(
  maxw: number,
  n: number,
  weight: Map<number, number>,
  val: Map<number, number>,
): number[] {
  /*
   * standard implementation of 0-1 Knapsack problem with dynamic programming
   * Time complexity: O(maxw * n)
   * For 16k items on a 2017 laptop, took about 5 seconds and 60Mb of RAM
   *
   * Parameters:
   *   maxw is the desired sum-of-weights (e.g. fullness_left())
   *   n is the number of elements
   *   weight is the (e.g. a map from i=1..n => fullness of i-th food)
   *   val is the value to maximize (e.g. a map from i=1..n => adventures of i-th food)
   * Returns: a set of indices that were taken
   */

  const empty: number[] = [];

  if (n * maxw >= 100000) {
    auto_log_warning(
      `Solving a Knapsack instance with ${n} elements and ${maxw} total weight, this might be slow and memory-intensive.`,
    );
  }
  /* V[i][w] is "with only the first i items, what is the maximum
   * sum-of-vals we can generate with total weight w?
   */
  const V: Map<number, Map<number, number>> = new Map();

  function row(i: number): Map<number, number> {
    let r = V.get(i);
    if (r === undefined) {
      r = new Map();
      V.set(i, r);
    }
    return r;
  }

  for (let i_1: number = 0; i_1 <= n; i_1++) {
    for (let w_1: number = 0; w_1 <= maxw; w_1++) {
      if (i_1 === 0 || w_1 === 0) {
        row(i_1).set(w_1, 0);
      } else if ((weight.get(i_1 - 1) ?? 0) <= w_1) {
        row(i_1).set(
          w_1,
          Math.max(
            (val.get(i_1 - 1) ?? 0.0) +
              (row(i_1 - 1).get(w_1 - (weight.get(i_1 - 1) ?? 0)) ?? 0.0),
            row(i_1 - 1).get(w_1) ?? 0.0,
          ),
        );
      } else {
        row(i_1).set(w_1, row(i_1 - 1).get(w_1) ?? 0.0);
      }
    }
  }
  // Catch unreachable case (e.g. only 2-fullness foods, targeting 15 stomach)
  if ((row(n).get(maxw) ?? 0.0) === 0.0) {
    return empty;
  }

  const ret: number[] = [];
  // backtrack
  let i: number = n;
  let w: number = maxw;
  while (i > 0 || w > 0) {
    if (i < 0) {
      return empty;
    }
    // Did this item change our mind about how many adventures we could generate?
    // If so, we took this item.
    if ((row(i).get(w) ?? 0.0) !== (row(i - 1).get(w) ?? 0.0)) {
      ret.push(i - 1);
      w -= weight.get(i - 1) ?? 0;
      i -= 1;
    } else {
      // do not take element
      i -= 1;
    }
  }
  // This can be somewhat memory-intensive.
  // I'm not sure if this actually does anything, but it makes me feel better.
  cliExecute("gc");
  return ret;
}

const itemdata: Map<string, Map<number, Map<string, string[]>>> = fileAsMap(
  "tscend_items.txt",
  [String, Number, String, "string[]"],
);

export function auto_reserveAmount(it: Item): number {
  if (!itemdata.size) {
    auto_log_error("Could not load tscend_items.txt! This is bad!");
  }
  for (const [, _v0] of itemdata.get("reserve") ?? new Map()) {
    for (const [counteditem, _v1] of _v0) {
      const conds = _v1;
      const m = counteditem.match(/(-?\d+) (.+)/s);
      if (!m) {
        auto_log_warning(
          `"${counteditem}" is not in the format "# itemname"!`,
          "red",
        );
        continue;
      }
      const curr: Item = toItem(m[2]);
      if (curr === $item.none) {
        auto_log_warning(
          `"${m[2]}" does not convert to an item properly!`,
          "red",
        );
        continue;
      }
      if (curr !== it) {
        continue;
      }
      if (!auto_check_conditions(conds)) {
        continue;
      }
      return toInt(m[1]);
    }
  }
  return 0;
}

export function auto_reserveCraftAmount(orig_it: Item): number {
  // Detect infinite loops
  const its: Item[] = [];

  function inner(it: Item): number {
    if (its.includes(it)) {
      auto_log_warning(
        `Found dependency loop involving ${it} when trying to craft ${orig_it}, consider adding to reserve list.`,
        "red",
      );
      auto_log_warning("Dependencies (in no particular order):", "red");
      for (const iit of its) {
        auto_log_warning(`> ${iit}`, "red");
      }
      return 9999999;
    }
    its.push(it);
    let reserve: number = 0;
    for (const [ing, amt] of Object.entries(getIngredients(it)).map(
      ([_k, _v]) => [Item.get(_k), _v] as [Item, number],
    )) {
      let ingReserve: number = auto_reserveAmount(ing);
      if (ingReserve === -1) {
        return 0;
      } else if (ingReserve === 0) {
        ingReserve = inner(ing);
      }
      if (ingReserve * amt > reserve) {
        reserve = ingReserve * amt;
      }
    }
    its.splice(its.indexOf(it), 1);
    return reserve;
  }
  return inner(orig_it);
}
// ML MANAGEMENT FUNCTIONS
// Gives us the number we need when comparing to a desired ML or entering a value into a maximizer string.
export function auto_convertDesiredML(DML: number): number {
  let DesiredML: number = toInt(get("tscend_mlSafetyLimit"));

  if (get("tscend_mlSafetyLimit") === "") {
    DesiredML = DML;
  }

  return DesiredML;
}
// Uses MCD in the constraints of a Cap
export function auto_setMCDToCap(): boolean {
  let targetMcd: number;

  if (get("tscend_mlSafetyLimit") === "") {
    // No ML limit was given, so use the max MCD value
    targetMcd = 11;
  } else {
    // monster_level_adjustment includes the current MCD value, so it must be removed before calculating the new MCD
    const currentMlWithoutMcd: number = monsterLevelAdjustment() - currentMcd();
    const mlSafetyLimit: number = toInt(get("tscend_mlSafetyLimit"));

    if (currentMlWithoutMcd < mlSafetyLimit) {
      // ML is below the cap. Add as much ML with the MCD as possible without exceeding the cap.
      targetMcd = mlSafetyLimit - currentMlWithoutMcd;
    } else {
      // ML is already at the cap or exceeded it. Don't add any more ML with the MCD.
      targetMcd = 0;
    }
  }

  return auto_change_mcd(targetMcd);
}
// We use this function to determine the suitability of using Ur-Kel's
function UrKelCheck(
  UrKelToML: number,
  UrKelUpperLimit: number,
  UrKelLowerLimit: number,
): boolean {
  if (!auto_have_skill($skill`Ur-Kel's Aria of Annoyance`)) {
    return false;
  }

  if (
    haveEffect($effect`Ur-Kel's Aria of Annoyance`) === 0 &&
    monsterLevelAdjustment() + 2 * myLevel() <= auto_convertDesiredML(UrKelToML)
  ) {
    if (
      get("tscend_mlSafetyLimit") === "" ||
      (2 * myLevel() <= UrKelUpperLimit && 2 * myLevel() >= UrKelLowerLimit)
    ) {
      shrugAT($effect`Ur-Kel's Aria of Annoyance`);
      buffMaintain$2($effect`Ur-Kel's Aria of Annoyance`, 0, 1, 10);
    }
  }

  return true;
}
// We use this function to determine the suitability of using angry agates
function angryAgateCheck(
  angryAgateToML: number,
  angryAgateUpperLimit: number,
  angryAgateLowerLimit: number,
): boolean {
  if (
    itemAmount($item`angry agate`) === 0 ||
    !auto_is_valid($item`angry agate`)
  ) {
    return false;
  }

  if (
    haveEffect($effect`Misplaced Rage`) === 0 &&
    monsterLevelAdjustment() + 3 * myLevel() <=
      auto_convertDesiredML(angryAgateToML)
  ) {
    if (
      get("tscend_mlSafetyLimit") === "" ||
      (3 * myLevel() <= angryAgateUpperLimit &&
        3 * myLevel() >= angryAgateLowerLimit)
    ) {
      uneffect($effect`Misplaced Rage`);
      buffMaintain$2($effect`Misplaced Rage`);
    }
  }

  return true;
}
// Handle intelligently increasing ML for both pre-adv and in Quests
//	doAltML is a variable that will be referenced when increasing ML via alternative methods such as Asdon Martin, they should be entered in their respective order
//		Ur-kel's may need new entries in this case due to its variance
export function auto_MaxMLToCap(
  ToML: number,
  doAltML: boolean,
  location: Location = myLocation(),
): boolean {
  const smutOrcsWaitingOnML: boolean = L9_smutOrcsWaitingOnML();
  function tryEffects(effects: Effect[]): void {
    if (smutOrcsWaitingOnML) {
      return;
    }
    for (const eff of effects) {
      if (
        monsterLevelAdjustment() + numericModifier(eff, "Monster Level") <=
        auto_convertDesiredML(ToML)
      ) {
        buffMaintain$2(eff);
      }
    }
  }
  // 5 * level ML up to + 75
  if (BCZ.wantToBCZ($skill`BCZ: Blood Bath`, location)) {
    tryEffects($effects`Bloodbathed`);
  }
  // ToML >= U >= 30
  UrKelCheck(ToML, auto_convertDesiredML(ToML), 30);
  angryAgateCheck(ToML, auto_convertDesiredML(ToML), 30);
  // 30
  // Start with the biggest and drill down for max ML
  tryEffects([
    $effect`Ceaseless Snarling`,
    $effect`Punchable Face`,
    $effect`Zomg WTF`,
  ]);
  // 29 >= U >= 25
  UrKelCheck(ToML, 29, 25);
  angryAgateCheck(ToML, 29, 25);
  // 25
  if (doAltML && monsterLevelAdjustment() + 25 <= auto_convertDesiredML(ToML)) {
    AutoAsdonMartin.asdonBuff($effect`Driving Recklessly`);
  }
  if (doAltML) {
    tryEffects($effects`Litterbug, Sweetbreads Flambé`);
  }
  if (in_amw()) {
    tryEffects($effects`Hamming It Up`);
  }
  // 24 >= U >= 10
  UrKelCheck(ToML, 24, 10);
  angryAgateCheck(ToML, 24, 10);
  // 20
  if (isActuallyEd() && !get("tscend_needLegs", false)) {
    tryEffects($effects`Blessing of Serqet`);
  }
  // 10
  tryEffects([
    $effect`Pride of the Puffin`,
    $effect`Drescher's Annoying Noise`,
  ]);
  if (doAltML) {
    tryEffects($effects`Tortious`);
  }

  if (in_amw()) {
    tryEffects($effects`Acting Jerky`);
  }
  // <10
  //If we can't get 10 turns of Ur-Kel's, and we aren't being forced to pile on the ML, it probably isn't worth it.
  if (doAltML || auto_predictAccordionTurns() >= 10) {
    UrKelCheck(ToML, 9, 2);
  }
  angryAgateCheck(ToML, 9, 3);
  // 20% of the total monster level, only while the maiden is out
  if (
    myFamiliar() === $familiar`Meat Shield Maiden` &&
    monsterLevelAdjustment() * 1.2 <= auto_convertDesiredML(ToML)
  ) {
    tryEffects($effects`Singing of your Prowess`);
  }
  // Customizable - For variable effects that we can use to fill in the corners
  // Fill in the remainder with MCD
  if (
    !$locations`The Boss Bat's Lair, Haert of the Cyrpt, Throne Room`.includes(
      myLocation(),
    )
  ) {
    auto_setMCDToCap();
  }

  return true;
}
// ADVENTURE FORCING FUNCTIONS
function _auto_forceNextNoncombat(
  loc: Location,
  speculative: boolean = false,
): boolean {
  if (!speculative) {
    auto_log_debug(
      "Forcing a non-combat somewhere. Strap yourselves in, kids.",
    );
  }
  // return true if already have a forcer acitve
  if (auto_haveQueuedForcedNonCombat()) {
    return true;
  }
  // Use stench jelly or other item to set the combat rate to zero until the next noncombat.
  if (PillKeeper.pillKeeperFreeUseAvailable()) {
    if (speculative) {
      return true;
    }
    PillKeeper.pillKeeper$1("noncombat");
    if (!auto_haveQueuedForcedNonCombat()) {
      auto_abort(
        "Attempted to force a noncombat with [free pillkeeper] but was unable to.",
      );
    }
    set("tscend_forceNonCombatSource", "pillkeeper");
    return true;
  } else if (
    !get("_claraBellUsed") &&
    itemAmount($item`Clara's bell`) > 0 &&
    auto_is_valid($item`Clara's bell`)
  ) {
    if (speculative) {
      return true;
    }
    use(1, $item`Clara's bell`);
    if (!auto_haveQueuedForcedNonCombat()) {
      auto_abort(
        "Attempted to force a noncombat with [Clara's Bell] but was unable to.",
      );
    }
    set("tscend_forceNonCombatSource", "clara's bell");
    return true;
  } else if (Cincho.haveCincho() && Cincho.getCinch(60)) {
    if (speculative) {
      return true;
    }
    useSkill(1, $skill`Cincho: Fiesta Exit`);
    if (!auto_haveQueuedForcedNonCombat()) {
      auto_abort(
        "Attempted to force a noncombat with [Cincho] but was unable to.",
      );
    }
    set("tscend_forceNonCombatSource", "cincho");
    return true;
  } else if (AprilingBand.AprilTubaForcesLeft() > 0) {
    if (speculative) {
      return true;
    }
    AprilingBand.playAprilTuba();
    if (!auto_haveQueuedForcedNonCombat()) {
      auto_abort(
        "Attempted to force a noncombat with [Apriling tuba] but was unable to.",
      );
    }
    set("tscend_forceNonCombatSource", "Apriling tuba");
    return true;
  } else if (
    McHugeLarge.haveMcHugeLargeSkis() &&
    get("_mcHugeLargeAvalancheUses") < 3 &&
    (!in_wereprof() || !is_professor())
  ) {
    // if we're a professor, we can't use the skis
    if (speculative) {
      return true;
    }
    // avalanche require a combat to active
    // this property will cause the left ski to be eqipped and avalanche deployed next combat
    set("tscend_forceNonCombatSource", "McHugeLarge left ski");
    // track desired NC location so we know where to go when avalanche is ready
    setPendingForcedNoncombatLocation(loc);
    return true;
  } else if (
    Parka.hasParka() &&
    get("_spikolodonSpikeUses") < 5 &&
    hasTorso() &&
    (!in_wereprof() || !is_professor())
  ) {
    // if we're a professor, we can't use the spikes
    if (speculative) {
      return true;
    }
    // parka spikes require a combat to active
    // this property will cause the parka to be eqipped and spikes deployed next combat
    set("tscend_forceNonCombatSource", "jurassic parka");
    // track desired NC location so we know where to go when parka spikes are preped
    setPendingForcedNoncombatLocation(loc);
    return true;
  } else if (AlliedRadioBackpack.canARBSupplyDrop()) {
    if (speculative) {
      return true;
    }
    AlliedRadioBackpack.ARBSupplyDrop("sniper support");
    if (!auto_haveQueuedForcedNonCombat()) {
      auto_abort(
        "Attempted to force a noncombat with [Allied Radio Backpack] but was unable to.",
      );
    }
    set("tscend_forceNonCombatSource", "Allied Radio Backpack");
    return true;
  } else if (
    itemAmount($item`stench jelly`) > 0 &&
    auto_is_valid($item`stench jelly`) &&
    !isActuallyEd() &&
    spleen_left() >= $item`stench jelly`.spleen
  ) {
    if (speculative) {
      return true;
    }
    autoChew(1, $item`stench jelly`);
    if (!auto_haveQueuedForcedNonCombat()) {
      auto_abort(
        "Attempted to force a noncombat with [Stench Jelly] but was unable to.",
      );
    }
    set("tscend_forceNonCombatSource", "stench jelly");
    return true;
  } else if (
    PillKeeper.pillKeeperAvailable() &&
    !isActuallyEd() &&
    spleen_left() >= 3
  ) {
    // don't use Spleen as Ed, it's his main source of adventures.
    if (speculative) {
      return true;
    }
    PillKeeper.pillKeeper$1("noncombat");
    if (!auto_haveQueuedForcedNonCombat()) {
      auto_abort(
        "Attempted to force a noncombat with [not free pillkeeper] but was unable to.",
      );
    }
    set("tscend_forceNonCombatSource", "pillkeeper");
    return true;
  }

  return false;
}

// These forcers need a combat to arm, so hold off the zones we'd rather spend the
// noncombat in until it's ready, rather than burning their turns without it.
function setPendingForcedNoncombatLocation(loc: Location): void {
  set("tscend_forceNonCombatLocation", loc);
  armSoftblock("forceNCFutureHere");
  armSoftblock("forceNCFutureElsewhere");
}

export function auto_canForceNextNoncombat(): boolean {
  return _auto_forceNextNoncombat($location.none, true);
}

function auto_forceNextNoncombat(loc: Location): boolean {
  if (auto_haveQueuedForcedNonCombat()) {
    auto_log_warning(
      "Trying to force a noncombat adventure, but I think we've already forced one...",
      "red",
    );
    return true;
  }
  if (turnsUntilForcedNoncombat(loc) === 0) {
    auto_log_info(
      `Was considering forcing a noncombat adventure, but we're encountering it next turn.`,
    );
    return true;
  }
  const turnsSaved = turnsSavedByForcingNoncombatHere(loc);
  if (_auto_forceNextNoncombat(loc)) {
    set("tscend_forceNonCombatTurnsSaved", turnsSaved);
    const forceNCMethod: string = get("tscend_forceNonCombatSource");
    if (auto_haveQueuedForcedNonCombat()) {
      auto_log_info(
        `Next noncombat adventure has been forced with ${forceNCMethod}`,
        "blue",
      );
    } else {
      // still needs a combat to arm before the noncombat is actually forced
      auto_log_info(
        `Next noncombat adventure will be forced with ${forceNCMethod}`,
        "blue",
      );
    }
    return true;
  }
  auto_log_debug(
    `Wanted to force a noncombat at ${loc.toString()} but none of the ${remainingNCForcesAvailable()} forcers we counted were usable.`,
    "blue",
  );
  return false;
}

// zones stop being delayable once we've no later day to push them to
function noLaterDayToDelayTo(): boolean {
  return myDaycount() >= get("tscend_runDayCount", 0) || isAboutToPowerlevel();
}

/**
 * Forces a noncombat here, unless the forcers we have left would save more turns elsewhere.
 */
export function auto_forceNextNoncombatIfWorthIt(loc: Location): boolean {
  if (auto_shouldDelayForForcedNonCombat(loc)) {
    return false;
  }

  if (
    // nothing gets spent if the noncombat is already next, or a forcer is on its way here
    turnsUntilForcedNoncombat(loc) === 0 ||
    auto_haveQueuedForcedNonCombat() ||
    get("tscend_forceNonCombatLocation") === loc ||
    isTopLocationToForceNoncombat(loc) ||
    // we're adventuring here either way, so a decent saving beats hoarding the forcer
    (noLaterDayToDelayTo() && turnsSavedByForcingNoncombatHere(loc) >= 2) ||
    auto_roughExpectedTurnsLeftToday() <
      10 + turnsUsedByRemainingNCForcesToday()
  ) {
    if (!auto_forceNextNoncombat(loc)) return false;
    // a forcer that still needs a combat elsewhere to arm (eg McHugeLarge left
    // ski, jurassic parka) isn't ready yet, so don't spend this location's
    // adventure before it's actually active
    return !auto_shouldDelayForForcedNonCombat(loc);
  }

  auto_log_debug(
    `Not forcing a noncombat at ${loc.toString()}, it would save ${turnsSavedByForcingNoncombatHere(loc)} turns and our ${remainingNCForcesAvailable()} forcers have better uses elsewhere.`,
    "blue",
  );
  return false;
}

export function auto_haveQueuedForcedNonCombat(): boolean {
  return get("noncombatForcerActive");
}

// If we should delay this location as there's some NC forcing shenanigans going on
// We don't want to go for a zone unless they're free to force a NC if they want, or we run out of options
export function auto_shouldDelayForForcedNonCombat(loc: Location): boolean {
  const forced = get("tscend_forceNonCombatLocation");

  // Wanderers outrank a forced noncombat, so this turn would go to the wanderer
  if (
    auto_haveQueuedForcedNonCombat() &&
    (forced === $location.none || forced === loc)
  ) {
    return nextWanderer(0, true) !== undefined;
  }
  if (get("tscend_forceNonCombatSource") === "") {
    return false;
  }

  // We're not forcing a NC, no need to delay
  if (forced === $location.none) {
    return false;
  }

  // Now, at this point we know we want to delay. But we're going to setup some soft locks so that we don't waste advs we don't need to
  return forced === loc
    ? isSoftBlockInPlace("forceNCFutureHere")
    : isSoftBlockInPlace("forceNCFutureElsewhere");
}
// now time for combat forcing!
function _auto_forceNextCombat(
  loc: Location,
  speculative: boolean = false,
): boolean {
  // return true if already have a forcer acitve
  if (auto_haveQueuedForcedCombat()) {
    return true;
  }

  if (PastaWand.legendaryNoodlesAvailable()) {
    if (speculative) {
      return true;
    }
    PastaWand.forceCombatLegendaryNoodles();
    if (!auto_haveQueuedForcedCombat()) {
      set("tscend_forceCombatWithLegendaryNoodles", false);
      auto_abort(
        "Attempted to force a combat with legendary pasta noodles but was unable to.",
      );
    }
    set("tscend_forceCombatSource", "legendary noodle dish");
    return true;
  }
  return false;
}

export function auto_canForceNextCombat(): boolean {
  return _auto_forceNextCombat($location.none, true);
}

export function auto_forceNextCombat$1(loc: Location): boolean {
  if (auto_haveQueuedForcedCombat()) {
    auto_log_warning(
      "Trying to force a combat adventure, but I think we've already forced one...",
      "red",
    );
    return true;
  }
  if (_auto_forceNextCombat(loc)) {
    const forceCMethod: string = get("tscend_forceCombatSource");
    auto_log_info(
      `Next combat adventure has been forced with ${forceCMethod}`,
      "blue",
    );
    return true;
  }
  return false;
}

export function auto_haveQueuedForcedCombat(): boolean {
  return auto_numQueuedForcedCombat() > 0;
}

function auto_numQueuedForcedCombat(): number {
  return get("legendaryNoodlesAmygdala");
}

export function auto_haveCombatForceSource(): boolean {
  return PastaWand.havePastaWand() && PastaWand.willEatLegendaryNoodles();
}
// Function to Predict how many turns we will get from an AT buff
export function auto_predictAccordionTurns(): number {
  // List of all Accordions for AT usage
  const All_Accordions: Item[] = [
    $item`accord ion`,
    $item`accordion file`,
    $item`Accordion of Jordion`,
    $item`aerogel accordion`,
    $item`antique accordion`,
    $item`accordionoid rocca`,
    $item`alarm accordion`,
    $item`autocalliope`,
    $item`Bal-musette accordion`,
    $item`baritone accordion`,
    $item`beer-battered accordion`,
    $item`bone bandoneon`,
    $item`Cajun accordion`,
    $item`calavera concertina`,
    $item`ghost accordion`,
    $item`guancertina`,
    $item`mama's squeezebox`,
    $item`non-Euclidean non-accordion`,
    $item`peace accordion`,
    $item`pentatonic accordion`,
    $item`pygmy concertinette`,
    $item`quirky accordion`,
    $item`Rock and Roll Legend`,
    $item`Shakespeare's Sister's Accordion`,
    $item`Skipper's accordion`,
    $item`Squeezebox of the Ages`,
    $item`stolen accordion`,
    $item`The Trickster's Trikitixa`,
    $item`toy accordion`,
    $item`warbear exhaust manifold`,
    $item`zombie accordion`,
    $item`legendary acorndion`,
  ];
  // List of Accordions that Non-AT classes can use
  const NonAT_Accordions: Item[] = [
    $item`aerogel accordion`,
    $item`antique accordion`,
    $item`toy accordion`,
    $item`legendary acorndion`,
  ];
  // Choose list to use based on Class
  const accordions: Item[] =
    myClass() === $class`Accordion Thief` ? All_Accordions : NonAT_Accordions;

  let CurrentBestTurns: number = 0;

  for (const squeezebox of accordions) {
    // Verify that we have the accordion and that it is allowed to be use in path
    if (possessEquipment(squeezebox) && auto_is_valid(squeezebox)) {
      const expTurns: number = Math.trunc(
        numericModifier(squeezebox, "Song Duration"),
      );

      if (expTurns > CurrentBestTurns) {
        CurrentBestTurns = expTurns;
      }
    }
  }

  return CurrentBestTurns;
}

function hasTTBlessing(): boolean {
  //do you currently have a turtle blessing active? or if not turtle tamer then the buff?

  for (const eff of $effects`Blessing of the War Snapper, Grand Blessing of the War Snapper, Glorious Blessing of the War Snapper, Blessing of She-Who-Was, Grand Blessing of She-Who-Was, Glorious Blessing of She-Who-Was, Blessing of the Storm Tortoise, Grand Blessing of the Storm Tortoise, Glorious Blessing of the Storm Tortoise, Disdain of the War Snapper, Disdain of She-Who-Was, Disdain of the Storm Tortoise`) {
    if (haveEffect(eff) > 0) {
      return true;
    }
  }

  return false;
}

export function effectAblativeArmor(passive_dmg_allowed: boolean): void {
  //when facing a boss that has a buff stripping mechanic that is limited on how many can be stripped per round.
  //then load up on as many reasonable buffs as you can taking cost into account.
  //avoid potentially undesireable effects such as +ML.
  //I am pretty sure non combat skills that give an effect count.
  //but I am labeling them seperate from buffs in case we ever need to split this function.
  //if you have something that reduces the cost of casting buffs, wear it now.
  new Maximizer()
    .weight($modifier`Mana Cost`, -1000)
    .require("Tie", false)
    .maximize();
  //Passive damage
  if (passive_dmg_allowed) {
    buffMaintain$2($effect`Spiky Shell`); //8 MP
    buffMaintain$2($effect`Jalapeño Saucesphere`); //5 MP
    buffMaintain$2($effect`Scariersauce`); //10 MP
    buffMaintain$2($effect`Scarysauce`); //10 MP
    if (in_aosol()) {
      buffMaintain$2($effect`Queso Fustulento`); //10 MP
      buffMaintain$2($effect`Tricky Timpani`); //30 MP
    }
  }
  //1MP Non-Combat skills from each class
  buffMaintain$2($effect`Seal Clubbing Frenzy`);
  buffMaintain$2($effect`Patience of the Tortoise`);
  buffMaintain$2($effect`Pasta Oneness`);
  buffMaintain$2($effect`Saucemastery`);
  buffMaintain$2($effect`Disco State of Mind`);
  buffMaintain$2($effect`Mariachi Mood`);
  //Seal clubber Non-Combat skills
  buffMaintain$2($effect`Blubbered Up`); //7 MP
  buffMaintain$2($effect`Rage of the Reindeer`); //10 MP
  buffMaintain$2($effect`A Few Extra Pounds`); //10 MP
  //Turtle Tamer Non-Combat skills
  if (!hasTTBlessing()) {
    buffMaintain$2($effect`Blessing of the War Snapper`); //15 MP. other blessings too expensive.
  }
  //Pastamancer Non-Combat skills
  buffMaintain$2($effect`Springy Fusilli`); //10 MP
  buffMaintain$2($effect`Shield of the Pastalord`); //20 MP
  buffMaintain$2($effect`Leash of Linguini`); //12 MP
  //Sauceror Non-Combat skills
  buffMaintain$2($effect`Sauce Monocle`); //20 MP
  //Disco Bandit Non-Combat skills
  buffMaintain$2($effect`Disco Fever`); //10 MP
  //Turtle Tamer Buffs
  buffMaintain$2($effect`Ghostly Shell`); //6 MP
  buffMaintain$2($effect`Tenacity of the Snapper`); //8 MP
  buffMaintain$2($effect`Empathy`); //15 MP
  buffMaintain$2($effect`Thoughtful Empathy`); //15 MP
  buffMaintain$2($effect`Reptilian Fortitude`); //8 MP
  buffMaintain$2($effect`Astral Shell`); //10 MP
  buffMaintain$2($effect`Jingle Jangle Jingle`); //5 MP
  buffMaintain$2($effect`Curiosity of Br'er Tarrypin`); //5 MP
  //Sauceror Buffs
  buffMaintain$2($effect`Elemental Saucesphere`); //10 MP
  buffMaintain$2($effect`Antibiotic Saucesphere`); //15 MP
  //Accordion Thief Buffs. We are not shrugging so it will only apply new ones if we have space for them
  buffMaintain$2($effect`The Moxious Madrigal`); //2 MP
  buffMaintain$2($effect`The Magical Mojomuscular Melody`); //3 MP
  buffMaintain$2($effect`Cletus's Canticle of Celerity`); //4 MP
  buffMaintain$2($effect`Power Ballad of the Arrowsmith`); //5 MP
  buffMaintain$2($effect`Polka of Plenty`); //7 MP
  //Mutually exclusive effects
  if (
    haveEffect($effect`Musk of the Moose`) === 0 &&
    haveEffect($effect`Hippy Stench`) === 0
  ) {
    buffMaintain$2($effect`Smooth Movements`); //10 MP
  }
  if (
    haveEffect($effect`Smooth Movements`) === 0 &&
    haveEffect($effect`Fresh Scent`) === 0
  ) {
    buffMaintain$2($effect`Musk of the Moose`); //10 MP
  }
  //TODO facial expressions, need to check you are not wearing one first and which ones you have
  //Maybe just not do facial expressions? too much complexity for a singular effect.
}

export function currentPoolSkill(): number {
  // format of the cli 'poolskill' command return value is:
  // Pool Skill is estimated at : 12.
  // 0 from equipment, 0 from having 15 inebriety, 2 hustling training and 10 learning from 25 sharks.
  const firstLine: string = cliExecuteOutput("poolskill").split(/\r?\n/)[0];
  return toInt(
    firstLine.substring(firstLine.lastIndexOf(":") + 2, firstLine.length - 1),
  );
}

export function poolSkillPracticeGains(): number {
  //predict gains from choosing to practice your pool skill (choice 2) in noncombat adv 875 "Welcome To Our ool Table"
  let count_1: number = 1;
  if (haveEffect($effect`Chalky Hand`) > 0) {
    count_1 += 1;
  }
  if (equippedAmount($item`[2268]Staff of Fats`) > 0) {
    //note that $item[[7964]Staff of Fats] does not help here.
    count_1 += 2;
  }
  return count_1;
}

export function hasUsefulShirt(): boolean {
  let amtUsefulShirts: number = 0;
  for (const it of $items`January's Garbage Tote, astral shirt, shoe ad T-shirt, fresh coat of paint, tunac, Jurassic Parka, hairshirt, futuristic shirt`) {
    const w_it: Item = wrap_item(it);
    if (itemAmount(w_it) !== 0 && isUnrestricted(w_it)) {
      amtUsefulShirts += 1;
    }
  }
  if (amtUsefulShirts > 0) {
    return true;
  } else {
    return false;
  }
}

export function meatReserve(): number {
  //the amount of meat we want to reserve for quest usage when performing a restore
  //note that Adventurer Meats World has its own reserve for buying skills, but uses this function if it is smaller at Lvl 11+
  let reserve_extra: number = 0; //extra reserved for various reasons
  if (in_kolhs()) {
    reserve_extra += 100;
  }
  if (
    in_wildfire() &&
    !get("wildfirePumpGreased") &&
    itemAmount($item`pump grease`) === 0
  ) {
    reserve_extra += npcPrice($item`pump grease`);
  }
  if (!hasTorso() && hasUsefulShirt() && !gnomadsAvailable() && inGnomeSign()) {
    reserve_extra += Math.trunc(5000 * npcStoreDiscountMulti()); //Going to need 5k anyway if we need torso so might as well start saving early. Worst case scenario we make a meatcar
  }
  if (!hasTorso() && gnomadsAvailable() && hasUsefulShirt()) {
    reserve_extra += 5000; //we want Torso ASAP if we have a useful shirt
  }

  if (myLevel() < 10) {
    //meat income is pretty low and the quests that need the reserve far away. Use restores freely
    if (
      !isDesertAvailable() &&
      inKnollSign() &&
      myLevel() > 5 &&
      myTurncount() > 50
    ) {
      //reason for both level and turncount being checked is that many iotms could level us on turn 1.
      return 500 + reserve_extra; //reserve some meat for the bitchin' meatcar.
    }
    return reserve_extra;
  }

  let reserve_gnasir: number = 0; //used to track how much we need to reserve for black paint for gnasir
  let reserve_diary: number = 0; //used to track how much we need to reserve to acquire [your father's MacGuffin diary] at L11 quest
  let reserve_zeppelin: number = 0; //used to track how much we need to reserve for a zeppelin ticket
  let reserve_palindome: number = 0; //used to track how much we need to reserve for palindome photographs
  let reserve_island: number = 0; //used to track how much we need to reserve to unlock the mysterious island
  //how much do we reserve for gnasir?
  if (
    internalQuestStatus("questL11Desert") < 1 &&
    (get("gnasirProgress") & 2) !== 2
  ) {
    //gnasir has not been given black paint yet
    reserve_gnasir += 1000;
  }
  //how much do we reserve for [your father's MacGuffin diary]?
  if (
    itemAmount($item`your father's MacGuffin diary`) === 0 &&
    !in_koe() &&
    !in_wotsf()
  ) {
    //costs 5 meat total in way of the surprising fist. no need to track that
    //you do not yet have diary
    //diary is given by council for free in kingdom of exploathing
    reserve_diary += 500; //1 vacation. no need to count script. we don't pull it or get it prematurely.
    //cannot just use npc_price() for [forged identification documents] because they are not always available. it would return 0.
    if (itemAmount($item`forged identification documents`) === 0) {
      reserve_diary += Math.trunc(5000 * npcStoreDiscountMulti());
    }
  }
  //how much do we reserve for a zeppelin ticket?
  if (
    myLevel() >= 11 &&
    internalQuestStatus("questL11Ron") < 5 &&
    itemAmount($item`Red Zeppelin ticket`) < 1
  ) {
    //the copperhead part tries for a priceless diamond, but if it's over without getting one
    if (
      (get("questL11Shen") === "finished" ||
        $location`The Copperhead Club`.turnsSpent >= 15) &&
      itemAmount($item`priceless diamond`) < 1
    ) {
      reserve_zeppelin += Math.trunc(5000 * npcStoreDiscountMulti());
    }
  }
  //how much do we reserve for palindome photographs?
  if (myLevel() >= 11 && internalQuestStatus("questL11Palindome") < 1) {
    if (itemAmount($item`photograph of a red nugget`) < 1) {
      reserve_palindome += 500;
    }
    if (itemAmount($item`photograph of God`) < 1) {
      reserve_palindome += 500;
    }
  }
  //how much do we reserve for unlocking mysterious island?
  if (get("lastIslandUnlock") < myAscensions()) {
    //need to unlock island
    let price_vacation: number = 500;
    if (in_wotsf()) {
      price_vacation = 5; //yes really. just 5 meat each
    }
    //TODO: scrips. they may have been pulled manually, and one optional property does pull them
    reserve_island += price_vacation * 3; //3 vacations

    if (itemAmount($item`dingy planks`) === 0) {
      reserve_island += Math.trunc(400 * npcStoreDiscountMulti());
    }
  }

  return (
    reserve_gnasir +
    reserve_diary +
    reserve_zeppelin +
    reserve_palindome +
    reserve_island +
    reserve_extra
  );
}

export function isMeatPoor(
  requiresSurplusOf: number = get("tscend_meat_surplus", 5000),
) {
  if (amw_wantMeat()) {
    return true;
  }

  return myMeat() - meatReserve() < requiresSurplusOf;
}

export function auto_wishForEffectIfNeeded(wish: Effect): boolean {
  if (haveEffect(wish) > 0) {
    return true;
  }
  return auto_wishForEffect(wish);
}

export function auto_wishForEffect(wish: Effect): boolean {
  // First try to use the monkey paw
  if (MonkeyPaw.haveMonkeyPaw()) {
    if (MonkeyPaw.makeMonkeyPawWish(wish)) {
      return true;
    }
  }
  // If we're allowed to use the genie bottle, do that.
  if (GenieBottle.haveGenieBottleOrPocketWishes()) {
    if (GenieBottle.makeGenieWish$1(wish)) {
      return true;
    }
  }
  return false;
}

export function auto_totalEffectWishesAvailable(): number {
  return MonkeyPaw.monkeyPawWishesLeft() + GenieBottle.wishesAvailable();
}

export function wrap_item(it: Item): Item {
  // convert an item into another item, used for replicas in LoL
  if (in_lol()) {
    return auto_ItemToReplica(it);
  }
  return it;
}

export function auto_burnMP(mpToBurn: number): boolean {
  // Decimals are pointless, if we want to burn 5.1mp, then we should lean on the safe side and burn 5.
  mpToBurn = Math.trunc(mpToBurn);
  // burn command only extends existing buffs
  // set default skill to cast so MP is burned if we don't have any active buffs
  // only consider the default stating buffs for the 6 standard classes
  let defaultSkill: Skill = $skill.none;
  for (const sk of $skills`Sauce Contemplation, Seal Clubbing Frenzy, Patience of the Tortoise, Manicotti Meditation, Disco Aerobics, Moxie of the Mariachi`) {
    if (haveSkill(sk)) {
      defaultSkill = sk;
      break;
    }
  }

  if (defaultSkill !== $skill.none) {
    // only set a default skill if we have one
    set("lastChanceBurn", `cast # ${defaultSkill}`);
  }

  const equipped: Map<Slot, Item> = auto_saveEquipped();

  new Maximizer()
    .weight($modifier`Mana Cost`, -1000)
    .require("Tie", false)
    .maximize();
  AprilShower.equipAprilShieldBuff(); //useful additional buffs when equipped
  // record starting MP
  const startingMP: number = myMp();
  extendActiveBuffs(mpToBurn);
  const mpLeftToBurn: number = mpToBurn - (startingMP - myMp());
  if (mpLeftToBurn > 0) {
    cliExecute(`burn ${mpLeftToBurn}`);
  }
  auto_loadEquipped(equipped);
  return startingMP !== myMp();
}

function extendActiveBuffs(mpToBurn: number): void {
  const buffs = Object.entries(myEffects())
    .map(([name, turns]) => ({
      skill: toSkill(Effect.get(name)),
      turns,
      casts: 0,
    }))
    .filter(
      ({ skill }) =>
        haveSkill(skill) &&
        mpCost(skill) > 0 &&
        turnsPerCast(skill) > 0 &&
        get(`skillBurn${toInt(skill)}`, 0) > -100 &&
        skill.dailylimit < 0,
    );

  let budget: number = Math.min(mpToBurn, myMp());
  const affordable = () => buffs.filter((buff) => mpCost(buff.skill) <= budget);
  while (affordable().length > 0) {
    const shortest = affordable().sort((a, b) => a.turns - b.turns)[0];
    shortest.turns += turnsPerCast(shortest.skill);
    shortest.casts++;
    budget -= mpCost(shortest.skill);
  }

  for (const buff of buffs) {
    if (buff.casts > 0) {
      useSkill(buff.casts, buff.skill);
    }
  }
}

export function can_read_skillbook(it: Item): boolean {
  // can't read in Nuclear Autumn, Picky, Pokefam, Class Act or Journeyman
  if (
    in_nuclear() ||
    in_picky() ||
    in_pokefam() ||
    in_class_act() ||
    in_class_act_two() ||
    in_journeyman()
  ) {
    return false;
  }
  // robots can read the emotion chip and nothing else
  if (in_robot()) {
    return it === $item`spinal-fluid-covered emotion chip`;
  }
  // all the normal classes and AoSOL classes are literate
  if (
    $classes`Seal Clubber, Turtle Tamer, Sauceror, Pastamancer, Disco Bandit, Accordion Thief, Pig Skinner, Cheese Wizard, Jazz Agent`.includes(
      myClass(),
    )
  ) {
    return true;
  }
  return false;
}

export function have_workshed(): boolean {
  if (in_small()) {
    return true;
  }
  return haveCampground();
}

export function baseNCForcesToday(): number {
  let forces: number = 0;
  if (PillKeeper.havePillKeeper()) {
    forces = forces + 6;
  }
  if (
    AprilingBand.haveAprilingBandHelmet() &&
    availableAmount($item`Apriling band tuba`) > 0
  ) {
    forces = forces + 3;
  }
  if (McHugeLarge.haveMcHugeLargeSkis()) {
    forces = forces + 3;
  }
  if (Parka.hasParka()) {
    forces = forces + 5;
  }
  if (Cincho.haveCincho()) {
    // Not important to calculate this properly here.
    forces = forces + 3;
  }
  if (AlliedRadioBackpack.haveARB()) {
    forces = forces + 3;
  }
  return forces;
}

export function remainingNCForcesToday(): number {
  let forces: number = 0;
  forces = forces + PillKeeper.pillKeeperUses();
  forces = forces + AprilingBand.AprilTubaForcesLeft();
  forces = forces + McHugeLarge.McLargeHugeForcesLeft();
  forces = forces + Parka.ParkaSpikeForcesLeft();
  forces = forces + Cincho.cinchForcesLeft();
  forces = forces + AlliedRadioBackpack.ARBSupplyDropsLeft();

  return forces;
}

/**
 * As remainingNCForcesToday() but including the one shot forcers we're carrying. Jellies and the pill keeper share our spleen, so holding both is counted a little generously.
 */
export function remainingNCForcesAvailable(): number {
  let forces: number = remainingNCForcesToday();

  if (
    !get("_claraBellUsed") &&
    itemAmount($item`Clara's bell`) > 0 &&
    auto_is_valid($item`Clara's bell`)
  ) {
    forces = forces + 1;
  }

  if (auto_is_valid($item`stench jelly`) && !isActuallyEd()) {
    forces =
      forces +
      Math.max(
        0,
        Math.min(
          itemAmount($item`stench jelly`),
          Math.floor(spleen_left() / $item`stench jelly`.spleen),
        ),
      );
  }

  return forces;
}

export function turnsUsedByRemainingNCForcesToday(): number {
  let forces: number = 0;
  forces = forces + PillKeeper.pillKeeperUses();
  forces = forces + AprilingBand.AprilTubaForcesLeft();
  forces = forces + 2 * McHugeLarge.McLargeHugeForcesLeft();
  forces = forces + 2 * Parka.ParkaSpikeForcesLeft();
  forces = forces + Cincho.cinchForcesLeft();
  forces = forces + AlliedRadioBackpack.ARBSupplyDropsLeft();

  return forces;
}

/**
 * Get the level you would be with this substat
 */
export function substat_to_level(substat: number): number {
  if (substat <= 16) {
    return 1; // All substats less than 16 are level 1, before the formula takes effect
  }
  return Math.sqrt(Math.sqrt(substat) - 4) + 1;
}

/**
 * Get the minimum substat needed to reach a level
 */
export function level_to_min_substat(playerLevel: number): number {
  return ((playerLevel - 1) ** 2 + 4) ** 2;
}

export function stat_to_substat(s: Stat): Stat {
  switch (s) {
    case $stat`Muscle`:
      return $stat`SubMuscle`;
    case $stat`Mysticality`:
      return $stat`SubMysticality`;
    case $stat`Moxie`:
      return $stat`SubMoxie`;
  }
  return s;
}

export function stat_exp_percent(s: Stat): number {
  switch (s) {
    case $stat`Muscle`:
    case $stat`SubMuscle`:
      return numericModifier($modifier`Muscle Experience Percent`);
    case $stat`Mysticality`:
    case $stat`SubMysticality`:
      return numericModifier($modifier`Mysticality Experience Percent`);
    case $stat`Moxie`:
    case $stat`SubMoxie`:
      return numericModifier($modifier`Moxie Experience Percent`);
  }
  return 0;
}

export function auto_equalizeStats(): boolean {
  let highest_basestat: Stat = myPrimestat();
  let highest_basestat_val: number = myBasestat(highest_basestat);
  for (const s of $stats`Muscle, Mysticality, Moxie`) {
    const val: number = myBasestat(s);
    if (val > highest_basestat_val) {
      highest_basestat_val = val;
      highest_basestat = s;
    }
  }
  switch (highest_basestat) {
    case $stat`Muscle`:
      return buffMaintain$2($effect`Stabilizing Oiliness`);
    case $stat`Mysticality`:
      return buffMaintain$2($effect`Expert Oiliness`);
    case $stat`Moxie`:
      return buffMaintain$2($effect`Slippery Oiliness`);
  }
  return false;
}

export function auto_getListOfNonDamagingFamiliarEquipment(): Map<
  number,
  Item
> {
  // Returns items of generic familiar equipment that do not cause damage when equipped to a non-damage familiar
  // Sorted by familiar weight boost, highest to lowest
  const base_list: Item[] = $items`astral pet sweater, tiny stillsuit, tiny gold medal, lead necklace, futuristic collar, miniature crystal ball, tiny rake, toy Cupid bow`;
  const valid_and_available: Item[] = [];
  for (const it of base_list) {
    if (auto_is_valid(it) && availableAmount(it) > 0) {
      valid_and_available.push(it);
    }
  }
  // Have to sort each time because futuristic collar changes
  return auto_sortedByModifier$3(
    valid_and_available,
    $modifier`Familiar Weight`,
    true,
  );
}

export function auto_isLastDay(): boolean {
  return myDaycount() >= get("tscend_runDayCount", 0);
}

export function auto_amIRich(): boolean {
  return myMeat() > meatReserve() + 5000;
}

export function auto_roughExpectedTurnsLeftToday(): number {
  // Not designed to be accurate, just simple.
  // Designed to be relatively stable, and more likely to come in low than high.
  // If you want to improve the accuracy, please keep the above two principles in mind.
  if (myInebriety() > inebrietyLimit()) {
    return 0;
  }
  const min_adv: number = get("tscend_consumeMinAdvPerFill");
  const use_min_adv: boolean = min_adv > 0.0;
  const p: Path = myPath();
  const eat_val: number = use_min_adv ? min_adv : 3.0;
  let drink_val: number = use_min_adv ? min_adv : 3.5;
  let spl_val: number = haveSpleenFamiliar() ? 2 : 0;
  const curr: number = myAdventures();
  const stom: number = stomach_left();
  const liv: number = inebriety_left();
  const spl: number = spleen_left();
  if (p === $path`Dark Gyffte`) {
    return curr + Math.floor(7 * availableAmount($item`blood bag`));
  } else if (p === $path`Slow and Steady`) {
    return curr;
  } else if (p === $path`A Shrunken Adventurer am I`) {
    return (
      curr +
      Math.floor(10 * stom * eat_val + 10 * liv * drink_val + spl * spl_val)
    );
  } else if (p === $path`Actually Ed the Undying`) {
    spl_val = 5.0;
  } else if (p === $path`Avatar of Jarlsberg`) {
    drink_val = 1.0;
  } else if (p === $path`KOLHS`) {
    drink_val = 2.5;
  }
  return curr + Math.floor(stom * eat_val + liv * drink_val + spl * spl_val);
}

// too little of the day left to keep saving a daily resource for a task we have not reached yet
export function auto_dayIsEnding(): boolean {
  return auto_roughExpectedTurnsLeftToday() < 10;
}

// look for specific monsters in zones where some monsters we do care about
const freekillWithNoDropsMonsters: Monster[] = Monster.get([
  // The Haunted Bathroom
  "claw-foot bathtub",
  "malevolent hair clog",
  "toilet papergeist",
  // The Haunted Gallery
  "cubist bull",
  "empty suit of armor",
  "guy with a pitchfork, and his wife",
  // The Haunted Bedroom
  // The Haunted Wine Cellar
  "skeletal sommelier",
  // The Haunted Laundry Room
  "plaid ghost",
  "possessed laundry press",
  // The Haunted Boiler Room
  "coaltergeist",
  "steam elemental",
  // The 8-bit realm
  "Octorok",
  "Keese",
  "Tektite",
  "Zol",
  "Blader",
  "Met",
  "Tackle Fire",
  "Blooper",
  "Bullet Bill",
  "Buzzy Beetle",
  "Goomba",
  "Koopa Troopa",
  "fleaman",
  "ghost",
  "medusa",
  "animated mahogany nightstand",
  "animated ornate nightstand",
  "animated rustic nightstand",
  "elegant animated nightstand",
  "Wardr&ouml;b nightstand",
]);

export function auto_saveFreeKillsForDesert(enemy: Monster): boolean {
  if (enemy.physicalResistance >= 100 && enemy.elementalResistance >= 100) {
    return false;
  }
  if (auto_dayIsEnding()) {
    return false;
  }
  return (
    get("desertExploration") < 99 &&
    !$locations`The Arid\, Extra-Dry Desert, The Oasis`.includes(myLocation())
  );
}

export function auto_wantToFreeKillWithNoDrops(
  loc: Location,
  enemy: Monster,
): boolean {
  if (
    combat_status_check("refractedgazed") ||
    combat_status_check("droptablereplaced") ||
    (myFamiliar() === $familiar`Sword of S Words` &&
      SwordOfSwords.swordFamiliarIsActivelyFarming())
  ) {
    return false;
  }
  if ($locations`The Fungus Plains`.includes(loc)) {
    // We don't want to ruin our meat drop from fams
    if (pathHasFamiliar()) {
      return false;
    }
    if (!in_plumber() && !haveEnoughShadowHealingItems()) {
      return false;
    }
  }
  // only want certain enemies to free-kill in Avant Guard
  if (in_avantGuard()) {
    if (enemy.physicalResistance >= 100 && enemy.elementalResistance >= 100) {
      return true;
    }
    //This is called in stage2 and _chainedPurpleCandleMonster is set in stage 4 so this should only ever show up on the purple candled enemy
    if (get("_chainedPurpleCandleMonster") === enemy) {
      return true;
    }
    return false;
  }
  if (enemy.physicalResistance >= 100 && enemy.elementalResistance >= 100) {
    return true;
  }
  // Desert, doesn't destroy the pages!
  if (
    get("desertExploration") < 99 &&
    myLocation() === $location`The Arid, Extra-Dry Desert`
  ) {
    // If its fire ants, ensure we don't want the food drop
    if (enemy === $monster`swarm of fire ants`) {
      if (
        !can_consume() ||
        haveEffect($effect`Ultrahydrated`) === 1 ||
        fullnessLimit() <= 0 ||
        !auto_is_valid($item`Formica e Pepe`) ||
        itemAmount($item`hot honey ant`) >=
          Math.min(1, itemAmount($item`legendary noodles`))
      ) {
        return true;
      }
    } else if (
      $monsters`giant giant giant centipede, cactuary, rock scorpion, plaque of locusts`.includes(
        enemy,
      )
    ) {
      return true;
    }
  }
  // many monsters in these zones with similar names
  if (
    (loc === $location`The Battlefield (Frat Uniform)` &&
      !shouldFarmBattlefieldDrops() &&
      enemy.toString().includes("War Hippy")) ||
    ["Bailey's Beetle", "Mobile Armored Sweat Lodge"].includes(enemy.toString())
  ) {
    return true;
  }
  if (
    loc === $location`The Battlefield (Hippy Uniform)` &&
    !shouldFarmBattlefieldDrops() &&
    enemy.toString().includes("War Frat")
  ) {
    return true;
  }
  // look for specific monsters in zones where some monsters we do care about
  return freekillWithNoDropsMonsters.includes(enemy);
}

export function auto_ignoreExperience(): boolean {
  return in_zootomist();
}

export function auto_needAccordion(): boolean {
  if (
    is_boris() ||
    is_jarlsberg() ||
    is_pete() ||
    isActuallyEd() ||
    in_darkGyffte() ||
    in_plumber() ||
    in_wereprof() ||
    in_zootomist()
  ) {
    return false;
  }
  return true;
}

export function auto_inRonin(): boolean {
  return !(canInteract() || inHardcore());
}

export function damageModifier(el: Element): Modifier {
  switch (el) {
    case $element`hot`:
      return $modifier`Hot Damage`;
    case $element`cold`:
      return $modifier`Cold Damage`;
    case $element`stench`:
      return $modifier`Stench Damage`;
    case $element`spooky`:
      return $modifier`Spooky Damage`;
    case $element`sleaze`:
      return $modifier`Sleaze Damage`;
  }
  return $modifier.none;
}

export function auto_remainingShantyTurns(): number {
  let turns: number = 0;
  for (const ef of $effects`Who's Going to Pay This Drunken Sailor?, Only Dogs Love a Drunken Sailor, I'm Smarter Than a Drunken Sailor, Look At That Drunken Sailor Dance, Let's Beat Up This Drunken Sailor`) {
    turns = Math.max(turns, haveEffect(ef));
  }
  return turns;
}

function rat_locations(): Location[] {
  return [
    $location`The Batrat and Ratbat Burrow`,
    $location`The Typical Tavern Cellar`,
    $location`The Middle Chamber`,
  ];
}
// when updating this function, update the corresponding comment in auto_pre_adv
// where this gets called to improve readability over there
export function pm_updateThrall(
  place: Location,
  going_to_eat: boolean,
): boolean {
  if (
    myThrall() === $thrall`Vampieroghi` &&
    place === $location`The Hidden Apartment Building` &&
    auto_have_skill($skill`Dismiss Pasta Thrall`)
  ) {
    // vampieroghi can dispell the shaman curse, preventing us from making quest progress
    useSkill($skill`Dismiss Pasta Thrall`);
  }

  const currentThrall: Thrall = myThrall();
  let desiredThrall: Thrall = $thrall.none;

  /*							Cost		L1				L5				L10				L11
Vampieroghi			12			1-2 (Dmg, Heal)	Dispel Neg		+60 Max HP		Slight Spooky Resistance
Vermincelli			30			2 MP Regen		Dmg, Poison		+30 Max MP		First 3 rats each day free, then very occasionally up to 11
Angel Hair Wisp		60			5% init			Block Crits		Block			+20 Mys
(Undead)Elbow Maraconi		100			Equalize Mus	+2 Weapon Dmg	+10% crit		+20 Mus
Penne Dreadful		150			Equalize Mox	Jump Delevel	DR + 10			+20 Mox
Spaghetti Elemental	150			+Stats Ceil(/3)	Block First Att	+5 spell dmg	+10 Spooky dmg
Lasagmbie			200			20+2 Meat		Spooky Dmg		+10 spooky spell dmg	Occasionally refills MP (capped at 10k, 11/day)
Spice Ghost			250			10+1 Item		Spices			Stun Increase	+2 advs to the first food eaten each day with spice ghost active
*/

  const canUseVerm =
    auto_have_skill($skill`Bind Vermincelli`) &&
    myMp() >= 1.2 * mpCost($skill`Bind Vermincelli`);

  const vermincelliLevel = $thrall`Vermincelli`.level;
  const canLevelVermTo11 = vermincelliLevel < 11 && PastaWand.havePastaWand();
  const canFreeFightRats = vermincelliLevel > 10;

  // If our active thrall is vermin, and we've used the guaranteed free fights already. Then we should switch to spice ghost
  const shouldCastSpice =
    vermincelliLevel >= 11 &&
    get("_legendaryVermincelliFreeRats") >= 3 &&
    myMaxmp() > mpCost($skill`Bind Spice Ghost`) * 1.2 &&
    myThrall() === $thrall`Vermincelli`;
  const canUseSpiceGhost =
    auto_have_skill($skill`Bind Spice Ghost`) &&
    (myDaycount() > 1 || !canLevelVermTo11) &&
    Math.trunc(numericModifier($modifier`MP Regen Min`)) > 9 &&
    (shouldCastSpice || myMp() >= 1.2 * mpCost($skill`Bind Spice Ghost`));

  if (going_to_eat) {
    // if we are consuming food and our spice thrall is lvl 11 (with pasta wand or spice whorl), +2 advs 1/day
    const canUseSpiceGhostFoodBonus =
      canUseSpiceGhost &&
      $thrall`Spice Ghost`.level > 10 &&
      !get("_legendarySpiceGhostFood");

    if (canUseSpiceGhostFoodBonus) {
      desiredThrall = $thrall`Spice Ghost`;
    }
  } else {
    const vermNeededForRats = rat_locations().includes(place);

    if (canUseVerm && currentThrall === $thrall.none) {
      desiredThrall = $thrall`Vermincelli`;
    }

    if (canUseSpiceGhost) {
      desiredThrall = $thrall`Spice Ghost`;
    }

    if (canUseVerm && canFreeFightRats && vermNeededForRats) {
      desiredThrall = $thrall`Vermincelli`;
    } else if (canUseVerm && canLevelVermTo11) {
      desiredThrall = $thrall`Vermincelli`;
    }
  }

  const shouldChangeThrall =
    desiredThrall !== currentThrall && desiredThrall !== $thrall.none;

  if (!shouldChangeThrall) {
    return true;
  }

  const bindSkill: Skill = toSkill(`Bind ${desiredThrall}`);

  if (bindSkill === $skill.none) {
    auto_log_warning(
      "Thrall handler error. Could not generate appropriate skill.",
      "red",
    );
    return false;
  }

  if (myMp() >= mpCost(bindSkill)) {
    useSkill(1, bindSkill);
  } else if (shouldCastSpice && bindSkill === $skill`Bind Spice Ghost`) {
    acquireMP(mpCost(bindSkill));

    if (myMp() >= mpCost(bindSkill)) {
      useSkill(1, bindSkill);
    }
  }

  return true;
}

export function auto_meetsMinimumRequirements(): boolean {
  // If we're not a base class, we don't need perms
  if (myClass().id > 6) {
    return true;
  }
  // If we're in bad moon we have other checks for that
  if (inBadMoon()) {
    return true;
  }
  // If we're in Nuclear Autumn, You, Robot, Journeyman, Pokefam, or
  // either of the Class Acts, we can't meet these requirements by default.
  // So we're not going to block for this reason. We may well yet block for other reasons.
  if (
    in_nuclear() ||
    in_robot() ||
    in_journeyman() ||
    in_pokefam() ||
    in_class_act() ||
    in_class_act_two()
  ) {
    return true;
  }
  // Otherwise, we just need Saucestorm and Cocoon.
  return haveSkill($skill`Saucestorm`) && haveSkill($skill`Cannelloni Cocoon`);
}

export function auto_locationMonsters(location: Location): [Monster, number][] {
  return getEngine().getContext().zoneMonsters(location);
}

let auto_lastChoiceText: string | undefined;

export function auto_runChoice(decision: number, extra?: string): string {
  if (decision <= 0) {
    auto_abort(
      `Unexpected decision of ${decision} while handling the choice #${lastChoice()}`,
    );
  }
  let url = `choice.php?whichchoice=${lastChoice()}&option=${decision}`;

  if (typeof extra === "string" && extra !== "") {
    url += `&${extra}`; // extra is already "key=val&key2=val2"
  }
  const result = visitUrl(url); // defaults to POST, matching run_choice
  auto_lastChoiceText = result;
  return result;
}

// Shared by autoAdv (adventure.php) and autoAdvBypass (URL-triggered encounters):
// resolves whatever chain of fights/choices follows from the given page until we're
// back to a stable, non-combat/non-choice state.
export function auto_resolveEncounters(
  text: string,
  combatMacro: CombatMacro = isActuallyEd()
    ? auto_edCombatHandler
    : auto_combatHandler,
): string {
  const createState = () => `${myAdventures()}|${currentRound()}`;
  let tries: number = 0;
  let lastState = createState();

  while (
    currentRound() > 0 ||
    inMultiFight() ||
    handlingChoice() ||
    choiceFollowsFight() ||
    fightFollowsChoice()
  ) {
    if (lastState === createState()) {
      if (tries++ >= 60) {
        // dump enough to actually diagnose the desync next time instead of guessing at it
        auto_log_warning(
          `Stuck loop state: round=${currentRound()} multiFight=${inMultiFight()} handlingChoice=${handlingChoice()} choiceFollowsFight=${choiceFollowsFight()} fightFollowsChoice=${fightFollowsChoice()} lastMonster=${lastMonster()} adv=${myAdventures()}`,
          "red",
        );
        auto_log_warning(`Stuck loop page text: ${text}`, "red");
        auto_abort(`We appear to be stuck in a loop with no progress`);
      }
    } else {
      lastState = createState();
      tries = 0;
    }

    if (currentRound() > 0 || inMultiFight() || fightFollowsChoice()) {
      if (get("tscend_diag_round", 0) > 0) {
        auto_log_info(`Encountered a combat!`, "green");
      }
      text = auto_runCombat(text, combatMacro);
      getEngine().invalidateContext();
    } else if (handlingChoice() || choiceFollowsFight()) {
      if (get("tscend_diag_round", 0) > 0) {
        auto_log_info(`Encountered a choice: ${lastChoice()}`, "green");
      }
      if (!handlingChoice()) {
        text = visitUrl("choice.php");
        if (!handlingChoice()) {
          text = visitUrl("main.php");
        }
      }
      auto_lastChoiceText = undefined;
      handleChoiceAdv(lastChoice(), text);
      getEngine().invalidateContext();
      text = auto_lastChoiceText ?? text;
    }
  }

  return text;
}

export function auto_adv1(
  location: Location,
  combatMacro: CombatMacro,
): boolean {
  if (!preValidateAdventure(location)) return false;
  if (!canAdventure(location)) return false;
  if (!prepareForAdventure(location)) return false; // unlocks the zone (sonar, Batcave, etc.)

  const url: string = toUrl(location);

  auto_resolveEncounters(visitUrl(url), combatMacro);
  return true;
}

type FreefightSource = [
  name: string,
  spent: NumericProperty | BooleanProperty | Item | Skill | undefined,
  onlyIf?: () => boolean,
];

const freefightSources: FreefightSource[] = [
  ["CyberRealm Overclock", "_cyberFreeFights"],
  [$item`bat wings`.toString(), "_batWingsFreeFights"],
  ["Speakeasy", "_speakeasyFreeFights"],
  [$item`carnivorous potted plant`.toString(), "_carnivorousPottedPlantWins"],
  [
    $item`Baseball Diamond`.toString(),
    "_curveballFightsLeft" as NumericProperty,
  ],
  [$skill`Northern Explosion`.toString(), "_aprilShowerNorthernExplosion"],
  [$item`Breathitin™`.toString(), "breathitinCharges"],
  [$thrall`Vermincelli`.toString(), "_legendaryVermincelliFreeRats"],
  [
    `${$item`Archaeologist's Spade`} - Dig up a skeleton`,
    "_archSpadeDigs",
    () => isSpadeDugSkeleton(lastMonster()),
  ],
  [
    `${$item`black garden rose`} - Fight`,
    undefined,
    () => isRoseGardenMonster(lastMonster()),
  ],
  [
    $item`spitball`.toString(),
    $item`spitball`,
    () => have($effect`Everything Looks Yellow`),
  ],
  [
    $skill`Spit jurassic acid`.toString(),
    $skill`Spit jurassic acid`,
    () => have($effect`Everything Looks Yellow`),
  ],
];

function chargeCount(property: NumericProperty | BooleanProperty): number {
  const value = getProperty(property);
  return /^\d+$/.test(value) ? parseInt(value) : value === "true" ? 1 : 0;
}

function snapshotFreeFightResources(): Map<string, number> {
  const charges = new Map<string, number>();

  for (const [, spent] of freefightSources) {
    if (typeof spent === "string") {
      charges.set(spent, chargeCount(spent));
    }
  }

  return charges;
}

let resourcesBeforeFight = snapshotFreeFightResources();

function freefightSourcesUsed(): string[] {
  return freefightSources
    .filter(([, spent, onlyIf]) => {
      // If there is no specific tracker, then rely on the function
      if (spent === undefined) {
        return onlyIf !== undefined && onlyIf();
      }

      if (onlyIf !== undefined && !onlyIf()) {
        return false;
      }

      return typeof spent === "string"
        ? chargeCount(spent) !== resourcesBeforeFight.get(spent)
        : auto_parseFightActions().includes(spent);
    })
    .map(([name]) => name);
}

function auto_runCombat(text: string, combatMacro: CombatMacro): string {
  let round = Math.max(0, currentRound() - 1);
  let freeKillsAtFightStart = get("tscend_freekills");

  while (currentRound() > 0 || inMultiFight() || fightFollowsChoice()) {
    if (currentRound() === 0) {
      text = visitUrl("fight.php");
      if (currentRound() === 0 && (inMultiFight() || fightFollowsChoice())) {
        text = visitUrl("main.php");
      }
      if (currentRound() === 0 && (inMultiFight() || fightFollowsChoice())) {
        auto_abort(
          `Still not in combat after visiting fight.php/main.php (multiFight=${inMultiFight()} fightFollowsChoice=${fightFollowsChoice()})`,
        );
      }
      round = 0;
      freeKillsAtFightStart = get("tscend_freekills");
      continue;
    }

    // We reset context as we may have committed to some banishes, or sniffs, or stolen something, etc.
    getEngine().invalidateContext();

    // combat handlers are written 0-indexed (round_1 === 0 is the first round),
    // matching mafia's FightRequest.getRoundIndex() convention.
    const returnedAction: CombatMacroReturns = combatMacro(
      round++,
      lastMonster(),
      text,
    );
    let action = returnedAction;

    // Resolve a tracker
    if (isTrackerMacro(action)) {
      // Add it to the tracked stuff, since this always executes
      if (action.shouldTrack === undefined) {
        handleTracker(action.tracker);
      }

      action = action.macro;
    }

    // If this was nested, then abort
    if (isTrackerMacro(action)) {
      auto_abort(
        `Was given a nested combat macro tracker, this wasn't made for nested though could be in the future? ${JSON.stringify(returnedAction)}`,
      );
    }

    const resolved = resolveCombatAction(action);
    const macro = resolved.macro;
    const itemCounts: [Item, number][] = resolved.items.map((item) => [
      item,
      itemAmount(item),
    ]);
    const lastKolRound = currentRound();
    const turnsBeforeAction = turnsPlayed();
    const previousActions = auto_parseFightActions();
    const expectedActions = resolved.expectedActions;

    const actionsBefore = get("_lastCombatActions");
    text = macro.submit();

    if (
      isTrackerMacro(returnedAction) &&
      returnedAction.shouldTrack !== undefined
    ) {
      if (typeof returnedAction.shouldTrack === "function") {
        if (returnedAction.shouldTrack(text)) {
          handleTracker(returnedAction.tracker);
        }
      } else {
        const reachedState = (state: CombatMacroState): boolean => {
          switch (state) {
            case CombatMacroState.ITEM_USED:
              return itemCounts.every(
                ([item, oldCount]) => itemAmount(item) > oldCount,
              );
            case CombatMacroState.ROUND_PROGRESS:
              return currentRound() === 0 || currentRound() > lastKolRound;
            case CombatMacroState.FIGHT_END:
              return currentRound() === 0;
            case CombatMacroState.FIGHT_END_FREE:
              return (
                currentRound() === 0 && turnsPlayed() === turnsBeforeAction
              );
            case CombatMacroState.FIGHT_WON:
              return currentRound() === 0 && get("_lastCombatWon", false);
            case CombatMacroState.FIGHT_WON_FREE:
              return (
                currentRound() === 0 &&
                get("_lastCombatWon", false) &&
                turnsPlayed() === turnsBeforeAction
              );
            case CombatMacroState.FIGHT_RUN:
              return (
                currentRound() === 0 &&
                !get("_lastCombatWon", false) &&
                !get("_lastCombatLost", false)
              );
            case CombatMacroState.FIGHT_RUN_FREE:
              return (
                currentRound() === 0 &&
                !get("_lastCombatWon", false) &&
                !get("_lastCombatLost", false) &&
                turnsPlayed() === turnsBeforeAction
              );
            case CombatMacroState.ACTION_USED: {
              const newActions = auto_parseFightActions().slice(
                previousActions.length,
              );

              return (
                newActions.length === expectedActions.length &&
                newActions.every(
                  (action, ind) => expectedActions[ind] === action,
                )
              );
            }
          }
        };

        const states: CombatMacroState[] = Array.isArray(
          returnedAction.shouldTrack,
        )
          ? returnedAction.shouldTrack
          : [returnedAction.shouldTrack];
        const satisfied: CombatMacroState | undefined =
          states.find(reachedState);

        if (satisfied !== undefined) {
          handleTracker(returnedAction.tracker, satisfied);
        }
      }
    }

    if (
      text.includes("FREEFREEFREE") &&
      get("tscend_freekills") === freeKillsAtFightStart &&
      get("_lastCombatWon")
    ) {
      // We killed something without spending a turn and nothing claimed responsibility for it

      const reason: string[] = freefightSourcesUsed();

      // TODO populate the function
      if (isNaturallyFree(lastMonster())) {
        reason.push(``);
      }

      if (reason.length === 0) {
        reason.push("unknown");
      }

      handleTracker({
        tracker: "freekills",
        monster: lastMonster(),
        source: reason.join(" / "),
      });
    }

    if (currentRound() === 0) {
      resourcesBeforeFight = snapshotFreeFightResources();
    } else {
      // A way to abort when we fail our macros
      if (
        get("_lastCombatActions") === actionsBefore &&
        get("tscend_abortFailedMacro") &&
        // Exception for steal monster's heart
        macro.toString() !== "skill 7585;"
      ) {
        auto_abort(
          `We failed to execute our last combat macro '${macro.toString()}', aborting as per setting. The response we got was: ${text}`,
        );
      }
    }
  }

  return text;
}

// Can refer to this, for more information on how special drops work
// https://docs.google.com/spreadsheets/d/1ingSBR8Hrqh3c7M92HP-iB92H4CUnzS8_-fO_9ZIjgo
const DropMappings = {
  none: "", // No special rules
  unknown: "0", // Not spaded?
  pickpocket_only: "p", // Only gained via pickpocket
  no_pickpocket: "n", // Can't pickpocket, which means they're immune to yellow rays
  conditional: "c", // Can't always say it'll drop
  fixed: "f", // Needs a fixed item drop?
  steal_accordion: "a", // Only via steal accordion
  multi_drop: "m", // Hobo bosses?
} as const;

type DropType = keyof typeof DropMappings;
type DropCode = (typeof DropMappings)[DropType];

const DropNames = Object.fromEntries(
  Object.entries(DropMappings).map(([name, code]) => [code, name]),
) as Record<DropCode, DropType>;

// these never come off an ordinary kill
const stealOnlyDrops: DropType[] = ["pickpocket_only", "steal_accordion"];

type MonsterDrop = { item: Item; flag: DropType; rate: number };

export function getMonsterDrops(monster: Monster): MonsterDrop[] {
  return itemDropsArray(monster).map((r) => ({
    item: r.drop,
    rate: r.rate,
    flag: DropNames[r.type as DropCode],
  }));
}

// Copies of the item one fight reliably nets us: a monster listing the item several times drops
// it several times, and a rate under 25 is too unreliable to plan a fight count around.
export function ensuredDropsPerFight(monster: Monster, item: Item): number {
  return getMonsterDrops(monster).filter(
    (drop) =>
      drop.item === item &&
      drop.rate >= 25 &&
      !stealOnlyDrops.includes(drop.flag),
  ).length;
}

// Drops must be pickpocketable to be YR'd
const notPickpocketable = $items`A-Boo clue, barrel of gunpowder`;
// Drops must be real to be YR'd
const fakeDrops = $items`blasting soda, bottle of Chateau de Vinegar, funky junk key, Worse Homes and Gardens, ninja rope, ninja crampons, ninja carabiner, bloodied surgical dungarees, half-size scalpel, surgical apron, head mirror, surgical mask, McClusky file (page 1), McClusky file (page 2), McClusky file (page 3), McClusky file (page 4), McClusky file (page 5), McClusky file (complete)`;

function isDropYellowRayable(drop: MonsterDrop): boolean {
  return (
    !notPickpocketable.includes(drop.item) &&
    !fakeDrops.includes(drop.item) &&
    drop.flag !== "no_pickpocket" &&
    isItemDropControlled(drop)
  );
}

export function isItemDropControlled(drop: MonsterDrop): boolean {
  return drop.rate >= 1 && !stealOnlyDrops.includes(drop.flag);
}

// If this item is ensured
export function isDropCapped(drop: MonsterDrop): boolean {
  const rate = drop.rate * (itemDropModifier() / 100);

  return rate >= 100;
}

function isDropsCapped(
  monster: Monster,
  onlyQuestDrops: boolean = false,
): boolean {
  return getMonsterDrops(monster).every(
    (m) =>
      (!onlyQuestDrops || desiredDropsFor(m.item).length > 0) &&
      (!isItemDropControlled(m) ||
        isDropCapped(m) ||
        // We don't strict for manual potions
        (m.flag === "conditional" && isManualAvatarPotion(m.item))),
  );
}

function isManualAvatarPotion(item: Item): boolean {
  return stringModifier(effectModifier(item, "Effect"), "Avatar") !== "";
}

export function auto_monsterWantedDrops(mon: Monster): Item[] {
  const drops = getMonsterDrops(mon)
    .filter((d) => isItemDropControlled(d))
    .map((d) => d.item);
  if (drops.length === 0) return drops;

  return drops.filter((item) => desiredDropsFor(item).length > 0);
}

export function auto_monsterHasWantedDrop(mon: Monster): boolean {
  return auto_monsterWantedDrops(mon).length > 0;
}

// Monsters we would still adventure here for, i.e. the drops a replaced drop table would net us
export function auto_wantedDropMonsters(location: Location): Monster[] {
  return auto_locationMonsters(location)
    .filter(
      ([mon, rate]) =>
        rate > 0 &&
        getMonsterDrops(mon).some(
          (d) => isItemDropControlled(d) && desiredDropsFor(d.item).length > 0,
        ) &&
        !isDropsCapped(mon, true),
    )
    .map(([mon]) => mon);
}

// A Red, White and Blue Blast banishes the rest of the zone until its copies are spent, so it
// is only safe where this monster is the one thing we still want out of the zone.
export function auto_soleTargetHere(mon: Monster, loc: Location): boolean {
  const needed =
    getDesiredMonsterFights(mon) ?? getDesiredMonsterDropFights(mon);

  // only worth locking a zone down for a want we can name, and not for one the fight we are
  // already in finishes off
  if (needed === undefined || !auto_shouldCopySomeMore(mon)) {
    return false;
  }

  const wantedDrops = auto_wantedDropMonsters(loc);

  return auto_locationMonsters(loc).every(
    ([other, rate]) =>
      rate <= 0 ||
      other === mon ||
      (!wantedDrops.includes(other) && monsterWants(other).length === 0),
  );
}

export function auto_isWorthYellowRaying(mon: Monster, loc: Location): boolean {
  // Scorcher guarantees every drop from one fight, so YR's target list applies here too.
  const drops = getMonsterDrops(mon)
    .filter((i) => isDropYellowRayable(i))
    .map((i) => i.item);

  return (
    auto_wantToYellowRay(mon, loc) ||
    drops.some((item) => desiredDropsFor(item).length > 0)
  );
}
export function auto_isWorthSniffing(mon: Monster, loc: Location) {
  const alreadyComing =
    (currentRound() > 0 && lastMonster() === mon ? 1 : 0) +
    auto_wandererFightsLeft(mon);

  return (
    (auto_combat_appearance_rates$1(loc).get(mon) ?? 0.0) < 100 &&
    auto_isInIncompleteZone(mon) &&
    (auto_wantToSniff(mon, loc) ||
      // If the monster is something we want to see more of, and it's either at least 2 more, or we have no other goals
      (monsterWants(mon).some(({ byMonster, byDrop, wantsInTask }) => {
        const needMore = Math.max(byMonster ?? 0, byDrop ?? 0) - alreadyComing;

        return needMore >= (wantsInTask === 1 ? 2 : 3);
      }) &&
        !auto_sniffInterferesWithOtherTask(mon)))
  );
}

function auto_sniffInterferesWithOtherTask(mon: Monster): boolean {
  const context = getEngine().getContext();
  const zonesWithMon = context
    .availableTaskZones()
    .filter((zone) => context.zoneMonsters(zone).some(([m]) => m === mon));

  const tasksWantingMon = monsterWants(mon).map(({ task }) => task);

  return getIncompleteQuestTasks().some(
    (task) =>
      taskDesiredEncounters(task).fights.length > 0 &&
      !tasksWantingMon.includes(task) &&
      taskLocations(task).some((zone) => zonesWithMon.includes(zone)) &&
      getEngine().ready(task),
  );
}

// Will we encounter this monster again, or is it in an old zone
export function auto_isInIncompleteZone(mon: Monster) {
  return getEngine().getContext().incompleteZoneMonsters().has(mon);
}

type CombatAction =
  Item | Skill | "pickpocket" | "attack" | "jiggle" | "twiddle" | "runaway";

type ResolvedCombatAction = {
  macro: Macro;
  items: Item[];
  expectedActions: CombatAction[];
  toString(): string;
};

export function resolveCombatAction(
  action: RawCombatMacroReturns,
): ResolvedCombatAction {
  if (isTrackerMacro(action)) {
    action = action.macro;
  }

  let macro: Macro;
  const items: Item[] = [];
  const expectedActions: CombatAction[] = [];

  if (action instanceof Macro) {
    macro = action;
    // Up to the implemention if this is incorrect
    expectedActions.push(macro.toString() as CombatAction);
  } else if (action instanceof Item) {
    macro = Macro.item(action);

    items.push(action);
    expectedActions.push(action);
  } else if (typeof action === "object" && "item" in action) {
    macro = Macro.item(action.item);

    items.push(action.item);
    expectedActions.push(action.item);
  } else if (Array.isArray(action)) {
    macro = Macro.funkslingItem(...action);

    items.push(...action);
    expectedActions.push(...action);
  } else if (typeof action === "object" && "items" in action) {
    macro = Macro.funkslingItem(...action.items);

    items.push(...action.items);
    expectedActions.push(...action.items);
  } else if (action instanceof Skill) {
    macro = Macro.skill(action);
    expectedActions.push(action);
  } else if (typeof action === "object" && "skill" in action) {
    macro = Macro.skill(action.skill);
    expectedActions.push(action.skill);
  } else if (action === "attack") {
    macro = Macro.attack();
    expectedActions.push(action);
  } else if (action === "pickpocket") {
    macro = Macro.step("pickpocket");
    expectedActions.push("pickpocket");
  } else if (action === "runaway") {
    macro = Macro.runaway();
    expectedActions.push(action);
  } else {
    auto_abort(`Unknown combat macro action: ${JSON.stringify(action)}`);
  }

  return {
    macro,
    items,
    expectedActions,
    toString: () => expectedActions.join(", "),
  };
}

function auto_parseFightActions(): CombatAction[] {
  const actions = get("_lastCombatActions").split(";").filter(Boolean);

  const mapped: CombatAction[] = actions
    .map((a) => {
      if (/^it(\d+)$/.test(a)) {
        return Item.get(parseInt(a.substring(2)));
      } else if (/^sk(\d+)$/.test(a)) {
        return Skill.get(parseInt(a.substring(2)));
      } else if (["pickpocket", "steal"].includes(a)) {
        // Mafia knows this as "steal" but kol knows it as "pickpocket"
        // We use kol's naming for our macros
        return "pickpocket";
      } else if (["attack", "jiggle", "twiddle", "runaway"].includes(a)) {
        return a;
      }

      auto_log_warning(`Unrecognized combat action '${a}'`);
      return undefined;
    })
    .filter((a): a is CombatAction => a !== undefined);

  return mapped;
}
