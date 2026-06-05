import { useEffect, useState } from 'react';
import './App.css';

export default function App() {

  const[time,setTime] = useState("");

  useEffect(function(){
    const interval=setInterval(function(){

      const date=new Date();
      const hours=date.getHours();
      const min=date.getMinutes();
      const sec=date.getSeconds();
      const misec=date.getMilliseconds();

      setTime(hours+":"+min+":"+sec+":"+misec);

    },100);

    return function(){
      clearInterval(interval);
    }; 
  },[]);


  const[date,newDate] = useState("");

  useEffect(function(){
    const interval=setInterval(function(){

      const date=new Date();
      const day=date.getDay();
      const month=date.getMonth();
      const year=date.getFullYear();

      newDate(day+"/"+month+"/"+year);

    },1000);

    return function(){
      clearInterval(interval);
    };
  },[]);   
  
  

  const[count, setCount]=useState(0);
 
   function inrement(){
    setCount(count+1);
   }

   function decrement(){
    if(count>0){
      setCount(count-1);
    }
   }
   
   function reset(){
    setCount(0);
   }  




  return (
    <div className="clock-container">
      <h1>Time</h1>
      <h2>{time}</h2>
      <h1>Date</h1>
      <h2>{date}</h2>
      <h1>Counter</h1>
      <h2>{count}</h2>
      <button onClick={inrement}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>  
    </div>
  );
}