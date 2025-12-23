import React from 'react';
import { TodoProvider } from '../context/TodoContext';
import AddTodo from './AddTodo';
import TodoList from './TodoList';

function Todos() {
  return (
    <TodoProvider>
      <div style={{ maxWidth: '400px', margin: '20px auto', textAlign: 'center' }}>
        <h1>Global Todo App</h1>
        <AddTodo />
        <TodoList />
      </div>
    </TodoProvider>
  );
}

export default Todos;