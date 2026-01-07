import {useState} from 'react';
import News from './components/News';
import './App.css';



function App() {
  const [category,setCategory] =useState("general");
  return (
  
    <div className="App">
      <h1>News Application</h1>
      <button onClick={() => setCategory("general")}>General</button>
      <button onClick={() => setCategory("technology")}>Technology</button>
      <button onClick={() => setCategory("sports")} >Sports</button>
      <News category={category} />
    </div>
  );
}

export default App;
