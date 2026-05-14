import React, { useState } from "react";
import { deleteTask, toggleTaskStatus } from "../api/tasks";

const TaskItem = ({ task, fetchTasks }) => {
  const [checked, setChecked] = useState(task.completed);

  const handelDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const handelStatus = async (id) => {
    try {
      await toggleTaskStatus(id);
      setChecked(!checked);
      fetchTasks();
    } catch (error) {
      console.error("Error toggling task status:", error);
    }
  };

  return (
    <div key={task.id} className="task-item">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => handelStatus(task.id)}
      />

      <span className="task-title">{task.title} </span>
      <span className="task-status">{task.completed ? "Done" : "Pending"} </span>
      <span className="task-date">{new Date(task.createdAt).toLocaleDateString("en-GB")} </span>

      <button onClick={() => handelDeleteTask(task.id)}>Delete</button>
    </div>
  );
};

export default TaskItem;
