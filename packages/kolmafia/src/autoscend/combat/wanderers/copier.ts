import {
  appearanceRates,
  canAdventure,
  currentRound,
  haveEffect,
  Item,
  itemAmount,
  lastMonster,
  Location,
  Monster,
  myLocation,
  totalTurnsPlayed,
} from "kolmafia";
import {
  $effect,
  $familiar,
  $item,
  $location,
  $locations,
  $monster,
  $skill,
  $slot,
  Counter,
  get,
  LegendarySealClubbingClub,
  set,
} from "libram";
import { BadlyRomanticArrow } from "libram/dist/resources/2011/ObtuseAngel";

import { auto_unreservedAdvRemaining } from "../../../autoscend";
import {
  AutoLeprecondo,
  Bofa,
  Kramco,
  Roman,
  SealClubbingClub,
  SwordOfSwords,
} from "../../../types";
import { auto_canChew, autoChew, spleen_left } from "../../auto_consume";
import {
  addBonusToMaximize,
  autoEquip,
  possessEquipment,
  wearBlackSunglasses,
} from "../../auto_equipment";
import {
  solveDelayZone,
  solveFreeFightZone,
  solveIndoorDelayZone,
} from "../../auto_routing";
import { zone_delay } from "../../auto_zone";
import {
  autoAdv,
  CombatMacroTracker,
  RawCombatMacroReturns,
} from "../../executors/auto_adventure";
import { handleFamiliar$1 } from "../../helpers/auto_familiar";
import { isActuallyEd } from "../../paths/2015/actually_ed_the_undying";
import { in_small } from "../../paths/2023/small";
import { auto_log_info } from "../../utils/auto_log";
import {
  auto_copiesAreReserved,
  auto_copiesMustFinishToday,
  auto_copiesStillNeeded,
  auto_copyRequiredZone,
  auto_getMonsters,
  auto_is_valid$2,
  auto_roughExpectedTurnsLeftToday,
  auto_shouldCopySomeMore,
  isFreeMonster,
  resolveCombatAction,
} from "../../utils/auto_util";
import { maximizer } from "../../utils/maximizer";
import {
  auto_canUse,
  auto_useCombatAction,
  canUse$3,
} from "../auto_combat_util";

function copiesReservedFor(mon: Monster): number {
  if (!auto_copiesAreReserved(mon)) {
    return 0;
  }
  // a sameday chain has nothing worth protecting until one of its fights is in hand
  if (
    auto_copiesMustFinishToday(mon) &&
    auto_copierFightsLeft(mon) + auto_wandererFightsLeft(mon) === 0
  ) {
    return 0;
  }
  // auto_copiesStillNeeded assumes the fight we are in is one of mon's, so put that copy back
  const stillNeeded: number =
    (auto_copiesStillNeeded(mon) ?? 0) + (lastMonster() === mon ? 0 : 1);

  return Math.max(0, stillNeeded);
}

// Who this monster waits behind for a copy, which is nobody once it has a reservation of its own.
function copyClaimsAheadOf(enemy: Monster): Monster[] {
  if (copiesReservedFor(enemy) > 0) {
    return [];
  }

  return auto_getMonsters("copy").filter((mon) => {
    const reserved: number = copiesReservedFor(mon);

    return reserved > 0 && auto_copiesObtainable(mon) <= reserved;
  });
}

// These zones score or count our turns in ways a chained fight would waste, so we only take
// wanderers there.
export const noChainingZones: Location[] = $locations`Vanya's Castle, The Fungus Plains, Megalo-City, Hero's Field, The Arid\, Extra-Dry Desert, The Haunted Kitchen`;

// Only one chained fight can be queued at a time
function chainedFightPending(): boolean {
  return (
    get("_chainedPurpleCandleMonster") !== $monster.none ||
    AutoLeprecondo.chainedAfterimageMonster() !== $monster.none
  );
}

// Chains the fight immediately, so it lands wherever we already are.
function getCopier(
  enemy: Monster,
  inCombat: boolean = currentRound() > 0,
  loc: Location = myLocation(),
): RawCombatMacroReturns {
  if (
    !enemy.copyable ||
    chainedFightPending() ||
    noChainingZones.includes(loc) ||
    (!isFreeMonster(enemy, loc) && auto_unreservedAdvRemaining() <= 1)
  ) {
    return undefined;
  }
  const claims: Monster[] = copyClaimsAheadOf(enemy);
  // unlike the barrels, a sameday chain will use the candle within a few turns, so it gets it first
  if (claims.some((mon) => auto_copiesMustFinishToday(mon))) {
    return undefined;
  }
  if (
    haveEffect($effect`Everything Looks Purple`) === 0 &&
    ((!inCombat &&
      Roman.haveRoman() &&
      maximizer.slotAvailable($slot`off-hand`)) ||
      auto_canUse($skill`Blow the Purple Candle!`))
  ) {
    return $skill`Blow the Purple Candle!`;
  }
  // the candle's cooldown runs whether we use it or not, so holding it back only loses uses
  if (claims.length > 0) {
    return undefined;
  }
  if (
    spareTraceUses(enemy) + (inCombat ? 0 : chewableTraces()) > 0 &&
    (!inCombat || auto_canUse($skill`Create an Afterimage`))
  ) {
    return $skill`Create an Afterimage`;
  }
  return undefined;
}

// Unlike a copier, this queues a delayed wanderer instead of an immediate fight.
function getWandererCreator(
  enemy: Monster,
  inCombat: boolean = currentRound() > 0,
): RawCombatMacroReturns {
  if (!enemy.copyable || copyClaimsAheadOf(enemy).length > 0) {
    return undefined;
  }
  // a second cast throws away the monster we are already holding, so keep one we still want
  const queued: Monster = get("clubEmNextWeekMonster");
  if (
    enemy.instakillable &&
    SealClubbingClub.clubIntoNextWeekTimesRemaining() > 0 &&
    (queued === $monster.none ||
      (SealClubbingClub.isOverdueClubIntoNextWeek() &&
        !auto_wantToCopy(queued))) &&
    (!inCombat || auto_canUse($skill`Club 'Em Into Next Week`, true, inCombat))
  ) {
    return $skill`Club 'Em Into Next Week`;
  }
  // The Angel's wanderer arrives on its own schedule wherever we happen to be, so it cannot
  // be steered into the one zone a copy of this monster would count in.
  if (auto_copyRequiredZone(enemy) !== $location.none) {
    return undefined;
  }
  // Wink at / Fire a badly romantic arrow are the same Obtuse Angel skill at
  // different familiar weights, sharing one daily use and one queued monster.
  if (get("romanticTarget") === $monster.none) {
    if (auto_canUse($skill`Fire a badly romantic arrow`, true, inCombat)) {
      return $skill`Fire a badly romantic arrow`;
    }
    if (auto_canUse($skill`Wink at`, true, inCombat)) {
      return $skill`Wink at`;
    }
  }
  return undefined;
}

function usableSummonItems(enemy: Monster): Item[] {
  if (!enemy.copyable || auto_copyRequiredZone(enemy) !== $location.none) {
    return [];
  }
  const copiers: Item[] = [];

  if (get("spookyPuttyCopiesMade") < 5) {
    copiers.push($item`Spooky Putty sheet`);
  }
  if (!get("_cameraUsed")) {
    copiers.push($item`4-d camera`);
  }
  if (!get("_iceSculptureUsed")) {
    copiers.push($item`unfinished ice sculpture`);
  }
  if (get("screencappedMonster") === $monster.none) {
    copiers.push($item`print screen button`);
  }

  return copiers.filter((it) => canUse$3(it, false));
}

function getSummonItem(enemy: Monster): Item | undefined {
  if (copyClaimsAheadOf(enemy).length > 0) {
    return undefined;
  }

  return usableSummonItems(enemy).find((it) => canUse$3(it));
}

export function heldSummoningItem(mon: Monster): Item {
  if (
    get("spookyPuttyMonster") === mon &&
    itemAmount($item`Spooky Putty monster`) > 0
  ) {
    return $item`Spooky Putty monster`;
  }
  if (
    get("cameraMonster") === mon &&
    itemAmount($item`shaking 4-d camera`) > 0 &&
    !get("_cameraUsed")
  ) {
    return $item`shaking 4-d camera`;
  }
  if (
    get("iceSculptureMonster") === mon &&
    itemAmount($item`ice sculpture`) > 0 &&
    !get("_iceSculptureUsed")
  ) {
    return $item`ice sculpture`;
  }
  if (
    get("screencappedMonster") === mon &&
    itemAmount($item`screencapped monster`) > 0
  ) {
    return $item`screencapped monster`;
  }
  return $item.none;
}

// Traces cannot be chewed mid-fight, so every charge the chain will spend has to be banked before we
// walk in, rather than one at a time as each copy comes up.
function bankTracesForChain(target: Monster): void {
  if (copyClaimsAheadOf(target).length > 0) {
    return;
  }

  const wanted: number =
    (auto_copiesStillNeeded(target) ?? 1) - copiesWithoutTraces(target);

  while (spareTraceUses(target) < wanted && chewableTraces() > 0) {
    if (!autoChew(1, $item`phosphor traces`)) {
      break;
    }
  }
}

export function adjustForCopyIfPossible(
  target: Monster,
  loc: Location = myLocation(),
): boolean {
  const copier: RawCombatMacroReturns = getCopier(target, false, loc);
  if (copier === undefined) {
    return false;
  }

  bankTracesForChain(target);

  if (copier === $skill`Blow the Purple Candle!`) {
    wearBlackSunglasses();
    return autoEquip($item`Roman Candelabra`);
  }
  return true;
}

export function adjustForWandererCreatorIfPossible(target: Monster): boolean {
  const wanderer: RawCombatMacroReturns = getWandererCreator(target, false);
  if (wanderer === $skill`Club 'Em Into Next Week`) {
    addBonusToMaximize($item`legendary seal-clubbing club`, 800);
    return true;
  }
  if (
    wanderer === $skill`Fire a badly romantic arrow` ||
    wanderer === $skill`Wink at`
  ) {
    handleFamiliar$1($familiar`Obtuse Angel`);
  }
  return false;
}

// Which duplicator to spend on this monster, if any. A wanderer beats chaining the fight here,
// because we redeem it in a zone that owes us delay.
export function getCopySource(
  enemy: Monster,
  loc: Location,
  speculative: boolean = false,
): CombatMacroTracker | undefined {
  const wantToCopy: boolean = auto_wantToCopy(enemy, loc);
  const copierAction: RawCombatMacroReturns = wantToCopy
    ? getCopier(enemy, undefined, loc)
    : undefined;
  const wandererAction: RawCombatMacroReturns = auto_wantToCreateWanderer(
    loc,
    enemy,
  )
    ? getWandererCreator(enemy)
    : undefined;
  const itemAction: RawCombatMacroReturns = wantToCopy
    ? getSummonItem(enemy)
    : undefined;

  const copy = (): CombatMacroTracker | undefined =>
    copierAction === undefined
      ? undefined
      : {
          macro: auto_useCombatAction(copierAction, !speculative),
          tracker: {
            tracker: "copies",
            monster: enemy,
            source: resolveCombatAction(copierAction).toString(),
            location: loc,
          },
        };
  const copyItem = (): CombatMacroTracker | undefined =>
    itemAction === undefined
      ? undefined
      : {
          macro: auto_useCombatAction(itemAction, !speculative),
          tracker: {
            tracker: "summons",
            monster: enemy,
            source: resolveCombatAction(itemAction).toString(),
          },
        };
  const wanderer = (): CombatMacroTracker | undefined =>
    wandererAction === undefined
      ? undefined
      : {
          macro: auto_useCombatAction(wandererAction, !speculative),
          tracker: {
            tracker: "wanderers",
            monster: enemy,
            source: resolveCombatAction(wandererAction).toString(),
          },
        };

  // a copy pinned to its own zone is redeemed there, so it burns no delay and the wanderer slot
  // is better spent on a monster we can drag somewhere useful
  if (auto_copyRequiredZone(enemy) !== $location.none) {
    return copy() ?? wanderer();
  }

  // chaining only pays where we wanted to spend the turns anyway, so elsewhere it is a fallback
  // for when we cannot bank a wanderer at all
  const canDelay = zone_delay(loc).shouldDelay;

  // Prioritize a copier first if possible
  if (canDelay && copierAction !== undefined) {
    return copy();
  }

  const chainAllowed = canDelay || auto_wandererFightsLeft(enemy) === 0;

  return wanderer() ?? (chainAllowed ? copy() : undefined) ?? copyItem();
}

// Copies are spent in stage 4, so a monster killed off in stage 2 never gets one.
export function auto_needsToCopyBeforeKilling(enemy: Monster): boolean {
  return getCopySource(enemy, myLocation(), true) !== undefined;
}

export function auto_wantToCopy(enemy: Monster, loc?: Location): boolean {
  if (!enemy.copyable || SwordOfSwords.swordWillOverwriteDrops(enemy)) {
    return false;
  }

  return (
    auto_getMonsters("copy", loc).includes(enemy) &&
    auto_shouldCopySomeMore(enemy)
  );
}

export function auto_wantToCreateWanderer(
  loc: Location,
  enemy: Monster,
): boolean {
  if (!enemy.instakillable || SwordOfSwords.swordWillOverwriteDrops(enemy)) {
    return false;
  }

  return auto_wantToCopy(enemy, loc);
}

export function auto_copierFightsLeft(mon: Monster): number {
  let fights: number = 0;

  if (get("_chainedPurpleCandleMonster") === mon) {
    fights++;
  }

  if (AutoLeprecondo.chainedAfterimageMonster() === mon) {
    fights++;
  }

  if (heldSummoningItem(mon) !== $item.none) {
    fights++;
  }

  return fights;
}

// getReservedTraces() is holding those charges for this chain in the first place
function spareTraceUses(enemy: Monster): number {
  return (
    AutoLeprecondo.tracesUsesLeft() -
    (auto_copiesMustFinishToday(enemy) ? 0 : AutoLeprecondo.getReservedTraces())
  );
}

function chewableTraces(): number {
  if (
    isActuallyEd() ||
    in_small() ||
    !auto_canChew($item`phosphor traces`) ||
    !auto_is_valid$2($skill`Create an Afterimage`)
  ) {
    return 0;
  }

  return Math.min(
    itemAmount($item`phosphor traces`),
    Math.floor(spleen_left() / $item`phosphor traces`.spleen),
  );
}

function copiesWithoutTraces(enemy: Monster): number {
  let copies: number = 0;

  if (Roman.haveRoman() && haveEffect($effect`Everything Looks Purple`) === 0) {
    copies++;
  }

  const clubEmMonster: Monster =
    LegendarySealClubbingClub.turnsUntilNextWeekFight() >= 0
      ? get("clubEmNextWeekMonster")
      : $monster.none;
  if (
    enemy.instakillable &&
    (clubEmMonster === $monster.none || clubEmMonster === enemy)
  ) {
    const clubs = SealClubbingClub.clubIntoNextWeekTimesRemaining();

    copies += clubs;
  }

  if (Bofa.habitatTarget(enemy)) {
    copies += 5;
  }

  copies += usableSummonItems(enemy).length;

  return copies;
}

// Extra fights of this monster we could still create, on top of anything already banked. Every copy
// we redeem can be re-copied, so each charge is worth one more fight.
export function auto_copiesObtainable(enemy: Monster): number {
  if (!enemy.copyable) {
    return 0;
  }

  return (
    copiesWithoutTraces(enemy) +
    Math.max(0, spareTraceUses(enemy) + chewableTraces())
  );
}

// A chained copy lands in the zone we take this fight in, unlike a banked copy we redeem later
export function auto_chainableFights(enemy: Monster): number {
  if (!auto_wantToCopy(enemy) || chainedFightPending()) {
    return 0;
  }
  const candles: number =
    Roman.haveRoman() && haveEffect($effect`Everything Looks Purple`) === 0
      ? 1
      : 0;
  const chains: number =
    candles + Math.max(0, spareTraceUses(enemy) + chewableTraces());

  return Math.min(auto_copiesStillNeeded(enemy) ?? chains, chains);
}

export interface WandererSource {
  name: string;
  monster: () => Monster;
  // If we must fight this wanderer (eg, kramco is not forced)
  forced: boolean;
  // undefined when the source doesn't tell us when it lands, 0 is our next encounter
  turnsUntil: () => number | undefined;
  // Defaults to the one fight turnsUntil knows about
  queuedFights?: () => number;
}

function exactTurns(turns: number): number | undefined {
  return turns >= 0 && Number.isFinite(turns) ? turns : undefined;
}

function kramcoTurnsUntilGuaranteed(): number | undefined {
  if (!Kramco.haveKramcoSausageOMatic()) {
    return undefined;
  }
  const fights = get("_sausageFights");
  if (fights < 1) {
    return 0;
  }
  const turnsSinceLast = totalTurnsPlayed() - get("_lastSausageMonsterTurn");
  const interval = 5 + fights * 3 + Math.max(0, fights - 5) ** 3;
  return Math.max(0, interval - turnsSinceLast - 1);
}

function voteTurnsUntil(): number | undefined {
  if (!possessEquipment($item`"I Voted!" sticker`)) {
    return undefined;
  }
  const turn = totalTurnsPlayed();
  const turns = (12 - (turn % 11)) % 11;
  return turns === 0 && get("lastVoteMonsterTurn") >= turn ? 11 : turns;
}

// The nth digitized fight lands 10n turns after the one before it
function digitizeFightsLeftToday(): number {
  let turnsUntil = exactTurns(Counter.get("Digitize Monster"));
  if (turnsUntil === undefined) {
    return 0;
  }
  // 15 so that we don't create too many wanderers in some event
  const turnsLeft = Math.max(15, auto_roughExpectedTurnsLeftToday());
  let nth = get("_sourceTerminalDigitizeMonsterCount") + 1;
  let fights = 0;
  while (turnsUntil < turnsLeft) {
    fights++;
    nth++;
    turnsUntil += 10 * nth;
  }
  return fights;
}

// The taped monster comes back 8 turns after the tape is used
function spookyVHSTapeTurnsUntil(): number | undefined {
  if (get("spookyVHSTapeMonster") === null) {
    return undefined;
  }
  return exactTurns(get("spookyVHSTapeMonsterTurn") + 8 - totalTurnsPlayed());
}

// Uses wanderer priorities as set in
// https://raw.githubusercontent.com/loathers/encounter/refs/heads/main/hierarchy.mermaid
const wandererSources: readonly WandererSource[] = [
  {
    name: "Portscan",
    monster: () => $monster`Government agent`,
    forced: true,
    turnsUntil: () => exactTurns(Counter.get("portscan.edu")),
  },
  {
    name: "Spooky VHS Tape",
    monster: () => get("spookyVHSTapeMonster") ?? $monster.none,
    forced: true,
    turnsUntil: spookyVHSTapeTurnsUntil,
  },
  {
    name: "Club 'Em Into Next Week",
    monster: () =>
      LegendarySealClubbingClub.clubIntoNextWeekMonster() ?? $monster.none,
    forced: true,
    // An overdue fight lands on the next turn
    turnsUntil: () =>
      exactTurns(
        Math.max(0, LegendarySealClubbingClub.turnsUntilNextWeekFight()),
      ),
  },
  {
    name: "Voting Booth",
    monster: () => get("_voteMonster") ?? $monster.none,
    forced: false,
    turnsUntil: voteTurnsUntil,
  },
  {
    name: "Digitize",
    monster: () => get("_sourceTerminalDigitizeMonster") ?? $monster.none,
    forced: true,
    turnsUntil: () => exactTurns(Counter.get("Digitize Monster")),
    queuedFights: digitizeFightsLeftToday,
  },
  {
    name: "Badly Romantic Arrow",
    monster: () => BadlyRomanticArrow.copiedMonster() ?? $monster.none,
    forced: true,
    turnsUntil: () => undefined,
    queuedFights: () => get("_romanticFightsLeft"),
  },
  {
    name: "Kramco",
    monster: () => $monster`sausage goblin`,
    forced: false,
    turnsUntil: kramcoTurnsUntilGuaranteed,
  },
];

function queuedFights(source: WandererSource): number {
  return source.queuedFights?.() ?? (source.turnsUntil() === undefined ? 0 : 1);
}

// Habitat monsters are injected into zones as if they're natural encounters afaik
export function auto_wandererFightsLeft(mon: Monster): number {
  const habitatFights =
    Bofa.habitatMonster() === mon ? Bofa.habitatFightsLeft() : 0;
  return wandererSources
    .filter((source) => source.monster() === mon)
    .reduce((total, source) => total + queuedFights(source), habitatFights);
}

export function auto_turnsUntilWandererFight(
  mon: Monster,
  forcedOnly: boolean,
): number | undefined {
  const turns = wandererSources
    .filter(
      (source) => (source.forced || !forcedOnly) && source.monster() === mon,
    )
    .map((source) => source.turnsUntil())
    .filter((turns) => turns !== undefined);
  return turns.length > 0 ? Math.min(...turns) : undefined;
}

function wanderersDueInTurns(
  turns: number,
  forcedOnly: boolean,
): WandererSource[] {
  return wandererSources.filter(
    (source) => (source.forced || !forcedOnly) && source.turnsUntil() === turns,
  );
}

export function nextWanderer(
  turns: number,
  forcedOnly: boolean,
): WandererSource | undefined {
  return wanderersDueInTurns(turns, forcedOnly)[0];
}

// The overdue fight will happen regardless, so this should be prioritized
// before it overwrites something else we wanted to burn delay with.
export function burnDelayWithClubEmIntoNextWeek(): boolean {
  if (!SealClubbingClub.isOverdueClubIntoNextWeek()) {
    return false;
  }

  const clubEmMonster: Monster = get("clubEmNextWeekMonster");
  const requiredZone: Location = auto_copyRequiredZone(clubEmMonster);
  let clubEmZone: Location;

  if (requiredZone !== $location.none && canAdventure(requiredZone)) {
    // the copy only counts here, so this fight is worth more than the delay we give up
    clubEmZone = requiredZone;
  } else {
    clubEmZone = solveFreeFightZone(clubEmMonster);
    if (clubEmZone === $location.none) {
      clubEmZone =
        isFreeMonster(clubEmMonster) && get("breathitinCharges") > 0
          ? solveIndoorDelayZone(clubEmMonster)
          : solveDelayZone(undefined, clubEmMonster);
    }
  }
  if (clubEmZone === $location.none) {
    // if the monster is inherently free and we have Breathitin charges, fight it in the Noob Cave since we can't avoid it
    // and we likely want to fight it. Noob Cave is available from turn 0 & is not outdoors so Breathitin won't trigger.
    clubEmZone = $location`Noob Cave`;
  }
  auto_log_info(
    `Fighting a ${clubEmMonster} in ${clubEmZone.toString()} to burn delay!`,
    "green",
  );
  set("tscend_nextEncounter", clubEmMonster.toString());
  if (autoAdv(clubEmZone)) {
    return true;
  }
  set("tscend_nextEncounter", "");
  return false;
}

export function auto_zoneCopyableMonsters(loc: Location): [Monster, number][] {
  return Object.entries(appearanceRates(loc))
    .map(([_k, _v]) => [Monster.get(_k), _v] as [Monster, number])
    .filter(([mon, rate]) => rate > 0 && mon.id > 0 && mon.copyable);
}
