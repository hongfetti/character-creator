export const mend = {
    name: "Mend",
    description: "Heal target for a small amount",
    category: "Support",
    targetType: "Ally",
    range: "4",
    manaCost: 1,
    baseHeal: 3,
    scalingStat: "Magic",
    scalingRatio: 0.25,
}

export const shapeshiftBeast = {
    name: "Shapeshift: Beast",
    description: "Shapeshift into beast form, gaining new abilities and stats",
    category: "Support",
}

export const unshift = {
    name: "Unshift",
    description: "Shapeshift back to base form",
    category: "Support",
}

export const moonblast = {
    name: "Moonblast",
    description: "Channel the power of the moon to blast target",
    category: "Attack",
    range: "4",
    dmgType:"Magic",
    scalingStat: "Magic",
    scalingRatio: 0.25,
    manaCost: 0,
    cantrip: true,
}

export const slash = {
    name: "Slash",
    description: "Slashes target enemy",
    category: "Attack",
    range: "1",
    dmgType: "Physical",
    scalingStat: "Strength",
    scalingRatio: 0.25,
}

export const thornskin = {
    name: "Thornskin",
    description: "User covers itself in thorns, increasing defense and damaging enemies on hit",
    category: "Support",
    dmgType:"Magic",
    duration: 3,
    manaCost: 1,
    scalingStat: "Magic",
    scalingRatio: 0.25,
    reflectRatio: 0.25,
    statBonuses: { Defense: 1 },
}

export const shoot = {
    name: "Shoot",
    description: "Shoots target with Bow/Gun",
    category: "Attack",
    range: "2-4",
    dmgType: "Physical",
    scalingStat: "Finesse",
    scalingRatio: 0.25,
}

export const ankleShot = {
    name: "Ankle Shot",
    description: "Shoots target in the ankles, slowing their movement speed",
    category: "Attack",
    range: "2-4",
    dmgType: "Physical",
    scalingStat: "Finesse",
    scalingRatio: 0.25,
    duration: 1,
    movePenalty: 1,
}

export const strike = {
    name: "Strike",
    description: "Strike the target with equipped weapon",
    category: "Attack",
    range: "1",
    dmgType: "Physical",
    scalingStat: "Strength",
    scalingRatio: 0.25,
}

export const intimidate = {
    name: "Intimidate",
    description: "Intimidate the target, reducing damage dealt by them",
    category: "Support",
    range: "1-4",
    duration: 2,
    damagePenalty: 0.25,
}

export const shank = {
    name: "Shank",
    description: "Stabs the target",
    category: "Attack",
    range: "1",
    dmgType: "Physical",
    scalingStat: "Finesse",
    scalingRatio: 0.25,
}

export const lacerate = {
    name: "Lacerate",
    description: "Lacerate an enemy, dealing damage and causing them to bleed",
    category: "Attack",
    range: "1",
    dmgType: "Physical",
    scalingStat: "Strength",
    scalingRatio: 0.25,
    weaponRatio: 0.85,
    duration: 3,
    dotRatio: 0.24,
    dotKind: "Bleed",
}

export const channelWeapon = {
    name: "Channel Weapon",
    description: "Deals weapon dmg, attribute matches equipped weapon's attribute",
    category: "Attack",
    range: "1-4",
    dmgType:"Magic",
    scalingStat: "Magic",
    scalingRatio: 0.25,
    manaCost: 0,
    cantrip: true,
}

export const arcaneMissile = {
    name: "Arcane Missile",
    description: "Fires one bolt of arcane damage. number of bolts increases with spell level",
    category: "Attack",
    range: "1-4",
    dmgType:"Magic",
    scalingStat: "Magic",
    scalingRatio: 0.25,
    manaCost: 1,
}

export const charge = {
    name: "Charge",
    description: "Charges forward to attack an enemy",
    category: "Attack",
    range: "2-3",
    dmgType: "Physical",
    scalingStat: "Strength",
    weaponRatio: 1.25,
    scalingRatio: 0.25,
    dashToTarget: true,
}

export const poisonDart = {
  name: "Poison Dart",
  description: "Fires a venomous dart, dealing poison damage over 2 turns",
  category: "Attack",
  range: "2-3",
  dmgType: "Physical",
  scalingStat: "Finesse",
  scalingRatio: 0.25,
  weaponRatio: 0,
  duration: 2,
  dotRatio: 0.4,
  dotKind: "Poison",
}