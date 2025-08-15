'use client';

import { useState } from 'react';
import { createTodo } from '../app/actions';

export function TodoListWithGlobalState({ modId, className, todos }) {
  const [newTodo, setNewTodo] = useState('');

  // In src/components/TodoList.js

const handleAddTodo = async (e) => {
  e.preventDefault();
  if (newTodo.trim() !== '') {
    // Ensure modId is passed here
    await createTodo(modId, className, newTodo); 
    setNewTodo('');
  }
};

  return (
    <div className="todo-list">
      <h5>To-Dos for {className}</h5>
      <form onSubmit={handleAddTodo}>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new to-do"
        />
        <button type="submit">Add To-Do</button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.text}</span>
          </li>
        ))}
      </ul>
      {todos.length === 0 && <p>No to-dos yet!</p>}
    </div>
  );
}