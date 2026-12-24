import { useState } from "react"
import * as classes from "./data/classes"

const classArray = Object.values(classes)
const getRandomClass = () => classArray[Math.floor(Math.random()*classArray.length)]

function App() {
  const [selectedClass, setSelectedClass] = useState(getRandomClass)
  const [activeForm, setActiveForm] = useState(null)
  const [activeTooltip, setActiveTooltip] = useState(null)

  

  return (
    <main>
      <h1>Character Creator</h1>
      <h2></h2>
      
      <figure>
        <img 
          src={selectedClass.image}
          alt={selectedClass.characterName}
        />
      </figure>

      <section>
        <h2>{selectedClass.characterName}</h2>

        <ul>
          {Object.entries(selectedClass.stats).map(([statName, statValue]) => 
            <li>{statName}: {statValue}</li>)
          }
        </ul>

        <article>
          <h4>Feature</h4>
          <p>{selectedClass.feature}</p>
        </article>

        <article>
          <h4>Abilities</h4>
          <ul>
            {selectedClass.abilities.map( () => 
              <li>
                {selectedClass.abilities.name}
                {selectedClass.abilities.category}

              </li>)}
          </ul>
        </article>
      </section>
      
      <nav> 
        {classArray.map((charClass) => 
          <button
            type="button"
            key={charClass.characterName}
            onClick={() => 
              {setSelectedClass(charClass) 
              setActiveForm(null)
              setActiveTooltip(null)}
            }>
            {charClass.characterName}
          </button>)
        }
      </nav>
    </main>
    
  )
}

export default App
