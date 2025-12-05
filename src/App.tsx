import React from 'react'
import Counter from './components/Counter';
import Greeting from './components/Greeting';


function App() {
  const myName = 'Cheikh hassana Diop'
  return (
    <div className="App">
      <Greeting name={myName}/>
      <Counter/>
    </div>
  );
}

export default App;
