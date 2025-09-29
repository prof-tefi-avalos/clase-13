import React from "react";

const TaskCard = ({task}) => {
  return (
    <article>
      <h3>{task.name}</h3>
      <p>{task.description}</p>
    </article>
  );
};

export default TaskCard;
