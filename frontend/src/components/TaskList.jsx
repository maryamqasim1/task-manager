import React, { useEffect, useState } from "react";
import { getTasks } from "../api/tasks";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setTasks(await getTasks());
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };

    fetchTasks();
  }, []);

  const handelAddTask = () => {
    console.log("Add task");
  };

  return (
    <div>
      <span>Task List</span>
      <button onClick={handelAddTask}>+</button>
      {tasks.map((x) => (
        <TaskItem key={x.id} task={x} />
      ))}
    </div>
  );
};

export default TaskList;
