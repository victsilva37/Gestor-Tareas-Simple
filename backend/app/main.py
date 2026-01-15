from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.endpoints.tareas import router as tareas_router

app = FastAPI(title="Task Manager Pyme")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(tareas_router)

@app.get("/")
def read_root():
    return {"status": "API running"}
