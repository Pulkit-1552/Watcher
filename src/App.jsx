import { useRef, useState } from "react";
import "./App.css";

function App() {
  const intervalRef=useRef(null);


  const [time,setTime] = useState(0);

  
  function stopTimer(){
    clearInterval(intervalRef.current);
    intervalRef.current = null;

  }

  function resetTimer(){
    stopTimer();
    setTime(0);
  }


  function startTimer(){
    if(intervalRef.current !== null) return ;

    intervalRef.current = setInterval(()=>{
      setTime(prev=>prev+1);
  },1000);
}
  return (
    <div >

      <div id="box1">
        <p style={{fontSize:20}}>Timer : {time}</p>
      </div>

<div className="container">
      <div id="box2" className="box" onClick={stopTimer}>
      <p>Stop</p>
      </div>

       <div id="box3" className="box" onClick={resetTimer}>
      <p>Reset</p>
      </div>

       <div id="box4" className="box" onClick={startTimer}>
      <p>Start</p>
      </div>

</div>
    </div>
  );
}

export default App;
