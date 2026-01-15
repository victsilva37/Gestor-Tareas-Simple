import { useEffect, useState } from "react";
import ModalTarea from "../ModalTarea/ModalTarea";
import { getTasks, updateTaskEstado, type Task } from "../../api/tareas";

export default function BotonCrearTarea(){
   const [tasks, setTasks] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);

  const loadTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);


  const [filter, setFilter] = useState<"todas" | "pendientes" | "completadas">(
    "todas"
  );

  const filteredTasks = tasks.filter((task) => {
    if (filter === "todas") return true;
    if (filter === "pendientes") return task.estado !== "terminado";
    if (filter === "completadas") return task.estado === "terminado";
    return true;
  });


  return (
    <>
      <button onClick={() => setShowModal(true)}>Nueva tarea</button>

      {showModal && (
        <ModalTarea
          onClose={() => setShowModal(false)}
          onSaved={loadTasks}
        />
      )}

      <select value={filter} onChange={(e) => setFilter(e.target.value as any)}>
        <option value="todas">Todas</option>
        <option value="pendientes">Pendientes</option>
        <option value="completadas">Completadas</option>
      </select>


      <table>
        <thead>
          <tr>
            <th>Título</th>
            <th>Descripción</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {filteredTasks.map((task) => (

            <tr key={task.id}>
              <td>{task.id}</td>
              <td>{task.title}</td>
              <td>{task.description}</td>
              <td>
                <select
                  value={task.estado}
                  onChange={async (e) => {
                    await updateTaskEstado(
                      task.id,
                      e.target.value as Task["estado"]
                    );
                    loadTasks();
                  }}
                >
                  <option value="pendiente">Pendiente</option>
                  <option value="por_realizar">Por realizar</option>
                  <option value="terminado">Terminado</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </>
  );
}