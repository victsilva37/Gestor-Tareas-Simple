from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, Literal

router = APIRouter(prefix="/tasks", tags=["tasks"])

# --- "Base de datos" en memoria ---
tasks_db = []

# --- Schemas ---
class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = None

class Task(TaskCreate):
    id: int
    estado: Literal["pendiente", "por_realizar", "terminado"]

# --- Endpoints ---
@router.get("", response_model=list[Task])
def get_tasks():
    return tasks_db

@router.post("", response_model=Task)
def create_task(task: TaskCreate):
    new_task = {
        "id": len(tasks_db) + 1,
        "title": task.title,
        "description": task.description,
        "estado": "pendiente",
    }
    tasks_db.append(new_task)
    return new_task

@router.patch("/{task_id}/estado", response_model=Task)
def update_task_estado(
    task_id: int,
    estado: Literal["pendiente", "por_realizar", "terminado"]
):
    for task in tasks_db:
        if task["id"] == task_id:

            if task["estado"] == "terminado":
                raise HTTPException(
                    status_code=400,
                    detail="Una tarea terminada no puede modificarse"
                )

            task["estado"] = estado
            return task

    raise HTTPException(status_code=404, detail="Task not found")
