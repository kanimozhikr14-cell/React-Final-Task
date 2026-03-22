import React,{useState} from 'react'


export default function Theme() {
  const [dark,setDark] = useState(false);
  return (
    <div className="maincontainer" style={{
      background: dark ? "black" : "White",
      color: dark ? "Blue" : "black"}}>
      <button onClick={()=>setDark(!dark)}>switch to {dark? "Light": "Dark"} mode </button>
      <h1>You are in {dark? "Dark": "Light"} mode</h1>
      
    </div>
  )
}

