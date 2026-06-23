import json
import os

from dotenv import load_dotenv
from openai import OpenAI

from schemas import ExplainerResponse


load_dotenv()


def _mock_n8n_response() -> ExplainerResponse:
    """Fallback demo response used when OPENAI_API_KEY is not configured."""

    return ExplainerResponse(
        topic="n8n",
        definition=(
            "n8n is a workflow automation tool that connects apps and "
            "automates tasks."
        ),
        business_use_case=(
            "Businesses use n8n to automate repetitive tasks like sending "
            "emails, updating CRM records, and moving data between systems."
        ),
        short_story_script=(
            "A busy operations team spends hours moving customer information "
            "between tools. An automation assistant introduces n8n, connects "
            "their apps, and turns the manual process into a reliable workflow."
        ),
        scenes=[
            {
                "scene_number": 1,
                "title": "The Problem",
                "visual": (
                    "A business team manually copying customer data from email "
                    "to CRM."
                ),
                "character": "Business Analyst",
                "dialogue": "I spend hours copying customer details every day.",
                "animation_hint": "Show tired employee and many open apps.",
                "voiceover": (
                    "First, the team has a repetitive manual task: moving "
                    "customer data from email into their CRM."
                ),
            },
            {
                "scene_number": 2,
                "title": "The AI + Automation Solution",
                "visual": "n8n connects Gmail, CRM, and Slack together.",
                "character": "Automation Assistant",
                "dialogue": "I can connect these tools and automate the work.",
                "animation_hint": "Show connected app boxes with arrows.",
                "voiceover": (
                    "Then n8n connects the apps and creates an automated path "
                    "for the data."
                ),
            },
            {
                "scene_number": 3,
                "title": "Business Result",
                "visual": (
                    "New customer email automatically creates CRM record and "
                    "sends Slack notification."
                ),
                "character": "Manager",
                "dialogue": "Now our team saves time and avoids manual errors.",
                "animation_hint": "Show smooth automated workflow.",
                "voiceover": (
                    "Finally, the workflow runs in the background, saving time "
                    "and reducing manual mistakes."
                ),
            },
        ],
        final_takeaway=(
            "n8n helps businesses automate workflows by connecting different "
            "applications without writing everything from scratch."
        ),
    )


def _mock_generic_response(topic: str) -> ExplainerResponse:
    """Simple local response for non-n8n topics during local demos."""

    cleaned_topic = topic.strip()
    return ExplainerResponse(
        topic=cleaned_topic,
        definition=(
            f"{cleaned_topic} is a concept or question that can be explained by "
            "breaking it into a clear problem, solution, and result."
        ),
        business_use_case=(
            f"A business could use {cleaned_topic} to clarify decisions, train "
            "teams, or communicate a process in a simple visual format."
        ),
        short_story_script=(
            f"A team is confused about {cleaned_topic}. A guide explains the "
            "core idea, shows how it works in a practical workflow, and ends "
            "with the most important lesson."
        ),
        scenes=[
            {
                "scene_number": 1,
                "title": "Start With the Question",
                "visual": f"A team looks at a whiteboard labeled '{cleaned_topic}'.",
                "character": "Curious Teammate",
                "dialogue": f"What does {cleaned_topic} really mean?",
                "animation_hint": "Show a question mark popping above the team.",
                "voiceover": (
                    f"We begin with the key question: what is {cleaned_topic}, "
                    "and why does it matter?"
                ),
            },
            {
                "scene_number": 2,
                "title": "Make It Practical",
                "visual": "A guide turns the abstract idea into three simple steps.",
                "character": "Explainer Guide",
                "dialogue": "Let's turn the idea into a useful workflow.",
                "animation_hint": "Show three cards sliding into place.",
                "voiceover": (
                    "Next, the idea becomes practical by showing the steps, "
                    "people, and tools involved."
                ),
            },
            {
                "scene_number": 3,
                "title": "Use the Lesson",
                "visual": "The team applies the explanation to a real business task.",
                "character": "Team Lead",
                "dialogue": "Now we know how to use this in our work.",
                "animation_hint": "Show the team celebrating a completed checklist.",
                "voiceover": (
                    "By the end, the team has a useful takeaway they can apply "
                    "right away."
                ),
            },
        ],
        final_takeaway=(
            f"The simplest way to understand {cleaned_topic} is to connect the "
            "definition to a real problem, a clear solution, and a useful result."
        ),
    )


def _build_prompt(topic: str) -> str:
    """Prompt OpenAI to return only the JSON shape that the frontend needs."""

    return f"""
Create a short animated business explainer for this topic or question:
{topic}

Return valid JSON only with this exact shape:
{{
  "topic": "short topic name",
  "definition": "one sentence simple definition",
  "business_use_case": "one to two sentences about how businesses use it",
  "short_story_script": "three to four sentence story arc",
  "scenes": [
    {{
      "scene_number": 1,
      "title": "short scene title",
      "visual": "what appears on screen",
      "character": "role name",
      "dialogue": "one sentence spoken by the character",
      "animation_hint": "simple browser animation idea",
      "voiceover": "one sentence narrator voiceover"
    }}
  ],
  "final_takeaway": "one sentence final takeaway"
}}

Rules:
- Create exactly 3 scenes.
- Keep the language simple for an interview demo.
- Avoid markdown, code fences, and extra commentary.
"""


def generate_explainer(topic: str) -> ExplainerResponse:
    """
    Generate a structured explainer.

    If OPENAI_API_KEY exists, the app asks OpenAI for JSON. Without a key, it
    returns a mock result so the project works immediately during local demos.
    """

    cleaned_topic = topic.strip()
    api_key = os.getenv("OPENAI_API_KEY")

    if not api_key:
        if "n8n" in cleaned_topic.lower():
            return _mock_n8n_response()
        return _mock_generic_response(cleaned_topic)

    client = OpenAI(api_key=api_key)
    completion = client.chat.completions.create(
        model=os.getenv("OPENAI_MODEL", "gpt-4o-mini"),
        messages=[
            {
                "role": "system",
                "content": (
                    "You create concise structured JSON for animated explainer "
                    "videos."
                ),
            },
            {"role": "user", "content": _build_prompt(cleaned_topic)},
        ],
        response_format={"type": "json_object"},
        temperature=0.7,
    )

    content = completion.choices[0].message.content or "{}"
    parsed = json.loads(content)
    return ExplainerResponse.model_validate(parsed)
