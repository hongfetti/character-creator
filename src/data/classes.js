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
    stats: {hp: 10, attack: 10, defense: 10, magic: 15, magicRes: 10, finesse: 7, speed: 8},
    abilities: [abilities.mend, abilities.moonblast, abilities.shapeshiftBeast],
    form: {beastForm: forms.beastForm}
}

export const ranger = {
    characterName: "Ranger",
    image: rangerImg,
    starterWeapon: weapons.starterBow,
    usableWeapons: [weapons.type.bow, weapons.type.gun],
    feature: "Allies (self included) deal increased damage to the unit most recently damaged by this unit",
    stats: {hp: 10, attack: 5, defense: 10, magic: 5, magicRes: 10, finesse: 15, speed: 15},
    abilities: [abilities.shoot, abilities.ankleShot]
}

export const warrior = {
    characterName: "Warrior",
    image: warriorImg,
    starterWeapon: weapons.starterSwordShield,
    usableWeapons: [weapons.type.oneHandSword, weapons.type.twoHandSword, weapons.type.shield, weapons.type.oneHandAxe, weapons.type.twoHandAxe],
    feature: "TBD",
    stats: {hp: 15, attack: 15, defense: 15, magic: 5, magicRes: 5, finesse: 5, speed: 5},
    abilities: [abilities.strike, abilities.intimidate]
}

export const rogue = {
    characterName: "Rogue",
    image: rogueImg,
    starterWeapon: weapons.starterDagger,
    usableWeapons: [weapons.type.dagger, weapons.type.oneHandSword],
    feature: "Can equip a second weapon in the offhand to dual wield. Starts with 2 weapons",
    stats: {hp: 5, attack: 10, defense: 5, magic: 10, magicRes: 5, finesse: 20, speed: 15},
    abilities: [abilities.shank, abilities.lacerate]
}

export const mystic = {
    characterName: "Mystic",
    image: mysticImg,
    starterWeapon: weapons.starterStaff,
    usableWeapons: [weapons.type.staff, weapons.type.dagger, weapons.type.oneHandSword, weapons.type.tome, weapons.type.wand],
    feature: "TBD",
    stats: {hp: 10, attack: 5, defense: 5, magic: 20, magicRes: 15, finesse: 5, speed: 10},
    abilities: [abilities.channelWeapon, abilities.arcaneMissile]
}

export const disciple = {
    characterName: "Disciple",
    image: discipleImg,
    starterWeapon: weapons.starterStaff,
    usableWeapons: [weapons.type.mace, weapons.type.dagger, weapons.type.staff, weapons.type.tome, weapons.type.wand],
    feature: "TBD",
    stats: {hp: 10, attack: 5, defense: 10, magic: 15, magicRes: 15, finesse: 8, speed: 7},
    abilities: [abilities.channelWeapon, abilities.arcaneMissile]
}

export const lancer = {
    characterName: "Lancer",
    image: lancerImg,
    starterWeapon: weapons.starterSpear,
    usableWeapons: [weapons.type.spear, weapons.type.polearm],
    feature: "TBD",
    stats: {hp: 12, attack: 12, defense: 12, magic: 5, magicRes: 7, finesse: 10, speed: 12},
    abilities: [abilities.slash, abilities.charge]
}