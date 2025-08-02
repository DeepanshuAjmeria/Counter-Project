import { useState } from 'react'

function App() {
  let [counter, setCounter] = useState(0);

  const addvalue = () => {
    if(counter < 20)
    setCounter(counter+1);
  };

  const reducevalue = () => {
    if(counter > 0)
    setCounter(counter-1);
  };

  return (
    <>
      <h1>This is a mini counter project to understand hooks and usecase of usestate</h1>
      <h2>Counter value : {counter}</h2>
      <button onClick={addvalue}>Add value, current counter is {counter}</button>
      <br />
      <br />
      <button onClick={reducevalue}>Reduce value, current counter is {counter}</button>
    </>
  )
}

export default App
