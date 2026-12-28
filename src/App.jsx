import { useState } from "react"
import * as classes from "./data/classes"
import "./App.css"
import TestBattle from "./TestBattle"

const classArray = Object.values(classes)
const getRandomClass = () => classArray[Math.floor(Math.random()*classArray.length)]

function App() {
  const [selectedClass, setSelectedClass] = useState(getRandomClass)
  const [activeForm, setActiveForm] = useState(null)
  const [activeTooltip, setActiveTooltip] = useState(null)
  const [screen, setScreen] = useState("creator")

  const activeSheet = selectedClass.form?.[activeForm] || selectedClass 
  
  if (screen === "battle") {
    return (
      <TestBattle
        selectedClass={selectedClass}
        onBack={() => setScreen("creator")}
        />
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
        onClick={() => setScreen("battle")}>
          To Battle!
        </button>
    </main>
    
  )
}

export default App
