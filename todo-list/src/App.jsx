import React, { useState } from 'react'
import './App.css'

const App = () => {

  const [input, setInput] = useState('');
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(-1);

  function addTodo() {
    if (editIndex === -1) {
      setTodos([...todos, { text: input, completed: false }]);
    } else {
      const updatedTodos = [...todos];
      updatedTodos[editIndex].text = input;
      setTodos(updatedTodos);
      setEditIndex(-1);
    }
    setInput('');
  }

  function editTodo(index) {
    setEditIndex(index);
    setInput(todos[index].text);
  }

  function deleteTodo(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  function toggleCompleted(index) {
    const updatedTodos = [...todos];
    updatedTodos[index].completed = !updatedTodos[index].completed;
    setTodos(updatedTodos);
  }

  return (
    <div className='container'>
      <h1>Todo List</h1>

      <input
        type="text"
        placeholder="Enter the task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addTodo}>
        {editIndex === -1 ? "Add" : "Update"}
      </button>

      {todos.map((todo, i) => (
        <div key={i} style={{ marginTop: "10px" }} className='todo'>
          <p
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              color: todo.completed ? "grey" : "black"
            }}
          >
            {todo.text}
          </p>

          <button onClick={() => toggleCompleted(i)}>
            {todo.completed ? "Undo" : "Mark Completed"}
          </button>

          <button onClick={() => editTodo(i)}>Edit</button>
          <button onClick={() => deleteTodo(i)}>Delete</button>

        </div>
      ))}
    </div>
  )
}

export default App;
