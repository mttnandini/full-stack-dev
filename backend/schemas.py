from typing import List

from pydantic import BaseModel, Field


class ExplainerRequest(BaseModel):
    """Request body sent by the React app when a user submits a topic."""

    topic: str = Field(..., min_length=2, max_length=200)


class Scene(BaseModel):
    """One animated slide in the browser-based video experience."""

    scene_number: int
    title: str
    visual: str
    character: str
    dialogue: str
    animation_hint: str
    voiceover: str | None = None


class ExplainerResponse(BaseModel):
    """Structured response returned by either OpenAI or the local mock service."""

    topic: str
    definition: str
    business_use_case: str
    short_story_script: str
    scenes: List[Scene]
    final_takeaway: str


class HistoryItem(BaseModel):
    """A saved explainer shown in the history sidebar."""

    id: int
    created_at: str
    explainer: ExplainerResponse
