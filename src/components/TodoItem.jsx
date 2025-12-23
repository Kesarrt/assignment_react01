import React, { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

function TodoItem({ todo }) {
  const { deleteTodo } = useContext(TodoContext);

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', borderBottom: '1px solid #ddd' }}>
      <span>{todo.title}</span>
      <button onClick={() => deleteTodo(todo.id)} style={{ color: 'red' }}>Delete</button>
    </div>
  );
}

export default TodoItem;