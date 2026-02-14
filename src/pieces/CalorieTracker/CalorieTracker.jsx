import React from 'react'
import Input from '../CalorieTracker/components/Input'
import Header from '../CalorieTracker/components/Header'
import DisplayCalo from '../CalorieTracker/components/DisplayCalo'
import { useState, useEffect}  from 'react'


const CalorieTracker = () => {

  const [limit, setLimit] = useState(2400)
  const [caloData, setCaloData] = useState([
    {
      name: "Taco Bell",
      calo: 300,
      id: crypto.randomUUID(),
    },
    {
      name: "Home",
      calo: 300,
      id: crypto.randomUUID(),
    }
  ]
  )
  function onDelete(id)
  {
    setCaloData(prev => prev.filter(item => item.id !== id))
  }
  return (
    <div className="calorie-main">
      <Header></Header>
      <Input set={setCaloData}></Input>
      <DisplayCalo list={caloData} limit={limit} del={onDelete}></DisplayCalo>

    </div>
  )
}

export default CalorieTracker