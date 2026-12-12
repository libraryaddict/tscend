import {
  currentRound,
  equippedItem,
  handlingChoice,
  Item,
  itemAmount,
  lastChoice,
  Location,
  Monster,
  myFamiliar,
  myId,
  myLocation,
  myPath,
  myThrall,
  numericModifier,
  visitUrl,
} from "kolmafia";
import {
  $familiar,
  $item,
  $location,
  $locations,
  $modifier,
  $monster,
  $monsters,
  $path,
  $phylum,
  $skill,
  $slot,
  $thrall,
  get,
} from "libram";

import {
  BaseballDiamond,
  BCZ,
  Heartstone,
  SwordOfSwords,
} from "../../../types";
import { autoForceEquip$2, possessEquipment } from "../../auto_equipment";
import {
  banisherCombatAction$1,
  combat_status_check,
  combatStatusCanDiscardDrops,
} from "../../combat/auto_combat_util";
import { fightingDesiredTaskMonster } from "../../engine/engine";
import { handleChoiceAdv } from "../../executors/auto_choice_adv";
import { shouldMonodentTheAirship } from "../../quests/level_10";
import {
  auto_is_valid,
  auto_is_valid$2,
  auto_wantToBanish,
  auto_wantToFreeRun,
  freeRunCombatAction,
  handleTracker,
  isFreeMonster,
} from "../../utils/auto_util";

export function haveMonodent(): boolean {
  const dent: Item = $item`Monodent of the Sea`;
  return auto_is_valid(dent) && possessEquipment(dent);
}

export function waveTheZone(): boolean {
  if (!haveMonodent()) {
    return false;
  }
  //Already Summoned a Wave today
  if (get("_seadentWaveUsed")) {
    return false;
  }

  let waveTheZone: boolean = false;
  //Force the Monodent of the Sea when adventuring in a zone that we might want to Summon a Wave in
  //Get Fishy turns from free fights
  if (
    $locations`Shadow Rift (The Ancient Buried Pyramid), Shadow Rift (The Hidden City), Shadow Rift (The Misspelled Cemetary), Cyberzone 1, Cyberzone 2, Cyberzone 3`.includes(
      myLocation(),
    ) &&
    myPath() === $path`11,037 Leagues Under the Sea`
  ) {
    autoForceEquip$2($item`Monodent of the Sea`, true);
    waveTheZone = true;
  }
  //Get 30% more meat drop. Only useful if weapon slot has < 30% meat drop
  if (
    myLocation() === $location`The Themthar Hills` &&
    numericModifier(equippedItem($slot`weapon`), $modifier`Meat Drop`) < 30.0 &&
    !SwordOfSwords.wantToBladdermax()
  ) {
    autoForceEquip$2($item`Monodent of the Sea`, true);
    waveTheZone = true;
  }
  if (
    shouldMonodentTheAirship() &&
    myLocation() === $location`The Penultimate Fantasy Airship`
  ) {
    autoForceEquip$2($item`Monodent of the Sea`, true);
    waveTheZone = true;
  }
  if (waveTheZone) {
    // visitUrl, not useSkill: useSkill aborts on the choice.php redirect (#1566)
    const waveText = visitUrl(
      `runskillz.php?action=Skillz&whichskill=${$skill`Sea *dent: Summon a Wave`.id}&quantity=1&targetplayer=${myId()}&pwd`,
    );
    if (handlingChoice()) {
      handleChoiceAdv(lastChoice(), waveText);
    }
    handleTracker({
      tracker: "otherStuff",
      event: $item`Monodent of the Sea`,
      location: myLocation(),
      detail: "Summon a Wave",
    });
    return true;
  }
  return false;
}

export function talkToSomeFishReason(
  loc: Location,
  enemy: Monster,
): string | undefined {
  if (!isPotentialTalkToSomeFishTarget(loc, enemy)) {
    return undefined;
  }

  // If we're going to gaze, always talk
  if (BCZ.bczRefractedGaze(false, loc)) {
    return "planning to Refracted Gaze";
  }

  // If we're banishing
  if (auto_wantToBanish(enemy, loc)) {
    // Then replace if we can't banish
    return banisherCombatAction$1(enemy, loc, currentRound() > 0) === undefined
      ? "want to banish but have no banisher"
      : undefined;
  }

  // If we're free running
  if (auto_wantToFreeRun(enemy, loc)) {
    // Then replace if we can't freerun
    return freeRunCombatAction(enemy, loc, currentRound() > 0) === undefined
      ? "want to free run but have no free run"
      : undefined;
  }

  // The sword can't overwrite the drops of an uncopyable monster, but it can overwrite a fish's
  if (
    myFamiliar() === $familiar`Sword of S Words` &&
    SwordOfSwords.swordWantsToFish(loc, enemy)
  ) {
    return "Sword of Swords wants a fish";
  }

  // Baseball contains some logic here that we should consider moving, but regardless...
  return BaseballDiamond.baseballWantsFish(loc, enemy)
    ? "baseball diamond wants a fish"
    : undefined;
}

// If this target can be considered for 'talk to some fish'
export function isPotentialTalkToSomeFishTarget(
  loc: Location,
  enemy: Monster,
): boolean {
  // returns true if we want to cast Talk to Some Fish. Not intended to exhaustivly list all valid targets
  // also, this is not actually a free fight, but this is a safe listing of targets
  if (!haveMonodent()) {
    return false;
  }
  if (!auto_is_valid$2($skill`Sea *dent: Talk to Some Fish`)) {
    return false;
  }
  // don't try and use the skill if we have already turned them into some fish
  if (enemy === $monster`some fish`) {
    return false;
  }
  // some fish has no meat drop, so this doesn't take familiar meat modifiers into account
  if (loc === $location`The Fungus Plains`) {
    return false;
  }
  // Don't switch away from a sword target
  if (SwordOfSwords.swordFamiliarWantsMonsterDrops(enemy)) {
    return false;
  }
  // We don't want to replace the goat if we've just set it up
  if (
    loc !== $location`The Goatlet` &&
    enemy === $monster`dairy goat` &&
    Heartstone.heartstoneAimingForDairyGoat()
  ) {
    return false;
  }
  // We never replace these, we're doing oil peak!
  if ($monsters`oil slick, oil tycoon, oil baron, oil cartel`.includes(enemy)) {
    return false;
  }

  // We gain no progress if we replace them
  if (
    $locations`The Defiled Nook, The Defiled Cranny, The Defiled Niche, The Defiled Alcove, The Arid\, Extra-Dry Desert`.includes(
      loc,
    )
  ) {
    return false;
  }

  // need hippy / frat kills
  if (
    $locations`The Battlefield (Frat Uniform), The Battlefield (Hippy Uniform)`.includes(
      myLocation(),
    )
  ) {
    return false;
  }
  // need the choices
  if (loc === $location`The Haunted Bedroom`) {
    return false;
  }

  // don't avoid inherently free fights
  if (isFreeMonster(enemy, loc)) {
    return false;
  }

  // We progress faster if we fight the black monsters
  if (
    loc === $location`The Black Forest` &&
    $monsters`black adder, black friar, black magic woman, black panther, black widow`.includes(
      enemy,
    )
  ) {
    return false;
  }

  // If we're trying to get those blackberries
  if (
    enemy === $monster`blackberry bush` &&
    itemAmount($item`blackberry`) < 3 &&
    !possessEquipment($item`blackberry galoshes`) &&
    auto_is_valid($item`blackberry galoshes`)
  ) {
    return false;
  }

  // Avoid when we're trying to kill rats for free
  if (
    myThrall() === $thrall`Vermincelli` &&
    myThrall().level >= 11 &&
    enemy.attributes.split(" ").includes("RAT") &&
    get("_legendaryVermincelliFreeRats") <
      (isFreeMonster($monster`some fish`) && enemy === $monster`tomb rat`
        ? 3
        : 11)
  ) {
    return false;
  }

  // If a task explicitly registered this monster as a desired target
  if (
    fightingDesiredTaskMonster(enemy) &&
    !BCZ.bczRefractedGaze(false, myLocation())
  ) {
    return false;
  }
  //This is called in stage2 and _chainedPurpleCandleMonster is set in stage 4 so this should only ever show up on the purple candled enemy
  if (get("_chainedPurpleCandleMonster") === enemy) {
    return false;
  }

  // If we did something to the monster and we don't want to undo it
  if (combat_status_check("refractedgazed") || !combatStatusCanDiscardDrops()) {
    return false;
  }

  //bcz has great synergy with talk to some fish to get all the drops in a zone
  if (BCZ.bczRefractedGaze() && BCZ.BCZEquipped()) {
    return true;
  }

  // We gain progress by fighting them
  if (loc === $location`A-Boo Peak` && enemy.phylum === $phylum`Undead`) {
    return false;
  }

  return true;
}

export function throwLightningRemaining(): number {
  if (
    !haveMonodent() ||
    !auto_is_valid$2($skill`Sea *dent: Throw a Lightning Bolt`)
  ) {
    return 0;
  }

  return 11 - get("_seadentLightningUsed");
}
