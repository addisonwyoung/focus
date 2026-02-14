import React from 'react'
import {useState} from 'react'
const Input = ({set}) => {
   const [calo, setCalo] = useState("");
  const [food, setFood] = useState("");
  return (
   
    <div className="calo-input-container">
       <input className="input-food" type="text" placeholder="Food Name:" value={food} onChange={(e) => {
        setFood(e.target.value)
       }}/>
       <input className="input-calo" type="text" placeholder="Calorie Amount:" value={calo}onChange={(e) => {
         setCalo(Number(e.target.value))
       }} />
          <button className="input-button" onClick={
        () => {
       
          if(calo == "" || food == "")
          {
            return
          }
          set((prev) => [
            ...prev,
            { name: food,
              calo: calo,
              id: crypto.randomUUID(),
            }
          ])
          setCalo("")
          setFood("")
          
        }
      }>Add</button>
    </div> 
   

  )
}

export default Input