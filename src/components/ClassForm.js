'use client';

import { useState, useEffect } from 'react';
import { createClass } from '../app/actions';

export default function ClassForm({ modId, classNumber, initialClassName }) {
  const [className, setClassName] = useState(initialClassName || '');

  // In src/components/ClassForm.js

const handleSubmit = async (e) => {
    e.preventDefault();
    // Ensure modId is passed here
    await createClass(modId, classNumber, className); 
    alert('Class saved!');
  };

  return (
    <div className="class-form">
      <h4>Class {classNumber}</h4>
      <form onSubmit={handleSubmit}>
        <label htmlFor={`class-name-${classNumber}`}>Class Name:</label>
        <input
          type="text"
          id={`class-name-${classNumber}`}
          value={className}
          onChange={(e) => setClassName(e.target.value)}
          placeholder="e.g., Algebra II"
        />
        <button type="submit">Save Class</button>
      </form>
    </div>
  );
}