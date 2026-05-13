import React, { useState } from "react";

const TaskItem = ({ task }) => {
  const [checked, setChecked] = useState(task.completed);

  const handelDeleteTask = (id) => {
    console.log("Delete task with id:", id);
  };

  const handelStatus = (id) => {
    setChecked(!checked);
    console.log("Toggle status for task with id:", id);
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
