import React, { useEffect, useState } from "react";
import { getTasks } from "../api/tasks";
import TaskItem from "./TaskItem";
import AddTaskForm from "./AddTaskForm";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const fetchTasks = async () => {
    try {
      setTasks(await getTasks());
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="app">
      <div className="header">
        <span>Task List</span>
        <button onClick={() => setShowForm(!showForm)}>+</button>
      </div>

      <div className="task-container">
        {tasks.map((x) => (
          <TaskItem key={x.id} task={x} fetchTasks={fetchTasks} />
        ))}
      </div>

      {showForm && <AddTaskForm fetchTasks={fetchTasks} />}
    </div>
  );
};

export default TaskList;
