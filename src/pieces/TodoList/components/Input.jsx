import React from 'react'
import { useState} from 'react'
const Input = ({set}) => {
  const [value, setValue] = useState("")
  return (
    
    <>

      <div className="input-outer">
            <div className="InputContainer">
        <input placeholder="Todo" id="input" className="input" name="text" type="text" value={value}  onChange={(e) => setValue(e.target.value)}/>
  
      </div>
      <button className="input-button" onClick={
        () => {
          if(value == "")
          {
            return
          }
          set((prev) => [
            ...prev,
            {"name": value,
              id: crypto.randomUUID(),
              status: false
            }
          ])
          setValue("")
          
        }
      }>Add</button>
      </div>
    
    </>
  )
}

export default Input