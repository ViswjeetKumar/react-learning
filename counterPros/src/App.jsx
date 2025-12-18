import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(0);

  // let counter= 0;

  const addValue = () => {
    counter = counter + 1;
    setCounter(counter);
  };
  const removeValue = () => {
    if (counter > 0) {
      counter = counter - 1;
      setCounter(counter);
    }
  };

  return (
    <>
      <h1>Simple Counter: {counter}</h1>
      <br />
      <button onClick={addValue}>Increase Value</button>
      <br />
      <button onClick={removeValue}>Decrease Value</button>
      <p>hey you have increased the value by 1 and now it become {counter}</p>

    </>
  )
}

export default App
