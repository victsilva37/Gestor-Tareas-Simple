const API_URL = import.meta.env.VITE_API_URL;

export interface Task {
  id: number;
  title: string;
  description?: string;
  estado: "pendiente" | "por_realizar" | "terminado";
}

export async function getTasks(): Promise<Task[]> {
  const res = await fetch(`${API_URL}/tasks`);
  return res.json();
}

export async function createTask(task: {
  title: string;
  description?: string;
}) {
  const res = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  return res.json();
}

export async function updateTaskEstado(
  id: number,
  estado: "pendiente" | "por_realizar" | "terminado"
) {
  const res = await fetch(`${API_URL}/tasks/${id}/estado?estado=${estado}`, {
    method: "PATCH",
  });
  return res.json();
}
