import * as abilities from "./abilities"
import beastformImg from "../assets/beastformExample.jpg"

export const beastForm = { 
        formName: "Beast Form",
        image: beastformImg,
        stats: {hp: 13, attack: 15, defense: 12, magic: 5, magicRes: 5, finesse: 10, speed: 10},
        feature: "Can shapeshift back to base form at any time, retaining any untaken actions",
        abilities: [abilities.slash, abilities.thornskin, abilities.unshift]
    }