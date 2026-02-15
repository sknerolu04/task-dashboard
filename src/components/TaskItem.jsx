import React from "react";

function TaskItem({ task, deleteTask, toggleTask }) {
  return (
    <div className={`task ${task.completed ? "completed" : ""}`}>
      <label className="task-left">
        <input
          type="checkbox"
          checked={!!task.completed}
          onChange={() => toggleTask(task.id)}
          aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
        />
        <span>{task.text}</span>
      </label>
      <button onClick={() => deleteTask(task.id)} aria-label="Delete task">Delete</button>
    </div>
  );
}

export default TaskItem;
