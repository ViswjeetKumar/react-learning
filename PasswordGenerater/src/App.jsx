import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllpwed, setCharAllowed] = useState(false)
  const [Password, setPassword] = useState("")


  const PasswordGenerater = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIGKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) str += "1234567890"
    if (charAllpwed) str += "~!@#$%^&*(){}][<>-=_+"

    for (let i = 1; i < length; i++) {
      const charIndex = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(charIndex);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllpwed, setPassword])

  //UseRef
  const passwordRef = useRef(null)
 
  const copyToClipbord = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current.setSelectionRange(0,101)
    window.navigator.clipboard.writeText(Password)
  }, [Password])

  useEffect(() => {
    PasswordGenerater()
  }, [numberAllowed, charAllpwed, length, PasswordGenerater])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-2xl rounded-lg px-4 py-8 text-orange-600 bg-gray-600'>
        <h1 className='text-white text-center my-4'>Password Generater</h1>
        <div className='flex shadow-xl rounded-lg overflow-hidden mb-4'>
          <input className='outline-none w-full py-1 px-3 bg-gray-700'
            type="text"
            placeholder='Password'
            value={Password}
            readOnly
            ref={passwordRef}


          />
          <button onClick={copyToClipbord}
            className='outline-none bg-blue-700 text-white px-8 py-0.5 shrink-0'
          >Copy</button>
        </div>

        <div className='flax text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input type="range"
              min={5}
              max={100}
              value={length}
              className='cursor-pointer'
              onChange={(e) => { setLength(e.target.value) }}
            />
            <label> Length:{length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="NumberInput">Numbers</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={charAllpwed}
              id='charInput'
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="charInput">Character</label>
          </div>



        </div>

      </div>
    </>
  )
}

export default App
