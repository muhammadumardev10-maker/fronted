import logo from './logo.svg';
import './App.css';

function App() {
  let name ="omriiii";
  let l =[10,20,30,40,50];
  let j =[10,20,30,40,50,60,70,80];
  let obj={
    "name":"omriiii b",
    "roll":29
  }
  return (
    <div className="App">
      <h1> {name}</h1>
      {
        l.map((v)=>{
          return(
            <div> {v}</div>
          )
        })
      }
      {
        j.map((v)=>{
          return(
            <h1> {v}</h1>
          )
        })
      }
      <div>    
        {obj.name}
      </div>
    </div>
  );
}

export default App;
