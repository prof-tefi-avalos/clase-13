import React from 'react';
import TaskCard from './TaskCard';

const TaskList = ({tasks}) => {
    return(
        <article>
            {tasks.length === 0 && <p>No hay tareas, agregá la primera</p>}
            {tasks.map((tarea) => (
                <TaskCard task={tarea} />
            ))}
        </article>
    )
}

export default TaskList