import { useState } from 'react'

function App() {
  const [color, setColor] = useState("lavender")

  return (
    <div
      className="w-screen h-screen duration-200"
      style={{ backgroundColor: color }}
    >
      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-2xl'>
          <button
          onClick={() => setColor("violet")}
          className='outline-none px-4 py-1 rounded-xl text-white shadow-lg' 
          style={{backgroundColor:"violet"}}
          >Violet</button>

          <button
          onClick={() => setColor("orange")}
          className='outline-none px-4 py-1 rounded-xl text-white shadow-lg' 
          style={{backgroundColor:"orange"}}
          >Orange</button>

          <button
          onClick={() => setColor("pink")}
          className='outline-none px-4 py-1 rounded-xl text-white shadow-lg' 
          style={{backgroundColor:"pink"}}
          >Pink</button>

          <button
          onClick={() => setColor("skyblue")}
          className='outline-none px-4 py-1 rounded-xl text-white shadow-lg' 
          style={{backgroundColor:"skyblue"}}
          >Skyblue</button>
        </div>
      </div>
    </div>
  )
}

export default App