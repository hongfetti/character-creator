import { useState } from "react"
import { calculateDamage, getManaGain, isInRange } from "../src/data/combatMath"
import { disciple } from "./data/classes"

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

function createInitialEnemy() {
  return {
     name: "Training Dummy",
    row: 0,
    col: 2,
    currentHp: 30,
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
    weapon: {
      minDmg: 4, 
      maxDmg: 6,
    },
    ability: {
      name: "Bash",
      dmgType: "Physical",
      scalingStat: "Strength",
      scalingRatio: 0.25
    }
  }
}

export default function TestBattle({ selectedClass, onBack }) {
  const [playerUnit, setPlayerUnit] = useState(() => createInitialPlayer(selectedClass))
  const [enemyUnit, setEnemyUnit] = useState(createInitialEnemy())

  const allEnemiesDefeated = [enemyUnit].every((unit) => unit.currentHp <=0)
  const allAlliesDefeated = [playerUnit].every((unit) => unit.currentHp <=0)
  const battleOutcome = allEnemiesDefeated?"Victory":allAlliesDefeated?"Defeat":null

  const [selectedAbility, setSelectedAbility] = useState(null)
  const [combatLog, setCombatLog] = useState([])
  const [showLog, setShowLog] = useState(false)
  const activeSheet = selectedClass.form?.[playerUnit.activeForm] || selectedClass
  const activeStats = {
    ...selectedClass.stats,
    ...activeSheet.stats,
  }
  const bonusDefense = playerUnit.buffs.reduce(
    (sum, b) => sum + (b.defenseBonus ?? 0),
    0
  )
  const effectiveStats = {
    ...activeStats,
    Defense: activeStats.Defense + bonusDefense
  }

  function addLog(entry) {
    setCombatLog((prev) => [entry, ...prev].slice(0, 10))
  }

  function handleUseAbility(ability) {
    if (battleOutcome) return
    if (playerUnit.hasActed || enemyUnit.currentHp <= 0) return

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

    if (ability.category === "Support") {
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
              defenseBonus: ability.defenseBonus,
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
    setSelectedAbility(selectedAbility === ability ? null : ability)
  }

  function handleTileClick(row, col) {
    if (battleOutcome) return
    const distance =
      Math.abs(row - playerUnit.row) + Math.abs(col - playerUnit.col)

    const isEnemyTile = 
    enemyUnit.currentHp > 0 &&
    enemyUnit.row === row && 
    enemyUnit.col === col

    if (selectedAbility && isEnemyTile) {
      if (!isInRange(distance, selectedAbility.range)) return 

      const { damage, isCrit } = calculateDamage({ ...playerUnit, stats: effectiveStats }, enemyUnit, selectedClass.starterWeapon, selectedAbility)
      const cost = selectedAbility.manaCost ?? 0
      const hpCost = selectedAbility.hpCost ?? 0
      const gain = getManaGain(selectedAbility, isCrit) 

      setEnemyUnit((prev) => ({
        ...prev,
        currentHp: Math.max(0, prev.currentHp - damage)
      }))
      
      setPlayerUnit((prev) => ({
        ...prev,
        currentMana: Math.min(selectedClass.maxMana ?? 0, prev.currentMana - cost + gain),
        currentHp: prev.currentHp - hpCost,
        hasActed: true,
      }))

      setSelectedAbility(null)
      if (isCrit)
        addLog(`${selectedClass.characterName} dealt ${damage} damage to ${enemyUnit.name}. It was a Critical Hit!`)
      if (!isCrit)
        addLog(`${selectedClass.characterName} dealt ${damage} damage to ${enemyUnit.name}.`)
      return
    }


    if (
      !selectedAbility &&  
      !playerUnit.hasMoved &&
      distance > 0 &&
      distance <= MOVE_RANGE &&
      !isEnemyTile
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
    if (enemyUnit.currentHp > 0) {
      let nextRow = enemyUnit.row 
      let nextCol = enemyUnit.col  
      const enemyMoveRange = enemyUnit.moveRange ?? 1

      for (let step = 0; step < enemyMoveRange; step++) {
        const rowDiff = playerUnit.row - nextRow
        const colDiff = playerUnit.col - nextCol

        if (Math.abs(rowDiff) + Math.abs(colDiff) <= 1) break

        if (Math.abs(rowDiff) >= Math.abs(colDiff)) {
            nextRow += Math.sign(rowDiff)
        } else {
            nextCol += Math.sign(colDiff)
        }
      }

      setEnemyUnit((prev) => ({
        ...prev,
        row: nextRow,
        col: nextCol,
      }))
      
      const newDist = Math.abs(nextRow - playerUnit.row) + Math.abs(nextCol - playerUnit.col)

      if (newDist === 1) {
        const { damage, isCrit } = calculateDamage(
            enemyUnit,
            { ...playerUnit, stats: effectiveStats },
            enemyUnit.weapon,
            enemyUnit.ability
        )

        setPlayerUnit((prev) => ({
            ...prev,
            currentHp: Math.max(0, prev.currentHp - damage),
        }))
            if (isCrit) {
              addLog(`${enemyUnit.name} dealt ${damage} damage to ${selectedClass.characterName}. It was a Critical Hit!`)
            } else {
              addLog(`${enemyUnit.name} dealt ${damage} damage to ${selectedClass.characterName}.`)
        }
        const thorns = playerUnit.buffs.find((b) => b.name === "Thornskin")
        if (thorns) {
          const resist = thorns.dmgType === "Magic"?enemyUnit.stats.MagicRes:enemyUnit.stats.Defense
          const statBonus = (effectiveStats[thorns.scalingStat] ?? 0) * (thorns.scalingRatio ?? 0)
          const rawReflect = damage * (thorns.reflectRatio ?? 0) + statBonus
          const reflectDmg = Math.max(1, Math.round(rawReflect - resist))

          setEnemyUnit((prev) => ({
            ...prev,
            currentHp: Math.max(0, prev.currentHp - reflectDmg),
          }))
          addLog(`${enemyUnit.name} took ${reflectDmg} thorns damage from ${thorns.name}.`)
        }
      }
    }
    setSelectedAbility(null)
    setPlayerUnit ((prev) => ({
        ...prev,
        hasMoved: false,
        hasActed: false,
        hasShifted: false,
        buffs: prev.buffs
            .map((b) => ({ ...b, turnsRemaining: b.turnsRemaining -1 }))
            .filter((b) => b.turnsRemaining > 0)
    }))
  }

  return (
    <main>
      <h2>Test Skirmish - {selectedClass.characterName}</h2>
      
      {battleOutcome && (
        <p>{battleOutcome === "Victory"?"Victory!" : "Defeat.."}</p>
      )}
    
      <article>
        <h4>{enemyUnit.name}</h4>
        <p>{enemyUnit.currentHp} / {enemyUnit.stats.Hp}</p>
      </article>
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
              const isEnemy = enemyUnit.currentHp > 0 && enemyUnit.row === row && enemyUnit.col === col
             const distance =
             Math.abs(row - playerUnit.row) + Math.abs(col - playerUnit.col)
             const canMoveHere =
             !playerUnit.hasMoved &&
             distance > 0 &&
             distance <= MOVE_RANGE &&
             !isEnemy
             const canTargetEnemy = 
                !battleOutcome &&
                selectedAbility &&
                isEnemy &&
                isInRange(distance, selectedAbility.range)
            
             return (
                   <button
                  type="button"
                  key={`${row}-${col}`}
                  className={`gridTile ${canMoveHere ? "reachable" : ""} ${canTargetEnemy?"targetable":""}`}
                  onClick={() => handleTileClick(row, col)}
                  >
                 {isPlayer
                  ? selectedClass.characterName
                 : isEnemy
                 ? enemyUnit.name
                 : `${row},${col}`}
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