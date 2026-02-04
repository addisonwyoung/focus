
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {useState, useEffect, useRef } from 'react'
import './App.css'
import Timer from './components/Timer'
import StartStopButton from './components/StartStopButton'
import SettingsButtons from './components/settingsButtons'
import ResetButton from './components/ResetButton'
import Header from './components/Header'
import SettingsModal from './components/SettingsModal'

function App() {

  
 
  const [data, setData] = useState(() => {
  const saved = localStorage.getItem("settings");
  return saved
    ? JSON.parse(saved)
    : { pomodoro: 25, short: 5, long: 15 };
});

  const [seconds, setSeconds] = useState(() => {
    return 2
  })
  const [running, setRunning] = useState(false)
  const [mode, setMode] = useState("pomodoro")
  const [settingsOpen, setSettingsOpen] = useState(false);




  // initialize it
  useEffect(() => {
    localStorage.setItem("settings", JSON.stringify(data))
  }, [data])


function settingChangeReset()
{
     setRunning(false)
      setSeconds(data["pomodoro"] * 60)
      setMode("pomodoro")
}


  useEffect(() => {
     if(!running) return;

     const id = setInterval(() => {
      setSeconds(prev => prev - 1)
  }, 1000)




  return () => clearInterval(id)
}, [running])


  useEffect(() => {
    if(seconds == 0)
    {
      playSound();
      setRunning(false)
      setSeconds(data[mode] * 60)
    
    }
  }, [seconds])

 const audioRef = useRef(null)

  const playSound = () => {
    audioRef.current.currentTime = 0;
    audioRef.current.play();
  };
  return (
  <>
     <audio ref={audioRef} src="/sounds/alarm.mp3" />
    
    <Header />
    <div className="timer-component">
      <div className="settings-button">
        <SettingsButtons name="pomodoro" setRun={setRunning} data={data} setSeconds={setSeconds} setMode={setMode} cls = {mode == "pomodoro" ? "active" : ""} />
       <SettingsButtons name="short" setRun={setRunning} data={data} setSeconds={setSeconds} setMode={setMode} cls = {mode == "short" ? "active" : ""} />
       <SettingsButtons name="long" setRun={setRunning} data={data} setSeconds={setSeconds} setMode={setMode} cls = {mode == "long" ? "active" : ""}  />
       </div>
      <div className="timer-container">
         <Timer timeLeft={seconds}/>
      </div>
      <div className="start-stop-container">
               <StartStopButton setRunning={setRunning} status={running}/>
               <ResetButton name={mode} setRun={setRunning} data={data} setSeconds={setSeconds} setMode={setMode}/>
                <button onClick={() => setSettingsOpen(true)}>
        open settings
      </button>

      {settingsOpen && (
        <SettingsModal onClose={() => setSettingsOpen(false)} data={data} setData={setData} reset={settingChangeReset} />
      )}
      </div>
       
       
    

     
       
    </ div>
  </>
  )
}

export default App
