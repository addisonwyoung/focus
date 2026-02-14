

import './App.css'
import PomoTimer from './pieces/Timer/PomoTimer'
import TodoList from './pieces/TodoList/TodoList'
import CalorieTracker from './pieces/CalorieTracker/CalorieTracker'
import Header from './pieces/Header/Header'
import './fancy.css'
function App() {


  return (
    <div className="god">
          <Header />
          <div className="main-app">

          <TodoList className="test"/>
          <PomoTimer />
          <CalorieTracker></CalorieTracker>
   
  </div>
    </div>
 

 
  )
}

export default App
