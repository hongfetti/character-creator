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
      <h2>{selectedClass.characterName}</h2>
      
    </main>
    
  )
}

export default App
