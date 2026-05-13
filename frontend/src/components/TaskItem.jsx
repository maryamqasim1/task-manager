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
    <div key={task.id}>
      <input
        type="checkbox"
        checked={checked}
        onChange={() => handelStatus(task.id)}
      />

      <span>{task.title} </span>
      <span>{task.completed ? "Done" : "Pending"} </span>
      <span>{new Date(task.createdAt).toLocaleDateString("en-GB")} </span>

      <button onClick={() => handelDeleteTask(task.id)}>Delete</button>
      <hr />
    </div>
  );
};

export default TaskItem;
