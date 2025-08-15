'use client';

import { useState } from 'react'; // <-- Ensure useState is imported
import Calendar from '../components/Calendar';
import { useMod } from '../context/ModContext';
import { updateTodoScheduledTime } from './actions';
import Snail from '../components/Snail'; // <-- Import the Snail component

export default function HomePageContent({ allTodos }) {
  const { selectedMod, setSelectedMod } = useMod();
  const [todos, setTodos] = useState(allTodos);

  const handleSelectMod = (e) => {
    setSelectedMod(e.target.value);
  };

  const filteredTodos = todos.filter(todo => todo.mod_id === selectedMod && !todo.scheduled_time);

  const handleDragStart = (e, todoId) => {
    e.dataTransfer.setData('todoId', todoId);
  };

  const handleUpdateTodoTime = async (todoId, scheduledTime) => {
    await updateTodoScheduledTime(todoId, scheduledTime);
    
    const updatedTodos = todos.map(todo => 
      String(todo.id) === todoId ? { ...todo, scheduled_time: scheduledTime } : todo
    );
    setTodos(updatedTodos);
  };

  return (
    <div>
      <h1>Welcome to Your Study Buddy!</h1>
      <p>Organize your time and boost your mental well-being.</p>

      <div className="mod-selector">
        <label htmlFor="mod-select">Select your Mod:</label>
        <select id="mod-select" value={selectedMod || ''} onChange={handleSelectMod}>
          <option value="">-- Please select a Mod --</option>
          {[1, 2, 3, 4, 5, 6, 7].map((mod) => (
            <option key={mod} value={String(mod)}>
              Mod {mod}
            </option>
          ))}
        </select>
      </div>
      <Snail /> {/* <-- Add the Snail component here */}
      <Calendar todos={todos} updateTodoScheduledTime={handleUpdateTodoTime} />

      {selectedMod && (
        <div className="unscheduled-todos">
          <h3>Unscheduled To-Dos for Mod {selectedMod}</h3>
          <ul className="unscheduled-list">
            {filteredTodos.map((todo) => (
              <li
                key={todo.id}
                draggable
                onDragStart={(e) => handleDragStart(e, todo.id)}
                className="draggable-todo"
              >
                {todo.text}
              </li>
            ))}
          </ul>
        </div>
      )}
   
    </div>
  );
}