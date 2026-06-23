from contextlib import asynccontextmanager
from typing import List

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from ai_service import generate_explainer
from database import init_db, list_history, save_explainer
from schemas import GenerateVideoRequest, StoredExplainer


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize SQLite before the API starts receiving requests."""

    init_db()
    yield


app = FastAPI(
    title="ExplainMotion API",
    description="Generate animated AI explainer video scripts and scene data.",
    version="1.0.0",
    lifespan=lifespan,
)

# Vite uses port 5173 by default. The localhost variants help on Windows.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def health_check():
    """Tiny endpoint you can open in the browser to confirm the API is running."""

    return {"status": "ok", "app": "ExplainMotion API"}


@app.post("/generate-video-explainer", response_model=StoredExplainer)
async def generate_video_explainer(request: GenerateVideoRequest):
    """Generate scene-by-scene explainer data and save it to history."""

    explainer = await generate_explainer(request.topic)
    return save_explainer(explainer)


@app.get("/history", response_model=List[StoredExplainer])
def get_history():
    """Return recent generated explainers for the sidebar."""

    return list_history()
