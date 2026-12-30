/*
 * SF2e Modify - Mechanic v1.4.0
 * Foundry VTT 14 / SF2e (based on the 1.7.2 area calculation)
 * No persistent document writes, migrations, or system-file modifications.
 */
const ID = "sf2e-modify-mechanic";
const LEGACY_ID = "sf2e-big-boom-grenades";
const LEGACY_PATCHED = Symbol.for(LEGACY_ID + ".patched");
const PATCHED = Symbol.for(ID + ".patched");
const BURST = /@Template\[burst\|distance:(\d+)\]/;
const BURST_TRAIT = /^area-burst-(5|10|15|20|25)$/;

// Read earlier world flags as a fallback; never rewrite saved documents.
const modificationFlags = item => item.flags?.[ID] ?? item.flags?.world ?? {};

function matchingEffects(actor, weaponId) {
  return actor?.items?.filter(item =>
    item.type === "effect" &&
    modificationFlags(item).equipmentModification === "big-boom" &&
    modificationFlags(item).modifiedItemId === weaponId &&
    item.isExpired !== true &&
    item.system?.expired !== true
  ) ?? [];
}

function hasLegacyAreaRule(effect) {
  // The previous macro added native area/range alterations to Big Boom.
  // Leave such effects as they are so the two implementations cannot stack.
  return (effect.system?.rules ?? []).some(rule =>
    rule.key === "AdjustStrike" &&
    (rule.property === "range-increment" ||
      (rule.property === "weapon-traits" &&
        typeof rule.value === "string" && rule.value.startsWith("area-")))
  );
}

function effectiveRange(actor, weapon) {
  const range = Number(weapon.system?.range ||
    (weapon.actor ?? actor)?.getReach?.({ weapon }));
  return Number.isFinite(range) && range > 0 ? range : null;
}

// Temporary prepared data only. The callback is synchronous in SF2e 1.7.2.
function withTemporaryValue(object, key, value, callback) {
  const before = object[key];
  try {
    object[key] = value;
    return callback();
  } finally {
    object[key] = before;
  }
}

function patchPrototype(proto) {
  while (proto && !Object.hasOwn(proto, "prepareAreaAttack")) {
    proto = Object.getPrototypeOf(proto);
  }
  if (!proto || typeof proto.prepareAreaAttack !== "function") return false;
  if (proto[PATCHED]) return true;
  if (proto[LEGACY_PATCHED] || proto._bigBoomGrenadePatched) {
    console.warn(ID + " | Earlier Big Boom patch detected. Disable the old module and refresh Foundry.");
    return true;
  }

  const original = proto.prepareAreaAttack;
  proto.prepareAreaAttack = function (weapon, ...args) {
    const run = () => original.call(this, weapon, ...args);
    if (!weapon) return run();
    const effects = matchingEffects(this, weapon.id);
    if (!effects.length) return run();

    // The macro records the originating Mechanic's feat on the effect.
    // Older unflagged effects keep their original normal bonus.
    // Duplicate effects never stack; a boosted one takes precedence.
    const boosted = effects.some(e => modificationFlags(e).boostingTheBasics === true);
    const burstConeIncrease = boosted ? 10 : 5;
    const lineIncrease = boosted ? 20 : 10;

    // Grenades: identical technique to the confirmed working 1.0 release.
    if (weapon.baseType === "grenade") {
      const description = weapon.system?.description;
      const before = description?.value;
      if (typeof before !== "string") return run();
      const after = BURST.test(before)
        ? before.replace(BURST, (_, distance) =>
            `@Template[burst|distance:${Number(distance) + burstConeIncrease}]`)
        : before + ` @Template[burst|distance:${5 + burstConeIncrease}]`;
      return withTemporaryValue(description, "value", after, run);
    }

    // Temporary old effects are not migrated automatically.
    if (effects.some(hasLegacyAreaRule)) return run();

    const system = weapon.system;
    const traits = system?.traits?.value ?? [];
    const area = system?.traits?.config?.area;

    // Same precedence as the SF2e 1.7.2 prepareAreaAttack implementation.
    if (traits.includes("automatic")) {
      const range = effectiveRange(this, weapon);
      if (range === null) return run();
      const half = Math.floor(range / 2);
      const originalCone = Math.max(5, half - half % 5);
      const desiredCone = originalCone + burstConeIncrease;
      // Temporarily add twice the cone increase to the range, accounting
      // for the system's minimum 5ft Auto-Fire cone.
      const temporaryRange = Math.max(range + 2 * burstConeIncrease, desiredCone * 2);
      return withTemporaryValue(system, "range", temporaryRange, run);
    }

    if (!area) return run();

    if (area.type === "burst" && traits.some(t => BURST_TRAIT.test(t))) {
      const radius = Number(area.value || 5);
      if (![5, 10, 15, 20, 25].includes(radius)) return run();
      return withTemporaryValue(area, "value", radius + burstConeIncrease, run);
    }

    if ((area.type === "cone" && traits.includes("area-cone")) ||
        (area.type === "line" && traits.includes("area-line"))) {
      // An explicit prepared area value takes precedence over range.
      const length = Number(area.value || effectiveRange(this, weapon));
      if (!Number.isFinite(length) || length <= 0) return run();
      const increase = area.type === "line" ? lineIncrease : burstConeIncrease;
      return withTemporaryValue(area, "value", length + increase, run);
    }

    return run();
  };
  Object.defineProperty(proto, PATCHED, { value: true });
  console.info(ID + " | Area Fire / Auto-Fire patch installed (1.4.0).");
  return true;
}

function patchActor(actor) {
  if (!actor) return false;
  try {
    return patchPrototype(Object.getPrototypeOf(actor));
  } catch (error) {
    console.error(ID + " | Could not patch actor.", error);
    return false;
  }
}

function refreshActor(actor) {
  if (!actor?.items?.some(item =>
    item.type === "effect" &&
    modificationFlags(item).equipmentModification === "big-boom"
  )) return;
  try {
    actor.reset();
    if (actor.sheet?.rendered) actor.sheet.render(false);
  } catch (error) {
    console.warn(ID + " | Could not refresh actor; reopen/update the actor.",
      error);
  }
}

function installForActors(actors) {
  const unique = new Set(actors.filter(Boolean));
  for (const actor of unique) patchActor(actor);
  for (const actor of unique) refreshActor(actor);
}

function worldActors() {
  return Array.from(game.actors ?? []);
}

function sceneActors() {
  return Array.from(globalThis.canvas?.tokens?.placeables ?? [],
    token => token.actor);
}

Hooks.once("ready", () => {
  const supported = game.system.id === "sf2e" ||
    (game.system.id === "pf2e" && game.modules?.get("sf2e-anachronism")?.active);
  if (!supported) return;
  if (game.modules?.get(LEGACY_ID)?.active) {
    const message = "Disable the old SF2e Big Boom - Area Automation module and refresh Foundry before using SF2e Modify - Mechanic.";
    console.warn(ID + " | " + message);
    globalThis.ui?.notifications?.warn(message);
    return;
  }
  installForActors([...worldActors(), ...sceneActors()]);
  Hooks.on("canvasReady", () => installForActors(sceneActors()));
  Hooks.on("createActor", actor => {
    patchActor(actor);
    refreshActor(actor);
  });
  Hooks.on("createToken", token => {
    const actor = token.actor;
    patchActor(actor);
    refreshActor(actor);
  });
});
