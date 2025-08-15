'use client';

import { useState } from 'react';

const tips = [
  "Study in short, focused bursts. The Pomodoro Technique (25 minutes of work, 5 minutes of rest) is a great way to stay productive.",
  "Teach a concept to someone else. If you can explain it clearly, you've mastered it.",
  "Don't just re-read your notes. Actively recall information from memory.",
  "Stay hydrated! Drinking water can help you stay focused and energized.",
  "Review new material within a day of learning it to help solidify your memory.",
  "Motivation is what gets you started. Habit is what keeps you going.",
  "Believe you can and you're halfway there.",
  "The only way to do great work is to love what you do.",
];

export default function Snail() {
  const [currentTip, setCurrentTip] = useState(tips[0]);

  const handleClick = () => {
    // Generate a random index to pick a new tip/quote
    const randomIndex = Math.floor(Math.random() * tips.length);
    setCurrentTip(tips[randomIndex]);
  };

  return (
    <div className="snail-container-horizontal">
      <div className="snail-icon" onClick={handleClick}>
        <span role="img" aria-label="snail" className="scale-150">🐌</span>
      </div>
      <div className="snail-speech-bubble">
        <p>{currentTip}</p>
      </div>
    </div>
  );
}