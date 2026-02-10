import React from 'react'

const SettingsButtons = ({name, setRun, data, setSeconds, setMode, cls}) => {
  return (
    <button className={cls} onClick={ () => {
      setRun(false)
      setSeconds(data[name] * 60)
      setMode(name)
    }
  }>{name} {name != "pomodoro" ? "break" : ""}</button>
  )
}

export default SettingsButtons