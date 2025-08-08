'use client';

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const generateTimeSlots = (startHour, endHour) => {
  const timeSlots = [];
  let currentHour = startHour;
  while (currentHour <= endHour) {
    const isPM = currentHour >= 12;
    const hour = currentHour > 12 ? currentHour - 12 : currentHour;
    const minutes = '30';
    timeSlots.push(`${hour}:${minutes} ${isPM ? 'PM' : 'AM'}`);
    currentHour++;
  }
  return timeSlots;
};

export default function Calendar({ todos, updateTodoScheduledTime }) {
  const timeSlots = generateTimeSlots(14, 21);

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, time, day) => {
    e.preventDefault();
    const todoId = e.dataTransfer.getData('todoId');
    const scheduledTime = `${day} at ${time}`;
    updateTodoScheduledTime(todoId, scheduledTime);
  };

  const getScheduledTodos = (time, day) => {
    const scheduledTime = `${day} at ${time}`;
    return todos.filter(todo => todo.scheduled_time === scheduledTime);
  };

  return (
    <div className="calendar">
      <h2>After School Schedule</h2>
      <div className="schedule-container">
        <div className="time-column">
          {timeSlots.map((time, index) => (
            <div key={index} className="time-label">
              {time}
            </div>
          ))}
        </div>
        <div className="day-grid-container">
          <div className="day-headers">
            {daysOfWeek.map((day, index) => (
              <div key={index} className="day-header">
                {day.substring(0, 3)}
              </div>
            ))}
          </div>
          <div className="schedule-grid">
            {timeSlots.map((time, timeIndex) =>
              daysOfWeek.map((day, dayIndex) => (
                <div
                  key={`${timeIndex}-${dayIndex}`}
                  className="schedule-cell"
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, time, day)}
                >
                  {getScheduledTodos(time, day).map(todo => (
                    <div key={todo.id} className="scheduled-todo">
                      {todo.text}
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}