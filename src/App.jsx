import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  let [counter,setCounter] = useState(10)

  const addValue = () => {
    if(counter < 20)
    {counter = counter + 1
    setCounter(counter)
    console.log("Value added:",counter)}
  }

  const removeValue = () => {
    if(counter > 0){
    setCounter(counter - 1)}
  }
  return (
    <>
      <h1>Hello React</h1>
      <h2>Count Value = {counter}</h2>

      <button
      onClick={addValue}>
        ADD Count</button>
      <br />
      <button
      onClick={removeValue}
      >Remove Count</button>
    </>
  )
}

export default App
