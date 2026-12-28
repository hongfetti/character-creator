import { useState } from "react"
import { calculateDamage, getManaGain, isInRange } from "../src/data/combatMath"

const BOARD_SIZE = 5
const MOVE_RANGE = 2
const TILES = Array.from({ length: BOARD_SIZE * BOARD_SIZE }, (_, i) => ({
  row: Math.floor(i / BOARD_SIZE),
  col: i % BOARD_SIZE,
}))

export default function TestBattle({ selectedClass, onBack }) {
  const [playerUnit, setPlayerUnit] = useState({
    row: 4,
    col: 2,
    currentHp: selectedClass.stats.Hp,
    currentMana: selectedClass.maxMana ?? 0,
    hasMoved: false,
    hasActed: false,
    activeForm: null,
    hasShifted: false,
    buffs: [],
  })

  const [enemyUnit, setEnemyUnit] = useState({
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
  })

  const [selectedAbility, setSelectedAbility] = useState(null)
  const [combatLog, setCombatLog] = useState([])
  const activeSheet = selectedClass.form?.[playerUnit.activeForm] || selectedClass
  const activeStats = activeSheet.stats

  function addLog(entry) {
    setCombatLog((prev) => [entry, ...prev].slice(0, 10))
  }

  function handleUseAbility(ability) {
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
    const distance =
      Math.abs(row - playerUnit.row) + Math.abs(col - playerUnit.col)

    const isEnemyTile = 
    enemyUnit.currentHp > 0 &&
    enemyUnit.row === row && 
    enemyUnit.col === col

    if (selectedAbility && isEnemyTile) {
      if (!isInRange(distance, selectedAbility.range)) return 

      const { damage, isCrit } = calculateDamage({ ...playerUnit, stats: activeStats }, enemyUnit, selectedClass.starterWeapon, selectedAbility)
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
            { ...playerUnit, stats: activeStats },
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
    <section>
      <h2>Test Skirmish - {selectedClass.characterName}</h2>

      <div className="battleGrid">
        {TILES.map(({ row, col }) => {
          const isPlayer = playerUnit.row === row && playerUnit.col === col
          const isEnemy = enemyUnit.row === row && enemyUnit.col === col
          const distance =
            Math.abs(row - playerUnit.row) + Math.abs(col - playerUnit.col)
          const canMoveHere =
            !playerUnit.hasMoved &&
            distance > 0 &&
            distance <= MOVE_RANGE &&
            !isEnemy

          return (
            <button
              type="button"
              key={`${row}-${col}`}
              className={`gridTile ${canMoveHere ? "reachable" : ""}`}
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

      <button
        type="button"
        onClick={handleEndTurn}>
            End Turn
      </button>

      <button type="button" onClick={onBack}>
        Back to Character Creator
      </button>
    </section>
  )
}