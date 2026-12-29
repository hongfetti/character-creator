export const ACT_1_NODES = [
  { node: 1, type: "combat", tier: "easy", enemies: ["trainingDummy"] },
  { node: 2, type: "combat", tier: "hard", enemies: ["trainingDummy", "skirmisher"] },
  { node: 3, type: "abilityUnlock" },
  { node: 4, type: "combat", tier: "easy", enemies: ["skirmisher"] },
  { node: 5, type: "elite", grantsRecruit: true, enemies: ["eliteDummy", "trainingDummy"] },
  { node: 6, type: "combat", tier: "easy", enemies: ["trainingDummy", "trainingDummy"] },
  { node: 7, type: "rest" },
  { node: 8, type: "combat", tier: "hard", enemies: ["skirmisher", "skirmisher"] },
  { node: 9, type: "rest" },
  { node: 10, type: "boss", enemies: ["act1Boss", "skirmisher"] },
]
