
import './App.css'
import Card2 from './cards'

function App() {
  let obj={
    contents:"Hi Bey si may kay jay lol lol LOL"
  }
  const myArr=["Fuck", "Muck", "Juck"];

  return (
    <>
      

      <Card2 text1={myArr[1]} heading="Jungal" content="belive in nature, there is true peace. Try to be seet bellow the tree, you will feel peace." />
      <h1 className="bg-green-500 p-5 text-white font-bold rounded-xl">
        This is a first line for Tailwind learning
      </h1>
      <Card2 text1="Goto Hell" heading="Nature" content={obj.contents} />





    </>
  )
}

export default App
