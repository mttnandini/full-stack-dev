import asyncio
import json
import os
from typing import Any, Dict

from schemas import Explainer


SYSTEM_PROMPT = """
You create short animated business explainers for a browser-based video player.
Return only valid JSON. Do not include Markdown fences or commentary.
The JSON must contain:
topic, definition, business_use_case, scenes, final_takeaway.
Each scene must contain:
scene_number, title, visual, character, dialogue, animation_hint.
Keep the language clear, friendly, and suitable for an interview demo.
"""


def mock_explainer(topic: str) -> Explainer:
    """Fallback content used when OPENAI_API_KEY is not available."""

    normalized = topic.strip() or "n8n"
    is_n8n = "n8n" in normalized.lower()

    if is_n8n:
        payload: Dict[str, Any] = {
            "topic": "n8n",
            "definition": (
                "n8n is a workflow automation tool that connects apps and "
                "automates tasks."
            ),
            "business_use_case": (
                "Businesses use n8n to automate repetitive tasks like sending "
                "emails, updating CRM records, and moving data between systems."
            ),
            "scenes": [
                {
                    "scene_number": 1,
                    "title": "The Problem",
                    "visual": (
                        "A business team manually copying customer data from "
                        "email to CRM."
                    ),
                    "character": "Business Analyst",
                    "dialogue": "I spend hours copying customer details every day.",
                    "animation_hint": "Show tired employee and many open apps.",
                },
                {
                    "scene_number": 2,
                    "title": "The AI + Automation Solution",
                    "visual": "n8n connects Gmail, CRM, and Slack together.",
                    "character": "Automation Assistant",
                    "dialogue": "I can connect these tools and automate the work.",
                    "animation_hint": "Show connected app boxes with arrows.",
                },
                {
                    "scene_number": 3,
                    "title": "Business Result",
                    "visual": (
                        "New customer email automatically creates a CRM record "
                        "and sends a Slack notification."
                    ),
                    "character": "Manager",
                    "dialogue": (
                        "Now our team saves time and avoids manual errors."
                    ),
                    "animation_hint": "Show smooth automated workflow.",
                },
            ],
            "final_takeaway": (
                "n8n helps businesses automate workflows by connecting "
                "different applications without writing everything from scratch."
            ),
        }
        return Explainer.model_validate(payload)

    # This generic mock keeps the app useful for demos even without an API key.
    return Explainer(
        topic=normalized,
        definition=(
            f"{normalized} is the main idea or question we are turning into a "
            "simple animated explanation."
        ),
        business_use_case=(
            f"A business could use {normalized} to explain a complex process, "
            "align a team, or help customers understand value faster."
        ),
        scenes=[
            {
                "scene_number": 1,
                "title": "Start With the Challenge",
                "visual": (
                    "A team looks at a whiteboard filled with confusing notes "
                    "and open questions."
                ),
                "character": "Curious Teammate",
                "dialogue": f"I understand parts of {normalized}, but I need the big picture.",
                "animation_hint": "Show question bubbles floating above a team.",
            },
            {
                "scene_number": 2,
                "title": "Make the Idea Visual",
                "visual": (
                    "The messy notes transform into three clear cards with "
                    "labels, arrows, and icons."
                ),
                "character": "Explainer Guide",
                "dialogue": "Let's break it into a simple story with steps.",
                "animation_hint": "Animate cards snapping into a clean sequence.",
            },
            {
                "scene_number": 3,
                "title": "Turn Insight Into Action",
                "visual": (
                    "The team uses the explanation to choose the next action "
                    "with confidence."
                ),
                "character": "Team Lead",
                "dialogue": "Now everyone knows what it means and why it matters.",
                "animation_hint": "Show a bright takeaway badge and a progress arrow.",
            },
        ],
        final_takeaway=(
            f"{normalized} becomes easier to understand when it is explained "
            "as a short visual story with a clear business outcome."
        ),
    )


async def generate_explainer(topic: str) -> Explainer:
    """
    Generate explainer JSON with OpenAI when configured.

    The OpenAI SDK call is wrapped in asyncio.to_thread because the SDK client
    is synchronous. FastAPI can still serve other requests while it runs.
    """

    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        return mock_explainer(topic)

    try:
        payload = await asyncio.to_thread(_generate_with_openai, topic, api_key)
        return Explainer.model_validate(payload)
    except Exception:
        # Keep the demo working if the API is unavailable or returns malformed JSON.
        return mock_explainer(topic)


def _generate_with_openai(topic: str, api_key: str) -> Dict[str, Any]:
    """Call OpenAI and parse the model's JSON response."""

    from openai import OpenAI

    client = OpenAI(api_key=api_key)
    response = client.chat.completions.create(
        model=os.getenv("OPENAI_MODEL", "gpt-4o-mini"),
        temperature=0.7,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {
                "role": "user",
                "content": (
                    "Create a 3 to 5 scene animated explainer for this topic "
                    f"or question: {topic}"
                ),
            },
        ],
    )

    content = response.choices[0].message.content or "{}"
    return json.loads(content)
