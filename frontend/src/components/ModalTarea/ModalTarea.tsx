import { useState } from "react";
import "./ModalTarea.css";
import { createTask } from "../../api/tareas";

interface Props {
  onClose: () => void;
  onSaved: () => void;
}

export default function ModalTarea({ onClose, onSaved }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSave = async () => {
    if (!title.trim()) return;

    await createTask({ title, description });
    onSaved();
    onClose();
  };

   return (
    <div className="overlay">
      <div className="modal">
        <h3>Nueva tarea</h3>

        <input
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Descripción"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="actions">
          <button onClick={handleSave}>Guardar</button>
          <button onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}


