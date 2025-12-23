import React, { useState, useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

function AddTodo() {
  const [text, setText] = useState('');
  const { addTodo } = useContext(TodoContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText(''); // Clear input
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Enter todo..."
      />
      <button type="submit">Add Todo</button>
    </form>
  );
}

export default AddTodo;