from typing import List, Optional

from pydantic import BaseModel, Field


class GenerateVideoRequest(BaseModel):
    """Request body sent by the frontend when a user enters a topic."""

    topic: str = Field(
        ...,
        min_length=2,
        max_length=240,
        description="Topic or question to turn into an animated explainer.",
    )


class Scene(BaseModel):
    """One slide-like scene in the animated explainer."""

    scene_number: int
    title: str
    visual: str
    character: str
    dialogue: str
    animation_hint: str


class Explainer(BaseModel):
    """Structured AI response used by both the API and frontend."""

    topic: str
    definition: str
    business_use_case: str
    scenes: List[Scene]
    final_takeaway: str


class StoredExplainer(Explainer):
    """Explainer plus database metadata returned from API endpoints."""

    id: Optional[int] = None
    created_at: Optional[str] = None
