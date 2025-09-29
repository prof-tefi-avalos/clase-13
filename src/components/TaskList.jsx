import React from 'react';
import TaskCard from './TaskCard';

const TaskList = () => {
    const tasks = [
        {name: "Tarea 1", description: "Esta es la descripción de la tarea"},
        {name: "Tarea 2", description: "Esta es la descripción de la tarea 2"}
    ]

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