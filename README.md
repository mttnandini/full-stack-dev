# ExplainMotion

ExplainMotion is a full-stack AI explainer demo. A user enters any topic or
question, and the app generates a short animated "video" experience in the
browser.

For version 1, there is no real video-generation API. React, Tailwind CSS, and
Framer Motion render scene slides, avatars, dialogue bubbles, progress, player
controls, and optional browser text-to-speech voiceover.

## Features

- Topic input: "What is n8n and how do businesses use it?"
- FastAPI endpoint that returns structured explainer JSON
- Optional OpenAI JSON generation when `OPENAI_API_KEY` is available
- Local mock response when no API key is configured
- SQLite history of generated explainers
- Animated React video-player card
- Scene title, avatar, visual description, dialogue, animation hint, and
  voiceover text
- Play, pause, previous, next, progress bar, and scene voiceover controls
- History sidebar to replay previous explainers

## Project structure

```text
backend/
  main.py
  database.py
  schemas.py
  ai_service.py
  requirements.txt
  .env.example

frontend/
  index.html
  package.json
  vite.config.js
  eslint.config.js
  src/
    App.jsx
    main.jsx
    index.css
    components/
      TopicInput.jsx
      VideoPlayer.jsx
      SceneCard.jsx
      HistorySidebar.jsx
```

## Backend API

### `POST /generate-video-explainer`

Request:

```json
{
  "topic": "What is n8n and how do businesses use it?"
}
```

Response:

```json
{
  "topic": "n8n",
  "definition": "n8n is a workflow automation tool that connects apps and automates tasks.",
  "business_use_case": "Businesses use n8n to automate repetitive tasks like sending emails, updating CRM records, and moving data between systems.",
  "short_story_script": "A busy operations team spends hours moving customer information between tools. An automation assistant introduces n8n, connects their apps, and turns the manual process into a reliable workflow.",
  "scenes": [
    {
      "scene_number": 1,
      "title": "The Problem",
      "visual": "A business team manually copying customer data from email to CRM.",
      "character": "Business Analyst",
      "dialogue": "I spend hours copying customer details every day.",
      "animation_hint": "Show tired employee and many open apps.",
      "voiceover": "First, the team has a repetitive manual task: moving customer data from email into their CRM."
    }
  ],
  "final_takeaway": "n8n helps businesses automate workflows by connecting different applications without writing everything from scratch."
}
```

### `GET /history`

Returns recently generated explainers saved in SQLite.

## Run on Windows using Cursor terminal

Open two Cursor terminals: one for the backend and one for the frontend.

### 1. Start the backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The API runs at:

```text
http://127.0.0.1:8000
```

Optional OpenAI setup:

```powershell
copy .env.example .env
notepad .env
```

Then add your key:

```text
OPENAI_API_KEY=your_api_key_here
OPENAI_MODEL=gpt-4o-mini
```

If you skip this step, the backend still works by returning the local mock/demo
response.

### 2. Start the frontend

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually:

```text
http://localhost:5173
```

### 3. Use the app

1. Enter a topic or keep the default n8n example.
2. Click **Generate Video Explanation**.
3. Use play, pause, previous, and next controls.
4. Click **Speak scene** to hear the active scene with the browser Web Speech
   API.
5. Click a history item to replay a previously generated explainer.

## Development checks

Backend syntax check:

```powershell
cd backend
python -m compileall .
```

Frontend production build:

```powershell
cd frontend
npm run build
```