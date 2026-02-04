import React from 'react'

const ResetButton = ({name, setRun, data, setSeconds}) => {
  return (
    <button onClick={ () => {
      setRun(false)
      setSeconds(60 * data[name])
    }}>reset</button>
  )
}

export default ResetButton