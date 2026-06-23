import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

import SceneCard from "./SceneCard.jsx";


const SCENE_DURATION_MS = 5000;


export default function VideoPlayer({ explainer }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const scenes = explainer?.scenes ?? [];
  const currentScene = scenes[currentIndex];

  const voiceoverText = useMemo(() => {
    if (!currentScene) {
      return "";
    }

    return `${currentScene.title}. ${currentScene.visual}. ${currentScene.dialogue}`;
  }, [currentScene]);

  useEffect(() => {
    setCurrentIndex(0);
    setIsPlaying(false);
    window.speechSynthesis?.cancel();
  }, [explainer?.id]);

  useEffect(() => {
    if (!isPlaying || scenes.length === 0) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setCurrentIndex((index) => {
        if (index >= scenes.length - 1) {
          setIsPlaying(false);
          return index;
        }

        return index + 1;
      });
    }, SCENE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [currentIndex, isPlaying, scenes.length]);

  if (!explainer || !currentScene) {
    return (
      <div className="grid min-h-[420px] place-items-center rounded-[2rem] border border-dashed border-slate-300 bg-white/70 p-10 text-center">
        <div>
          <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-3xl bg-violet-100 text-3xl">
            🎬
          </div>
          <h2 className="text-2xl font-black text-slate-800">
            Your animated explainer will appear here
          </h2>
          <p className="mt-2 max-w-md text-slate-500">
            Enter a topic, generate scene data, and use the browser player to
            preview the story.
          </p>
        </div>
      </div>
    );
  }

  const progressPercent = ((currentIndex + 1) / scenes.length) * 100;

  function goToPrevious() {
    setCurrentIndex((index) => Math.max(index - 1, 0));
  }

  function goToNext() {
    setCurrentIndex((index) => Math.min(index + 1, scenes.length - 1));
  }

  function speakScene() {
    if (!("speechSynthesis" in window)) {
      alert("Text-to-speech is not available in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(voiceoverText);
    utterance.rate = 0.95;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }

  return (
    <section className="space-y-5">
      <div className="rounded-[2rem] border border-white/70 bg-white/90 p-5 shadow-xl shadow-blue-900/10">
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
              Generated explainer
            </p>
            <h1 className="mt-1 text-3xl font-black text-slate-900">
              {explainer.topic}
            </h1>
          </div>
          <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-600">
            {currentIndex + 1} / {scenes.length} scenes
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <InfoBlock title="Simple definition" text={explainer.definition} />
          <InfoBlock title="Business use case" text={explainer.business_use_case} />
        </div>
      </div>

      <div>
        <AnimatePresence mode="wait">
          <SceneCard
            key={currentScene.scene_number}
            scene={currentScene}
            sceneIndex={currentIndex}
          />
        </AnimatePresence>
      </div>

      <div className="rounded-[2rem] border border-white/70 bg-white/90 p-5 shadow-xl shadow-blue-900/10">
        <div className="mb-4 h-3 overflow-hidden rounded-full bg-slate-200">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-600"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.35 }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <ControlButton disabled={currentIndex === 0} onClick={goToPrevious}>
              Previous
            </ControlButton>
            <ControlButton onClick={() => setIsPlaying(true)}>Play</ControlButton>
            <ControlButton onClick={() => setIsPlaying(false)}>Pause</ControlButton>
            <ControlButton
              disabled={currentIndex === scenes.length - 1}
              onClick={goToNext}
            >
              Next
            </ControlButton>
          </div>

          <button
            className="rounded-2xl bg-slate-900 px-4 py-3 font-bold text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5"
            onClick={speakScene}
            type="button"
          >
            Speak this scene
          </button>
        </div>
      </div>

      <div className="rounded-[2rem] border border-emerald-200 bg-emerald-50 p-5 text-emerald-950">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
          Final takeaway
        </p>
        <p className="mt-2 text-lg font-semibold leading-relaxed">
          {explainer.final_takeaway}
        </p>
      </div>
    </section>
  );
}


function InfoBlock({ title, text }) {
  return (
    <div className="rounded-3xl bg-slate-50 p-4">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">
        {title}
      </p>
      <p className="mt-2 leading-relaxed text-slate-700">{text}</p>
    </div>
  );
}


function ControlButton({ children, disabled, onClick }) {
  return (
    <button
      className="rounded-2xl border border-slate-200 bg-white px-4 py-3 font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}
