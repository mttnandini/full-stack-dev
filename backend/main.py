from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from ai_service import generate_explainer
from database import init_db, list_history, save_explainer
from schemas import ExplainerRequest, ExplainerResponse, HistoryItem


app = FastAPI(
    title="ExplainMotion API",
    description="Backend API for AI-powered animated explainer experiences.",
    version="1.0.0",
)

# CORS lets the Vite dev server call the API from http://localhost:5173.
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


@app.on_event("startup")
def on_startup() -> None:
    """Ensure the SQLite database exists before requests are handled."""

    init_db()


@app.get("/")
def health_check() -> dict[str, str]:
    """Tiny endpoint that confirms the API is running."""

    return {"status": "ok", "service": "ExplainMotion API"}


@app.post("/generate-video-explainer", response_model=ExplainerResponse)
def generate_video_explainer(request: ExplainerRequest) -> ExplainerResponse:
    """Generate an explainer, save it to history, and return it to the UI."""

    try:
        explainer = generate_explainer(request.topic)
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Unable to generate explainer: {exc}",
        ) from exc

    save_explainer(explainer)
    return explainer


@app.get("/history", response_model=list[HistoryItem])
def get_history() -> list[HistoryItem]:
    """Return recently generated explainers for the sidebar."""

    return list_history()
