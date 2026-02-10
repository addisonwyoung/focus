import React from 'react'

const Timer = ({timeLeft}) => {
  const min = Math.floor(timeLeft / 60)
  const seconds = timeLeft%60
  return (
      <div className="time">{min >= 10 ? min : `0${min}`}:{seconds >= 10 ? seconds : `0${seconds}`}</div>

  )
}

export default Timer