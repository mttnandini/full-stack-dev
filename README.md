# ExplainMotion

ExplainMotion is a full-stack AI video explainer prototype. A user enters any
topic or question, and the app creates a short animated explainer experience in
the browser.

For version 1, ExplainMotion does **not** call real video generation APIs. The
frontend renders a video-like player with animated React scene cards, character
avatars, emojis, transitions, controls, a progress bar, and optional browser
text-to-speech voiceover.

## What it generates

For each topic, the backend returns:

1. Simple definition
2. Business use case
3. Short story script through scene dialogue
4. Scene-by-scene animated explanation
5. Voiceover text for each scene
6. Final takeaway

## Tech stack

### Frontend

- React + Vite
- Tailwind CSS
- Framer Motion
- Web Speech API for optional text-to-speech

### Backend

- Python FastAPI
- SQLite
- Pydantic models
- CORS enabled for Vite

### AI behavior

- If `OPENAI_API_KEY` is available, the backend asks OpenAI for structured JSON.
- If `OPENAI_API_KEY` is not available, the backend returns a mock response.
- The default input demonstrates: `What is n8n and how do businesses use it?`

## Project structure

```text
backend/
  ai_service.py
  database.py
  main.py
  requirements.txt
  schemas.py

frontend/
  index.html
  package.json
  vite.config.js
  src/
    App.jsx
    index.css
    main.jsx
    components/
      HistorySidebar.jsx
      SceneCard.jsx
      TopicInput.jsx
      VideoPlayer.jsx
```

## API endpoints

### `POST /generate-video-explainer`

Request:

```json
{
  "topic": "What is n8n and how do businesses use it?"
}
```

Response shape:

```json
{
  "id": 1,
  "created_at": "2026-06-23 02:51:00",
  "topic": "n8n",
  "definition": "n8n is a workflow automation tool that connects apps and automates tasks.",
  "business_use_case": "Businesses use n8n to automate repetitive tasks like sending emails, updating CRM records, and moving data between systems.",
  "scenes": [
    {
      "scene_number": 1,
      "title": "The Problem",
      "visual": "A business team manually copying customer data from email to CRM.",
      "character": "Business Analyst",
      "dialogue": "I spend hours copying customer details every day.",
      "animation_hint": "Show tired employee and many open apps."
    }
  ],
  "final_takeaway": "n8n helps businesses automate workflows by connecting different applications without writing everything from scratch."
}
```

### `GET /history`

Returns the most recent generated explainers stored in SQLite.

## Run on Windows using Cursor terminal

Open two Cursor terminals: one for the backend and one for the frontend.

### 1. Start the backend

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload
```

The backend runs at:

```text
http://localhost:8000
```

Optional OpenAI setup in the same backend terminal:

```powershell
$env:OPENAI_API_KEY="your_api_key_here"
uvicorn main:app --reload
```

If you skip the API key, the app still works with mock demo content.

### 2. Start the frontend

In a second Cursor terminal:

```powershell
cd frontend
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

Open that URL in your browser, enter a topic, and click
**Generate Video Explanation**.

## Useful development commands

Backend health check:

```powershell
curl http://localhost:8000/
```

Frontend production build:

```powershell
cd frontend
npm run build
```

## Learning notes

- `backend/schemas.py` defines the exact data shape shared by the API and UI.
- `backend/ai_service.py` is the only place that knows whether content comes
  from OpenAI or from mock data.
- `backend/database.py` stores explainers in SQLite so the history sidebar can
  reload previous generations.
- `frontend/src/components/VideoPlayer.jsx` handles autoplay, progress,
  previous/next controls, and text-to-speech.
- `frontend/src/components/SceneCard.jsx` turns each scene into a video-like
  animated slide.