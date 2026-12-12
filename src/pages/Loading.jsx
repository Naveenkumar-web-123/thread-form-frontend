import React from 'react'
import {PulseLoader} from "react-spinners";

 

 export const Loading = ()=>{
  return <div>
       <div>
          <PulseLoader color='#32ca6c' size={8} margin={1} speedMultiplier={0.8} />
        <span style={{color:"#1a5733",marginLeft:"-17px"}}>Loading.... </span>
       </div>
    </div>
   
   } 
  


