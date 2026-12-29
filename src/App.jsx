import { useState } from "react"
import * as classes from "./data/classes"
import "./App.css"
import TestBattle from "./TestBattle"
import { ACT_1_NODES } from "../src/data/act1Nodes"

const classArray = Object.values(classes)
const getRandomClass = () => classArray[Math.floor(Math.random()*classArray.length)]

function App() {
  const [selectedClass, setSelectedClass] = useState(getRandomClass)
  const [activeForm, setActiveForm] = useState(null)
  const [activeTooltip, setActiveTooltip] = useState(null)
  const [screen, setScreen] = useState("Creator")

  const [nodeIndex, setNodeIndex] = useState(0)
  const [runHp, setRunHp] = useState(null)
  
  function advanceNode(nextHp = runHp) {
    setRunHp(nextHp)
    setNodeIndex((prev) => prev +1)
  }
  
  function handleBackToCreator() {
    setScreen("Creator")
    setNodeIndex(0)
    setRunHp(null)
  }

  const activeSheet = selectedClass.form?.[activeForm] || selectedClass 
  
  if (screen === "battle") {
  const currentNode = ACT_1_NODES[nodeIndex]

  if (!currentNode) {
    return (
      <main>
        <h2>Act 1 Cleared!</h2>
        <button type="button" onClick={handleBackToCreator}>
          Back to Character Creator
        </button>
      </main>
    )
  }

  if (
    currentNode.type === "combat" ||
    currentNode.type === "elite" ||
    currentNode.type === "boss"
  ) {
    return (
      <TestBattle
        key={nodeIndex}
        selectedClass={selectedClass}
        enemyKeys={currentNode.enemies}
        nodeLabel={`Node ${currentNode.node} (${currentNode.type})`}
        initialHp={runHp ?? selectedClass.stats.Hp}
        onBack={handleBackToCreator}
        onVictory={(remainingHp) => advanceNode(remainingHp)}
      />
    )
  }

  return (
    <main>
      <h2>
        Node {currentNode.node} — {currentNode.type}
      </h2>
      <button
        type="button"
        onClick={() =>
          advanceNode(
            currentNode.type === "rest" ? selectedClass.stats.Hp : runHp
          )
        }
      >
        Continue
      </button>
    </main>
  )
}

  return (
    <main>
      <h1>Character Creator</h1>

      <section
        className="characterDisplay">
        <figure
        className="figure1">
          <img 
            className="displayImg"
            src={activeSheet.image || selectedClass.image}
            alt={selectedClass.characterName}
          />
        </figure>

        <section 
          className="charDescription">

          <header 
            className="charHeader">
            <h2>{selectedClass.characterName} {activeSheet.formName && `- ${activeSheet.formName}` }</h2> 

            {selectedClass.form && (
              <button
                className="formToggleBtn"
                type="button"
                onClick={() => {
                  setActiveForm(activeForm?null:"beastForm")
                  setActiveTooltip(null)
                  }}>
                {activeForm?"Base Form":"Beast Form"}
              </button>)}
          </header>

          <h3
            className="weaponRow">Starting Weapon: 
            <button 
              type="button"
              className="weaponBtn"
              onClick={ () => setActiveTooltip(activeTooltip === selectedClass.starterWeapon?null:selectedClass.starterWeapon)}>
                <p>{selectedClass.starterWeapon.type}</p>
            </button>
          </h3>

          {activeTooltip === selectedClass.starterWeapon && (
            <article
              className="tooltipBox">
              {selectedClass.starterWeapon.description}

              {selectedClass.starterWeapon.element && (
                <p>Element: {selectedClass.starterWeapon.element}</p>
              )}
            </article>)
          }
          
          

          <section
            className="middleDisplay">

            <ul>
              {Object.entries(activeSheet.stats).map(([statName, statValue]) => 
                <li key={statName}>{statName}: {statValue}</li>)
              }
            </ul>

            <article>
              <h3>Feature</h3>
              <p>{activeSheet.feature}</p>
          
              <h3>Abilities</h3>
              <ul>
                {activeSheet.abilities.map( (ability) =>
                  <li
                  key={ability.name}>
                    
                    <button 
                      type="button"
                      className={`abilityBtn ${ability.category === "Support"?"support":ability.dmgType?.toLowerCase()}`}
                      onClick={ () => setActiveTooltip(activeTooltip ===    ability?null:ability)}>
                        {ability.name}
                    </button>
                    {activeTooltip === ability && (
                      <article
                        className="tooltipBox">
                        <p>{activeTooltip.description}</p>
                        <p>{activeTooltip.category} - Range: {activeTooltip.range}</p>
                      </article>
                    )}
                  </li>)} 
                </ul>
            </article>

                    
          </section>
        </section>
      
      </section>  

      <nav> 
        {classArray.map((charClass) => 
          <button
          type="button"
          key={charClass.characterName}
          className={charClass === selectedClass ? "activeClass" : ""}
          onClick={() => 
            {setSelectedClass(charClass) 
              setActiveForm(null)
              setActiveTooltip(null)}
            }>
            {charClass.characterName}
          </button>)
        }
      </nav>

      <button
        type="button"
        onClick={() => {
          setNodeIndex(0)
          setRunHp(selectedClass.stats.Hp)
          setScreen("battle")
        }}>
          To Battle!
        </button>
    </main>
    
  )
}

export default App
