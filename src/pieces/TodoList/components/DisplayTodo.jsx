import React from 'react'

const DisplayTodo = ({list, del, set}) => {
  
  return (
    <div className="todos-list-container">{list.map((item) => {
      return <div key={item.id} className="item-container"> 
      <div className="left"> 
              
             <span  onClick={() => {
    set(prev =>
      prev.map(t =>
        t.id === item.id
          ? { ...t, status: !t.status }  // update this one
          : t                             // leave others unchanged
      )
    )
  }} className={item.status ? "dotFin" : "dot"}></span>
              <div className="list-item">{item.name}</div>

      </div> 
            


<button className="delButton" onClick={() => {
        del(item.id)
     }}>
      Delete
</button>

     </div>  
    })}</div>
  )
}

export default DisplayTodo