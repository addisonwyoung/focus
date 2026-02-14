import React from 'react'

const DisplayCalo = ({list, limit, del}) => {
  const sum = list.reduce((total, item) => {
  return total + item.calo;
}, 0);
  return (
      <div className="calo-most-outer">
         <div className="display-calo-stats">{list.map((item) => {
      return  <div key={item.name} className="calo-member"> 

      <div className="left-calo">
             <div className="calo-item">{item.name} - {item.calo} Calories</div>

          <button className="delButton" onClick={() => {
        del(item.id)
     }}>
      Delete
</button>
      </div>
        

            


            

     </div>  // ending div

    
    })}</div>
  
      <div className="display-res">
        <p>Total: {sum} Calories</p>
        <p>{sum > limit ? `Exceeding Limit By ${sum-limit} calories `  : `May consume ${limit-sum} more calories`}</p>
      </div>

      </div>
      

    
  )
}

export default DisplayCalo