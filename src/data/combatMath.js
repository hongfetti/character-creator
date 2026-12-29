function rollWeaponDamage(weapon)  {
    return (
        Math.floor(Math.random() * (weapon.maxDmg - weapon.minDmg + 1)) + weapon.minDmg
    )
}

export function calculateDamage(attacker, defender, weapon, ability) {
    const weaponRoll = rollWeaponDamage(weapon) * (ability.weaponRatio ?? 1)
    const statValue = attacker.stats[ability.scalingStat] ?? 0
    const scaledRaw = weaponRoll + statValue * (ability.scalingRatio ?? 0)

    const critChance = (attacker.stats.Finesse ?? 0) / 100
    const isCrit = ability.canCrit !== false && Math.random() < critChance
    const postCrit = isCrit ? scaledRaw * 1.5 : scaledRaw

    const mitigation =
        ability.dmgType === "Magic"
            ? defender.stats.MagicRes
            : defender.stats.Defense

    const finalDamage = Math.max(1, Math.round(postCrit - mitigation))

    return { damage: finalDamage, isCrit }
}

export function getManaGain(ability, isCrit) {
  if (!ability.cantrip && ability.manaCost !== 0) return 0
  return isCrit ? 2 : 1
}

export function isInRange(distance, range) {
  const parts = String(range ?? "1").split("-").map(Number)
  const [min, max] = parts.length === 2 ? parts : [1, parts[0]]
  return distance >= min && distance <= max
}