import "./App.css";

function App() {

  function green(){
    document.body.style.backgroundColor="#4ADC2A";
  }
function red(){
  document.body.style.backgroundColor="#BA1B1B";
}

function blue(){
  document.body.style.backgroundColor="#1B1BE6";
}


 return(
  <div className="ota">
<button className="btn1" onClick={green}>Green</button>
<button className="btn3" onClick={blue}>Blue</button>
<button className="btn2" onClick={red}>Red</button>
  </div>
  )
}

export default App;
