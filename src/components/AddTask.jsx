import { useState } from "react";

const AddTask = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name) return setError("El título es obligatorio");

    const nueva = {name: name, description: description}

    onAdd(nueva)

    setName("")
    setDescription("")
    setError("")
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Agregar tarea</h2>
      <div>
        <label htmlFor="name">Título</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ej: Comprar aceite"
        />
        <label htmlFor="description">Descripción</label>
        <input
          id="name"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Ej: Descripción de la tarea"
        />

        <button type="submit">Agregar</button>
      </div>
    </form>
  );
};


export default AddTask