import { AlertCircle, BadgeCheck, Wand2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import HistorySidebar from "./components/HistorySidebar.jsx";
import TopicInput from "./components/TopicInput.jsx";
import VideoPlayer from "./components/VideoPlayer.jsx";


const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";


export default function App() {
  const [currentExplainer, setCurrentExplainer] = useState(null);
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const loadHistory = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/history`);

      if (!response.ok) {
        throw new Error("Could not load history.");
      }

      const historyItems = await response.json();
      setHistory(historyItems);
    } catch (error) {
      console.error(error);
    }
  }, []);

  async function handleGenerate(topic) {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch(`${API_BASE_URL}/generate-video-explainer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || "Generation failed.");
      }

      const explainer = await response.json();
      setCurrentExplainer(explainer);
      await loadHistory();
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,#dff5ff,transparent_32%),linear-gradient(135deg,#eef4ff_0%,#f8fbff_48%,#e9f0ff_100%)] px-4 py-6 md:px-8">
      <div className="pointer-events-none fixed left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-sky-300/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-6 xl:grid-cols-[1fr_360px]">
        <section className="space-y-6">
          <Hero />

          <TopicInput onSubmit={handleGenerate} isLoading={isLoading} />

          {errorMessage ? (
            <div className="flex items-start gap-3 rounded-3xl border border-red-200 bg-red-50 p-4 text-red-700">
              <AlertCircle className="mt-0.5 shrink-0" size={20} />
              <div>
                <p className="font-bold">Something went wrong</p>
                <p className="text-sm">{errorMessage}</p>
              </div>
            </div>
          ) : null}

          <VideoPlayer explainer={currentExplainer} />
        </section>

        <HistorySidebar
          history={history}
          onSelectHistory={setCurrentExplainer}
          onRefresh={loadHistory}
          selectedTopic={currentExplainer?.topic}
        />
      </div>
    </main>
  );
}


function Hero() {
  return (
    <header className="glass-card rounded-[2rem] p-6 md:p-8">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
            <Wand2 size={16} />
            AI explainer demo
          </div>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-950 md:text-6xl">
            ExplainMotion
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Turn any topic into a short animated explainer experience with
            simple scenes, characters, dialogue, and optional browser voiceover.
          </p>
        </div>

        <div className="rounded-3xl bg-white/90 p-5 ring-1 ring-slate-200">
          <div className="flex items-center gap-3 text-slate-800">
            <BadgeCheck className="text-emerald-500" size={24} />
            <div>
              <p className="font-black">No video API required</p>
              <p className="text-sm text-slate-500">
                React animations simulate the video player.
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
