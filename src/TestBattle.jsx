import { useState } from "react"
import { calculateDamage, getManaGain, isInRange } from "../src/data/combatMath"
import { spawnEnemies } from "../src/data/enemies"



const BOARD_SIZE = 5
const MOVE_RANGE = 1
const TILES = Array.from({ length: BOARD_SIZE * BOARD_SIZE }, (_, i) => ({
  row: Math.floor(i / BOARD_SIZE),
  col: i % BOARD_SIZE,
}))

function createInitialPlayer(selectedClass) { 
  return {
    row: 4,
    col: 2,
    currentHp: selectedClass.stats.Hp,
    currentMana: selectedClass.maxMana ?? 0,
    hasMoved: false,
    hasActed: false,
    activeForm: null,
    hasShifted: false,
    buffs: [],
  }
}

export default function TestBattle({ 
    selectedClass, 
    onBack,
    enemyKeys = [currentNode.enemies],
    nodeLabel = "Test Skirmish",
    initialHp,
    onVictory,
   }) {
  const [playerUnit, setPlayerUnit] = useState(() => ({ 
    ...createInitialPlayer(selectedClass), 
    currentHp: initialHp ?? selectedClass.stats.Hp,
  }))



  const [enemies, setEnemies] = useState(() => spawnEnemies(enemyKeys))

  
  const allEnemiesDefeated = enemies.every((unit) => unit.currentHp <=0)
  const allAlliesDefeated = [playerUnit].every((unit) => unit.currentHp <=0)
  const battleOutcome = allEnemiesDefeated?"Victory":allAlliesDefeated?"Defeat":null
  
  const [inspectedUnit, setInspectedUnit] = useState(null)
  const [selectedAbility, setSelectedAbility] = useState(null)
  const [combatLog, setCombatLog] = useState([])
  const [showLog, setShowLog] = useState(false)
  const activeSheet = selectedClass.form?.[playerUnit.activeForm] || selectedClass
  const activeStats = {
    ...selectedClass.stats,
    ...activeSheet.stats,
  }
  const effectiveStats = Object.fromEntries(
    Object.entries(activeStats).map(([statName, baseValue]) => {
      const buffBonus = playerUnit.buffs.reduce(
        (sum, buff) => sum + (buff.statBonuses?.[statName] ?? 0),
        0
      )
      return [statName, baseValue + buffBonus]
    })
  )
  const inspectedDetails = 
    inspectedUnit?.kind === "player"
      ? {
        kind: "player",
        name: selectedClass.characterName,
        currentHp: playerUnit.currentHp,
        maxHp: activeStats.Hp,
        abilities: activeSheet.abilities,
        statuses: [
          ...(playerUnit.buffs ?? []).map((s) => ({ ...s, kind: "buff"})),
          ...(playerUnit.debuffs ?? []).map((s) => ({ ...s, kind: "debuff" }))
        ],
      }
    : inspectedUnit?.kind === "enemy"
      ? (() => {
        // Re-find by id so defeated enemies return null instead of stale data
          const enemy = enemies.find(
            (e) => e.id === inspectedUnit.id && e.currentHp > 0
          )
          return enemy
            ? {
              kind: "enemy",
              unit: enemy,
              name: enemy.name,
              currentHp: enemy.currentHp,
              maxHp: enemy.stats.Hp,
              abilities: [],
              statuses: [
                ...(enemy.buffs ?? []).map((s) => ({ ...s, kind: "buff"})),
                ...(enemy.debuffs ?? []).map((s) => ({ ...s, kind: "debuff" }))
              ],
            }
          : null
          })()
        : null  
      

  function addLog(entry) {
    setCombatLog((prev) => [entry, ...prev].slice(0, 10))
  }

  function handleUseAbility(ability) {
    if (battleOutcome) return
    if (playerUnit.hasActed || allEnemiesDefeated) return

    const cost = ability.manaCost ?? 0
    const hpCost = ability.hpCost ?? 0
    if (selectedClass.maxMana && playerUnit.currentMana < cost) {
        addLog(`Not enough mana for ${ability.name}.`)
        return
    }

    if (hpCost > 0 && playerUnit.currentHp <= hpCost) {
        addLog(`Not enough Hp for ${ability.name}.`)
        return
    }

    if (ability.category === "Support" && !ability.range) {
      const nextBuffs = ability.duration 
          ? [ 
             ...playerUnit.buffs.filter((b) => b.name !== ability.name),
            {
              name: ability.name,
              turnsRemaining: ability.duration,
              dmgType: ability.dmgType,
              scalingStat: ability.scalingStat,
              scalingRatio: ability.scalingRatio,
              reflectRatio: ability.reflectRatio,
              statBonuses: ability.statBonuses,
            },
        ]
      :playerUnit.buffs

      setPlayerUnit((prev) => ({
        ...prev,
        currentMana: prev.currentMana - cost,
        currentHp: prev.currentHp - hpCost,
        buffs: nextBuffs,
        hasActed: true,
      }))
      setSelectedAbility(null)
      addLog(`${selectedClass.characterName} used ${ability.name}.`)
      return

    }
    // If an enemy is inspected and in range, fire offensive/debuff abilities immediately
    if (inspectedDetails?.kind === "enemy" && ability.targetType !== "Ally") {
      const target = inspectedDetails.unit
      const dist =
        Math.abs(target.row - playerUnit.row) +
        Math.abs(target.col - playerUnit.col)
      if (!isInRange(dist, ability.range)) {
        addLog(`${target.name} is out of range for ${ability.name}.`)
        return
      }
      executeAbility(ability, target)
      return
    }
    // If the player is inspected, cast targeted ally spells (like Mend) right onto them
    if (inspectedDetails?.kind === "player" && ability.targetType === "Ally") {
      executeAbility(ability, {
        ...playerUnit,
        name: selectedClass.characterName,
      })
      return
    }
    // Fallback when no matching unit is inspected: arm the ability for tile-click aiming
    setSelectedAbility(selectedAbility === ability ? null : ability)
  }

    // Executes any targeted ability (ally heal/buff or enemy attack/debuff) from the active unit
  function executeAbility(ability, target) {
    const distance =
      Math.abs(target.row - playerUnit.row) +
      Math.abs(target.col - playerUnit.col)

    // Ally branch: distance 0 allows self-casting without failing range checks
    if (ability.targetType === "Ally") {
      if (distance !== 0 && !isInRange(distance, ability.range)) return

      const statBonus =
        (effectiveStats[ability.scalingStat] ?? 0) * (ability.scalingRatio ?? 0)
      const healAmount = Math.max(
        1,
        Math.round((ability.baseHeal ?? 0) + statBonus)
      )
      const cost = ability.manaCost ?? 0
      const hpCost = ability.hpCost ?? 0

      // Compute raw post-heal HP first so any overflow above max HP is tracked cleanly
      const hpAfterCost = playerUnit.currentHp - hpCost
      const rawNextHp = hpAfterCost + healAmount
      const nextHp = Math.min(activeStats.Hp, rawNextHp)
      const overheal = Math.max(0, rawNextHp - activeStats.Hp)
      const overhealSuffix = overheal > 0 ? ` (${overheal} overhealed)` : ""

      setPlayerUnit((prev) => ({
        ...prev,
        currentHp: nextHp,
        currentMana: prev.currentMana - cost,
        hasActed: true,
      }))
      setSelectedAbility(null)
      addLog(
        distance === 0
          ? `${selectedClass.characterName} healed themselves for ${healAmount} HP with ${ability.name}${overhealSuffix}.`
          : `${selectedClass.characterName} healed ${target.name} for ${healAmount} HP with ${ability.name}${overhealSuffix}.`
      )
      return
    }

    // Enemy branch: attacks, debuffs, DoTs, dual-wield offhand swings, and Charge dashes
    if (!isInRange(distance, ability.range)) return

    const avgWeapon =
      (selectedClass.starterWeapon.minDmg +
        selectedClass.starterWeapon.maxDmg) /
      2
    const statBonus =
      (effectiveStats[ability.scalingStat] ?? 0) * (ability.scalingRatio ?? 0)
    const dotDamage = ability.dotRatio
      ? Math.max(1, Math.round((avgWeapon + statBonus) * ability.dotRatio))
      : 0

    const nextDebuffs = ability.duration
      ? [
          ...target.debuffs.filter((d) => d.name !== ability.name),
          {
            name: ability.name,
            turnsRemaining: ability.duration,
            movePenalty: ability.movePenalty ?? 0,
            damagePenalty: ability.damagePenalty ?? 0,
            dotDamage,
            dmgType: ability.dmgType ?? null,
          },
        ]
      : target.debuffs

    const { damage, isCrit } =
      ability.category === "Attack" && ability.weaponRatio !== 0
        ? calculateDamage(
            { ...playerUnit, stats: effectiveStats },
            target,
            selectedClass.starterWeapon,
            ability
          )
        : { damage: 0, isCrit: false }

    const canDualWield =
      Boolean(selectedClass.offhandRatio) &&
      ability.category === "Attack" &&
      ability.weaponRatio !== 0 &&
      ability.range === "1"
    const offhand = canDualWield
      ? calculateDamage(
          { ...playerUnit, stats: effectiveStats },
          target,
          selectedClass.starterWeapon,
          {
            ...ability,
            canCrit: false,
            weaponRatio:
              (ability.weaponRatio ?? 1) * selectedClass.offhandRatio,
          }
        )
      : { damage: 0, isCrit: false }

    const totalDamage = damage + offhand.damage
    const cost = ability.manaCost ?? 0
    const hpCost = ability.hpCost ?? 0
    const gain = getManaGain(ability, isCrit)

    // Steps one tile back from target along the larger axis when dashToTarget is set
    let nextRow = playerUnit.row
    let nextCol = playerUnit.col
    if (ability.dashToTarget) {
      const rowDiff = playerUnit.row - target.row
      const colDiff = playerUnit.col - target.col

      if (Math.abs(rowDiff) >= Math.abs(colDiff)) {
        nextRow = target.row + Math.sign(rowDiff)
      } else {
        nextCol = target.col + Math.sign(colDiff)
      }
    }

    setEnemies((prev) =>
      prev.map((enemy) =>
        enemy.id === target.id
          ? {
              ...enemy,
              currentHp: Math.max(0, enemy.currentHp - totalDamage),
              debuffs: nextDebuffs,
            }
          : enemy
      )
    )

    setPlayerUnit((prev) => ({
      ...prev,
      row: nextRow,
      col: nextCol,
      currentMana: Math.min(
        selectedClass.maxMana ?? 0,
        prev.currentMana - cost + gain
      ),
      currentHp: prev.currentHp - hpCost,
      hasActed: true,
    }))

    setSelectedAbility(null)
    setPendingAction(null)

    if (ability.category !== "Attack" || ability.weaponRatio === 0) {
      addLog(
        `${selectedClass.characterName} used ${ability.name} on ${target.name}.`
      )
    } else if (isCrit) {
      addLog(
        `${selectedClass.characterName} dealt ${damage} damage to ${target.name}. It was a Critical Hit!`
      )
    } else {
      addLog(
        `${selectedClass.characterName} dealt ${damage} damage to ${target.name}.`
      )
    }
    if (canDualWield) {
      addLog(
        `${selectedClass.characterName}'s offhand dealt ${offhand.damage} damage.`
      )
    }
  }

  function handleTileClick(row, col) {
    if (battleOutcome) return
    const distance =
      Math.abs(row - playerUnit.row) + Math.abs(col - playerUnit.col)

    const clickedEnemy = enemies.find(
      (enemy) => enemy.currentHp > 0 && enemy.row === row && enemy.col === col
    )
    const isPlayerTile = playerUnit.row === row && playerUnit.col === col

    // Ability-first targeting: executes right away on the clicked ally or enemy
    if (selectedAbility && selectedAbility.targetType === "Ally" && isPlayerTile) {
      executeAbility(selectedAbility, {
        ...playerUnit,
        name: selectedClass.characterName,
      })
      return
    }

    if (selectedAbility && selectedAbility.targetType !== "Ally" && clickedEnemy) {
      executeAbility(selectedAbility, clickedEnemy)
      return
    }

    // Target-first inspection: toggle same unit off, or switch directly to another unit
    if (!selectedAbility && clickedEnemy) {
      setInspectedUnit((prev) =>
        prev?.kind === "enemy" && prev.id === clickedEnemy.id
          ? null
          : { kind: "enemy", id: clickedEnemy.id }
      )
      return
    }

    if (!selectedAbility && isPlayerTile) {
      setInspectedUnit((prev) =>
        prev?.kind === "player" ? null : { kind: "player" }
      )
      return
    }

    // Clicking an empty tile closes the open inspect card before movement runs
    if (!selectedAbility) {
      setInspectedUnit(null)
    }

    if (
      !selectedAbility &&
      !playerUnit.hasMoved &&
      distance > 0 &&
      distance <= MOVE_RANGE &&
      !clickedEnemy
    ) {
      setPlayerUnit((prev) => ({
        ...prev,
        row,
        col,
        hasMoved: true,
      }))
    }
  }

   function handleEndTurn() {
    if (battleOutcome) return

    let currentPlayerHp = playerUnit.currentHp
    const occupied = new Set([`${playerUnit.row},${playerUnit.col}`])
    const nextEnemies = []

    for (const enemy of enemies) {
      if (enemy.currentHp <= 0) {
        nextEnemies.push(enemy)
        continue
      }

      const dotTotal = enemy.debuffs.reduce(
        (sum, d) => sum + (d.dotDamage ?? 0),
        0
      )
      let nextHp = Math.max(0, enemy.currentHp - dotTotal)
      if (dotTotal > 0) {
        addLog(`${enemy.name} took ${dotTotal} damage`)
      }

      let nextRow = enemy.row
      let nextCol = enemy.col

      if (nextHp > 0) {
        const movePenalty = enemy.debuffs.reduce(
          (sum, d) => sum + (d.movePenalty ?? 0),
          0
        )
        const enemyMoveRange = Math.max(0, (enemy.moveRange ?? 1) - movePenalty)

        for (let step = 0; step < enemyMoveRange; step++) {
          const rowDiff = playerUnit.row - nextRow
          const colDiff = playerUnit.col - nextCol
          if (Math.abs(rowDiff) + Math.abs(colDiff) <= 1) break

          const stepRow =
            Math.abs(rowDiff) >= Math.abs(colDiff)
              ? nextRow + Math.sign(rowDiff)
              : nextRow
          const stepCol =
            Math.abs(rowDiff) >= Math.abs(colDiff)
              ? nextCol
              : nextCol + Math.sign(colDiff)

          if (occupied.has(`${stepRow},${stepCol}`)) break
          nextRow = stepRow
          nextCol = stepCol
        }

        occupied.add(`${nextRow},${nextCol}`)

        const newDist =
          Math.abs(nextRow - playerUnit.row) + Math.abs(nextCol - playerUnit.col)

        if (newDist === 1 && currentPlayerHp > 0) {
          const { damage: rawDamage, isCrit } = calculateDamage(
            enemy,
            { ...playerUnit, stats: effectiveStats },
            enemy.weapon,
            enemy.ability
          )
          const damagePenalty = Math.min(
            0.5,
            enemy.debuffs.reduce((sum, d) => sum + (d.damagePenalty ?? 0), 0)
          )
          const damage = Math.max(1, Math.round(rawDamage * (1 - damagePenalty)))
          currentPlayerHp = Math.max(0, currentPlayerHp - damage)

          if (isCrit) {
            addLog(`${enemy.name} dealt ${damage} damage to ${selectedClass.characterName}. It was a Critical Hit!`)
          } else {
            addLog(`${enemy.name} dealt ${damage} damage to ${selectedClass.characterName}.`)
          }

          const thorns = playerUnit.buffs.find((b) => b.name === "Thornskin")
          if (thorns) {
            const resist =
              thorns.dmgType === "Magic"
                ? enemy.stats.MagicRes
                : enemy.stats.Defense
            const statBonus =
              (effectiveStats[thorns.scalingStat] ?? 0) * (thorns.scalingRatio ?? 0)
            const rawReflect = damage * (thorns.reflectRatio ?? 0) + statBonus
            const reflectDmg = Math.max(1, Math.round(rawReflect - resist))
            nextHp = Math.max(0, nextHp - reflectDmg)
            addLog(`${enemy.name} took ${reflectDmg} thorns damage from ${thorns.name}.`)
          }
        }
      }

      const nextDebuffs = enemy.debuffs
        .map((d) => ({ ...d, turnsRemaining: d.turnsRemaining - 1 }))
        .filter((d) => d.turnsRemaining > 0)

      nextEnemies.push({
        ...enemy,
        row: nextRow,
        col: nextCol,
        currentHp: nextHp,
        debuffs: nextDebuffs,
      })
    }

    setSelectedAbility(null)
    setEnemies(nextEnemies)
    setPlayerUnit((prev) => ({
      ...prev,
      currentHp: currentPlayerHp,
      hasMoved: false,
      hasActed: false,
      hasShifted: false,
      buffs: prev.buffs
        .map((b) => ({ ...b, turnsRemaining: b.turnsRemaining - 1 }))
        .filter((b) => b.turnsRemaining > 0),
    }))
  }

  function handleRestart() {
    setPlayerUnit(createInitialPlayer(selectedClass))
    setEnemies(spawnEnemies(enemyKeys))
    setSelectedAbility(null)
    setCombatLog([])
  }

  return (
    <main>
      <h2>Test Skirmish - {selectedClass.characterName}</h2>
      <h3>{nodeLabel}</h3>
      
      {battleOutcome && (
        <div>
          <p>{battleOutcome === "Victory" ? "Victory!" : "Defeat.."}</p>
          {battleOutcome === "Victory" && onVictory && (
            <button
              type="button"
              onClick={() => {
                const baseRatio = playerUnit.currentHp / activeStats.Hp
                const normalizedHp = Math.min(
                  selectedClass.stats.Hp,
                  Math.max(1, Math.round(baseRatio * selectedClass.stats.Hp))
                )
                onVictory(normalizedHp)
              }}
            >
              Continue
            </button>
          )}
          <button type="button" onClick={handleRestart}>
            Restart
          </button>
        </div>
      )}
    
      <div>
       {enemies.map((enemy) => (
         <article key={enemy.id}>
           <h4>{enemy.name}</h4>
           <p>{enemy.currentHp} / {enemy.stats.Hp}</p>
         </article>
       ))}
      </div>
    <section
      className="battleLayout">
        <article>
            <h4>{selectedClass.characterName}</h4>

                <p>{playerUnit.currentHp} / {activeStats.Hp}</p>
            <div className="hpBar">
                <div className="hpFill"
                style={{ width: `${(playerUnit.currentHp / activeStats.Hp) * 100}%` }}></div>
            </div>
            {selectedClass.maxMana && (
              <div
                className="manaBar">
                    {Array.from({length: selectedClass.maxMana}, (_, i) => (
                        <span
                          key={i}
                          className={`manaSegment ${i < playerUnit.currentMana ? "filled" : ""}`}
                          />
                    ))}
                </div>
            )}
            
            <ul className="abilityList">
              {activeSheet.abilities.map((ability) => 
                <li
                  key={ability.name}>

                    <button
                      type="button"
                      className={`abilityBtn ${ability.category === "Support"?"support":ability.dmgType?.toLowerCase()}`}
                      onClick={ () => handleUseAbility(ability)}
                      disabled={playerUnit.hasActed || Boolean(battleOutcome)}>
                        {ability.name}
                    </button>
                  </li>)}
            </ul>

            {selectedClass.form && (
              <button
                className="formToggleBtn"
                type="button"
                disabled={playerUnit.hasShifted || Boolean(battleOutcome)}
                onClick={() => {
                  setSelectedAbility(null)
                  setPlayerUnit((prev) => {
                    const nextForm = prev.activeForm?null:"beastForm"
                    const nextStats = {
                        ...selectedClass.stats,
                        ...(selectedClass.form?.[nextForm]?.stats ??{}),
                    }
                    const hpRatio = prev.currentHp / activeStats.Hp
                    const scaledHp = Math.max(1, Math.round(hpRatio * nextStats.Hp))

                    return {
                    ...prev,
                    activeForm: nextForm,
                    currentHp: scaledHp,
                    hasShifted: true,
                  }
                })
            }}
              >
                {playerUnit.activeForm?"Base Form":"Beast Form"}
              </button>
            )}

            <button
            type="button"
            disabled={Boolean(battleOutcome)}
            onClick={handleEndTurn}>
                End Turn
            </button>
        </article>


         <div className="battleGrid">
         {TILES.map(({ row, col }) => {
            const isPlayer = playerUnit.row === row && playerUnit.col === col
            const tileEnemy = enemies.find(
              (enemy) => enemy.currentHp > 0 && enemy.row === row && enemy.col === col
            )
            const distance =
            Math.abs(row - playerUnit.row) + Math.abs(col - playerUnit.col)
            const canMoveHere =
            !battleOutcome &&
            !selectedAbility &&
            !playerUnit.hasMoved &&
            distance > 0 &&
            distance <= MOVE_RANGE &&
            !tileEnemy
            const canTargetEnemy = 
              !battleOutcome &&
              selectedAbility &&
              selectedAbility.targetType !== "Ally" &&
              Boolean(tileEnemy) &&
              isInRange(distance, selectedAbility.range)
            const canTargetAlly = 
              !battleOutcome &&
              selectedAbility?.targetType === "Ally" &&
              isPlayer &&
              (distance === 0 || isInRange(distance, selectedAbility.range))
            
             return (
          <button
            type="button"
            key={`${row}-${col}`}
            className={`gridTile ${canMoveHere ? "reachable" : ""} ${canTargetEnemy ? "targetable" : ""} ${canTargetAlly ? "healable" : ""}`}
            onClick={() => handleTileClick(row, col)}
          >
            {isPlayer ? (
              selectedClass.characterName
            ) : tileEnemy ? (
              <span className="tileUnit">
                <span className="hpBar tileHpBar">
                  <span
                    className="hpFill"
                    style={{
                      width: `${(tileEnemy.currentHp / tileEnemy.stats.Hp) * 100}%`
                    }}
                  />
                </span>
                <span>{tileEnemy.name}</span>
              </span>
              )  : (
                  `${row},${col}`
              )}
          </button>
            )
            })}
        </div>
        
        <aside className={showLog?"tooltipBox":""}>
        {showLog && 
            combatLog.map((line, i) => (
                <p key={i}>{line}</p>
            ))}
        </aside>
    </section>

      {/* Renders below .battleLayout so side columns stay free for future party units */}
      {inspectedDetails && (
        <aside className="tooltipBox inspectCard">
  
          <button
            type="button"
            className="inspectCloseBtn"
            aria-label="Close unit details"
            onClick={() => {
              setInspectedUnit(null)
              setPendingAction(null)
            }}
          >
            ×
          </button>

          <div className="inspectHeaderRow">
            <div className="inspectBox">{inspectedDetails.name}</div>
            <div className="inspectBox">
              {inspectedDetails.currentHp} / {inspectedDetails.maxHp}
            </div>
          </div>

          {/* Abilities row only appears on player units */}
          {inspectedDetails.kind === "player" && (
            <div className="inspectBox inspectSection">
              {inspectedDetails.abilities.map((ability) => (
                <span key={ability.name} className="inspectPill">
                  {ability.name}
                </span>
              ))}
            </div>
          )}

         {/* Merged buffs + debuffs row (each tagged with kind: "buff" | "debuff") */}
          <div className="inspectBox inspectSection">
            {inspectedDetails.statuses.length > 0 ? (
              inspectedDetails.statuses.map((status, index) => (
                <span
                  key={`${status.name}-${index}`}
                  className={`inspectPill ${status.kind}`}
                >
                  {status.name}
                  {status.turnsRemaining != null
                    ? ` (${status.turnsRemaining}t)`
                    : ""}
                </span>
              ))
            ) : (
              <span>No active buffs/debuffs</span>
            )}
          </div>

          
        </aside>
      )}

      <button type="button" onClick={onBack}>
        Back to Character Creator
      </button>

      <button
        type="button" onClick={ () => setShowLog((prev) => !prev) }>
            {showLog ? "Hide Log" : "Show Log"}
        </button>

    </main>
  )
}