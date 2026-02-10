import React from 'react'
import {useState} from 'react'
import Header from './components/Header'
import Input from './components/Input'
import DisplayTodo from './components/DisplayTodo'


const TodoList = () => {
  const [todos, setTodos] = useState([{
    name: "hi first task",
    id: crypto.randomUUID()
  }, {
    name: "hi second task",
    id: crypto.randomUUID()
  }])

  function onDelete(id)
  {
    setTodos(prev => prev.filter(item => item.id !== id))
  }
  return (
    <div className="todolist-outer-container">
      <Header>jj</Header>
      <Input set={setTodos}></Input>
      <DisplayTodo list={todos} del={onDelete}></DisplayTodo>
    </div>
  )
}

export default TodoList