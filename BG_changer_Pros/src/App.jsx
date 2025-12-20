import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("olive")

  return (
    <>
    <div className="w-full h-screen duration-200"
    style={{backgroundColor: color}}
    >
      <div className="fixed flex  justify-center flex-wrap bottom-12 insert-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-xl">
          <button onClick={()=>setColor("red")} className="outline-none px-4 py-1 rounded text-white shadow-lg"
          style={{backgroundColor:"red"}}
          >Red</button>
          <button onClick={()=>setColor("green")} className="outline-none px-4 py-1 rounded text-white shadow-lg"
          style={{backgroundColor:"green"}}
          >Green</button>
          <button onClick={()=>setColor("orange")} className="outline-none px-4 py-1 rounded text-white shadow-lg"
          style={{backgroundColor:"orange"}}
          >Orange</button>
          <button onClick={()=>setColor("#fbff0bff")} className="outline-none px-4 py-1 rounded text-black shadow-lg"
          style={{backgroundColor:"#fbff0bff"}}
          >Yellow</button>
          <button onClick={()=>setColor("#2179d1aa")} className="outline-none px-4 py-1 rounded text-white shadow-lg"
          style={{backgroundColor:"#2179d1aa"}}
          >Sky</button>
          <button onClick={()=>setColor("#050000ff")} className="outline-none px-4 py-1 rounded text-white shadow-lg"
          style={{backgroundColor:"#050000ff"}}
          >Black</button>
          <button onClick={()=>setColor("olive")} className="outline-none px-4 py-1 rounded text-white shadow-lg"
          style={{backgroundColor:"olive"}}
          >Refresh</button>

        </div>
      </div>

    </div>
      
    </>
  )
}

export default App
