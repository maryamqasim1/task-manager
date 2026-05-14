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
    <div className="task-form">
      <label>Task Name </label>

      <div className="input-group">
        <input
          type="text"
          maxLength={30}
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          placeholder="Enter a task..."
        />

        <button onClick={handelAddTask}>Add</button>
      </div>
    </div>
  );
};

export default AddTaskForm;
