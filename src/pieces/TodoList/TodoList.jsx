import React from 'react'
import {useState} from 'react'
import Header from './components/Header'
import Input from './components/Input'
import DisplayTodo from './components/DisplayTodo'


const TodoList = () => {
  const [todos, setTodos] = useState([{
    name: "first task",
    id: crypto.randomUUID(),
    status: false
  }, {
    name: "second task",
    id: crypto.randomUUID(),
    status: false
  }])

  function onDelete(id)
  {
    setTodos(prev => prev.filter(item => item.id !== id))
  }
  return (
    
    <div className="todolist-outer-container">
      <Header>jj</Header>
      <Input set={setTodos}></Input>
      <DisplayTodo list={todos} del={onDelete} set={setTodos}></DisplayTodo>
    </div>
  )
}

export default TodoList