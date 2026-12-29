import * as weapons from "./weapons"
import * as abilities from "./abilities"
import * as forms from "./forms"
import druidImg from "../assets/druidExample.jpg"
import rangerImg from "../assets/rangerExample.jpg"
import warriorImg from "../assets/warriorExample.jpg"
import rogueImg from "../assets/rogueExample.jpg"
import mysticImg from "../assets/mysticExample.jpg"
import discipleImg from "../assets/discipleExample.jpg"
import lancerImg from "../assets/lancerExample.jpg"

export const druid = {
    characterName: "Druid",
    image: druidImg,
    starterWeapon: weapons.starterMace,
    usableWeapons: [weapons.type.staff, weapons.type.mace],
    feature: "Allows the druid to shapeshift into various forms once per battle, gaining new abilities",
    stats: {Hp: 10, Attack: 10, Defense: 10, Magic: 15, MagicRes: 10, Finesse: 7, Speed: 8},
    abilities: [abilities.mend, abilities.moonblast],
    form: {beastForm: forms.beastForm},
    maxMana: 4,
}

export const ranger = {
    characterName: "Ranger",
    image: rangerImg,
    starterWeapon: weapons.starterBow,
    usableWeapons: [weapons.type.bow, weapons.type.gun],
    feature: "Allies (self included) deal increased damage to the unit most recently damaged by this unit",
    stats: {Hp: 10, Strength: 5, Defense: 10, Magic: 5, MagicRes: 10, Finesse: 15, Speed: 15},
    abilities: [abilities.shoot, abilities.ankleShot],
}

export const warrior = {
    characterName: "Warrior",
    image: warriorImg,
    starterWeapon: weapons.starterSwordShield,
    usableWeapons: [weapons.type.oneHandSword, weapons.type.twoHandSword, weapons.type.shield, weapons.type.oneHandAxe, weapons.type.twoHandAxe],
    feature: "TBD",
    stats: {Hp: 15, Strength: 15, Defense: 15, Magic: 5, MagicRes: 5, Finesse: 5, Speed: 5},
    abilities: [abilities.strike, abilities.intimidate],
}

export const rogue = {
    characterName: "Rogue",
    image: rogueImg,
    starterWeapon: weapons.starterDagger,
    usableWeapons: [weapons.type.dagger, weapons.type.oneHandSword],
    feature: "Can equip a second weapon in the offhand to dual wield. Starts with 2 weapons",
    stats: {Hp: 10, Strength: 5, Defense: 5, Magic: 10, MagicRes: 5, Finesse: 20, Speed: 15},
    abilities: [abilities.shank, abilities.poisonDart],
    offhandRatio: 0.5,
}

export const mystic = {
    characterName: "Mystic",
    image: mysticImg,
    starterWeapon: weapons.starterStaff,
    usableWeapons: [weapons.type.staff, weapons.type.dagger, weapons.type.oneHandSword, weapons.type.tome, weapons.type.wand],
    feature: "TBD",
    stats: {Hp: 10, Strength: 5, Defense: 5, Magic: 20, MagicRes: 15, Finesse: 5, Speed: 10},
    abilities: [abilities.channelWeapon, abilities.arcaneMissile],
    maxMana: 6,
}

export const disciple = {
    characterName: "Disciple",
    image: discipleImg,
    starterWeapon: weapons.starterStaff,
    usableWeapons: [weapons.type.mace, weapons.type.dagger, weapons.type.staff, weapons.type.tome, weapons.type.wand],
    feature: "TBD",
    stats: {Hp: 10, Strength: 5, Defense: 10, Magic: 15, MagicRes: 15, Finesse: 8, Speed: 7},
    abilities: [abilities.channelWeapon, abilities.mend],
    maxMana: 5,
}

export const lancer = {
    characterName: "Lancer",
    image: lancerImg,
    starterWeapon: weapons.starterSpear,
    usableWeapons: [weapons.type.spear, weapons.type.polearm],
    feature: "TBD",
    stats: {Hp: 12, Strength: 12, Defense: 12, Magic: 5, MagicRes: 7, Finesse: 10, Speed: 12},
    abilities: [abilities.lacerate, abilities.charge]
}