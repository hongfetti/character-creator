export const ENEMIES = {
  trainingDummy: {
    name: "Training Dummy",
    stats: {
      Hp: 30,
      Strength: 6,
      Defense: 3,
      Magic: 4,
      MagicRes: 3,
      Finesse: 5,
      Speed: 5,
    },
    moveRange: 1,
    weapon: { minDmg: 4, maxDmg: 6 },
    ability: {
      name: "Bash",
      dmgType: "Physical",
      scalingStat: "Strength",
      scalingRatio: 0.25,
    },
  },
  skirmisher: {
    name: "Skirmisher",
    stats: {
      Hp: 22,
      Strength: 5,
      Defense: 2,
      Magic: 3,
      MagicRes: 2,
      Finesse: 10,
      Speed: 8,
    },
    moveRange: 2,
    weapon: { minDmg: 4, maxDmg: 6 },
    ability: {
      name: "Quick Slash",
      dmgType: "Physical",
      scalingStat: "Finesse",
      scalingRatio: 0.25,
    },
  },
  eliteDummy: {
    name: "Armored Brute",
    stats: {
      Hp: 45,
      Strength: 8,
      Defense: 5,
      Magic: 4,
      MagicRes: 4,
      Finesse: 6,
      Speed: 5,
    },
    moveRange: 1,
    weapon: { minDmg: 5, maxDmg: 8 },
    ability: {
      name: "Heavy Smash",
      dmgType: "Physical",
      scalingStat: "Strength",
      scalingRatio: 0.3,
    },
  },
  act1Boss: {
    name: "Warden Captain",
    stats: {
      Hp: 60,
      Strength: 9,
      Defense: 5,
      Magic: 6,
      MagicRes: 5,
      Finesse: 8,
      Speed: 6,
    },
    moveRange: 2,
    weapon: { minDmg: 6, maxDmg: 9 },
    ability: {
      name: "Cleave",
      dmgType: "Physical",
      scalingStat: "Strength",
      scalingRatio: 0.35,
    },
  },
}

const SPAWN_COLS = [2, 1, 3, 0, 4]

export function spawnEnemies(enemyKeys) {
  return enemyKeys.map((key, index) => {
    const template = ENEMIES[key]
    return {
      ...template,
      id: `${key}-${index}`,
      row: 0,
      col: SPAWN_COLS[index % SPAWN_COLS.length],
      currentHp: template.stats.Hp,
      stats: { ...template.stats },
      weapon: { ...template.weapon },
      ability: { ...template.ability },
      debuffs: [],
    }
  })
}
