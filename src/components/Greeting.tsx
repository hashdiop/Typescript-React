import React, { ChangeEvent, useState } from 'react'; 
interface Greet {
    name : string;
}
const Greeting = ({ name }:Greet) => { 
    const [myName,setMyName]=useState<string>()
    const handleChange = (e: ChangeEvent<HTMLInputElement>)=>{
        setMyName(e.target.value)
    }
    
return (
    <div>
        <input type="text" value={myName} onChange={handleChange} placeholder='Type your message here'/>
        <p>Bonjour, {name} !</p>
        <p>Message : {myName}</p>
    </div>
    )
 }
 export default Greeting;