import "./App.css";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import { useState, useEffect } from "react";

const initialTasks = [
  { name: "Tarea 1", description: "Esta es la descripción de la tarea" },
  { name: "Tarea 2", description: "Esta es la descripción de la tarea 2" },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);

  useEffect(() => {
    console.log("App montada", tasks)
  },[])

  const handleAddTask = (newTask) => {
    newTask.id = Date.now();

    setTasks(prev => [newTask, ...prev])
  };

  return (
    <>
      <AddTask onAdd={handleAddTask} />
      <TaskList tasks={tasks} />
    </>
  );
}

export default App;
