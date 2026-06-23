import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import HistorySidebar from "./components/HistorySidebar.jsx";
import TopicInput from "./components/TopicInput.jsx";
import VideoPlayer from "./components/VideoPlayer.jsx";


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";


export default function App() {
  const [history, setHistory] = useState([]);
  const [currentExplainer, setCurrentExplainer] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchHistory();
  }, []);

  async function fetchHistory() {
    try {
      const response = await fetch(`${API_BASE_URL}/history`);
      if (!response.ok) {
        throw new Error("Could not load history.");
      }

      const data = await response.json();
      setHistory(data);
      if (!currentExplainer && data.length > 0) {
        setCurrentExplainer(data[0]);
      }
    } catch (err) {
      // History is helpful but not required for generating a new explainer.
      console.error(err);
    }
  }

  async function handleGenerate(topic) {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/generate-video-explainer`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic: topic.trim() }),
      });

      if (!response.ok) {
        throw new Error("The backend could not generate an explainer.");
      }

      const explainer = await response.json();
      setCurrentExplainer(explainer);
      setHistory((items) => [
        explainer,
        ...items.filter((item) => item.id !== explainer.id),
      ]);
    } catch (err) {
      setError(
        err.message ||
          "Something went wrong. Confirm the FastAPI backend is running.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[linear-gradient(135deg,#eef4ff_0%,#f7f3ff_45%,#ecfeff_100%)]">
      <div className="pointer-events-none fixed -left-20 top-16 h-72 w-72 rounded-full bg-violet-300/40 blur-3xl" />
      <div className="pointer-events-none fixed -right-16 bottom-16 h-80 w-80 rounded-full bg-blue-300/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-3 inline-flex rounded-full border border-violet-200 bg-white/70 px-4 py-2 text-sm font-bold text-violet-700 shadow-sm">
              AI explainer video prototype
            </div>
            <h1 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">
              Explain<span className="text-violet-600">Motion</span>
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
              Turn any topic into a short animated explainer experience with
              scene cards, characters, transitions, controls, and optional
              browser voiceover.
            </p>
          </motion.div>

          <div className="rounded-3xl border border-white/70 bg-white/80 p-4 text-sm text-slate-600 shadow-lg">
            <p className="font-bold text-slate-900">Backend</p>
            <p>{API_BASE_URL}</p>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <div className="space-y-6 lg:sticky lg:top-6 lg:self-start">
            <TopicInput isLoading={isLoading} onGenerate={handleGenerate} />
            <HistorySidebar
              history={history}
              selectedId={currentExplainer?.id}
              onSelect={setCurrentExplainer}
            />
          </div>

          <div className="space-y-4">
            {error && (
              <div className="rounded-3xl border border-red-200 bg-red-50 p-4 font-semibold text-red-700">
                {error}
              </div>
            )}
            <VideoPlayer explainer={currentExplainer} />
          </div>
        </div>
      </div>
    </main>
  );
}
