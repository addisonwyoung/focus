import React from 'react'

const StartStopButton = ({setRunning, status}) => {
  return (
    <>
       <button className="start" onClick= { () => {setRunning(!status)}  }> {status ? "pause" : "start"} </button>

    </>
 
  )
}

export default StartStopButton