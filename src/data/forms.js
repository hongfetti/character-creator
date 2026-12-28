import * as abilities from "./abilities"
import beastformImg from "../assets/beastformExample.jpg"

export const beastForm = { 
        formName: "Beast Form",
        image: beastformImg,
        stats: {Hp: 13, Attack: 15, Defense: 12, Magic: 5, MagicRes: 5, Finesse: 10, Speed: 10},
        feature: "Can shapeshift back to base form at any time, retaining any untaken actions",
        abilities: [abilities.slash, abilities.thornskin, abilities.unshift]
    }