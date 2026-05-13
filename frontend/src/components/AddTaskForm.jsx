import React, { useState } from "react";
import { addTask } from "../api/tasks";

const AddTaskForm = ({ fetchTasks }) => {
  const [taskName, setTaskName] = useState("");

  const handelAddTask = async () => {
    try {
      if (!taskName.trim()) {
        alert("Task name cannot be empty");
        return;
      }

      await addTask(taskName);
      fetchTasks();
      setTaskName("");
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  return (
    <div>
      <label>Task Name </label>
      <input
        type="text"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />
      <button onClick={handelAddTask}>Add</button>
    </div>
  );
};

export default AddTaskForm;
