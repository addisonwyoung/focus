import React from 'react'

const DisplayTodo = ({list, del}) => {
  
  return (
    <div className="todos-list-container">{list.map((item) => {
      return <div key={item.id} className="item-container"> 
            <div className="left"> 
              <div className="list-item">{item.name}</div>

            </div> 
            <div className="delete-button" onClick={() => {
        del(item.id)
     }}> delete </div> 
     
     </div>  
    })}</div>
  )
}

export default DisplayTodo