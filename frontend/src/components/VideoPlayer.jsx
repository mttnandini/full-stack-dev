import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

import SceneCard from "./SceneCard.jsx";


const SCENE_DURATION_MS = 5000;


export default function VideoPlayer({ explainer }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const scenes = explainer?.scenes ?? [];
  const activeScene = scenes[currentIndex];

  const progressPercent = useMemo(() => {
    if (!scenes.length) {
      return 0;
    }

    return ((currentIndex + 1) / scenes.length) * 100;
  }, [currentIndex, scenes.length]);

  const goToPreviousScene = useCallback(() => {
    setCurrentIndex((index) =>
      index === 0 ? scenes.length - 1 : index - 1,
    );
  }, [scenes.length]);

  const goToNextScene = useCallback(() => {
    setCurrentIndex((index) =>
      index === scenes.length - 1 ? 0 : index + 1,
    );
  }, [scenes.length]);

  const stopVoiceover = useCallback(() => {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
  }, []);

  const speakActiveScene = useCallback(() => {
    if (!activeScene || !("speechSynthesis" in window)) {
      return;
    }

    stopVoiceover();

    const voiceoverText =
      activeScene.voiceover ||
      `${activeScene.title}. ${activeScene.dialogue}. ${activeScene.visual}`;
    const utterance = new SpeechSynthesisUtterance(voiceoverText);
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, [activeScene, stopVoiceover]);

  useEffect(() => {
    setCurrentIndex(0);
    setIsPlaying(true);
    stopVoiceover();
  }, [explainer, stopVoiceover]);

  useEffect(() => {
    if (!isPlaying || !scenes.length) {
      return undefined;
    }

    const timerId = window.setTimeout(goToNextScene, SCENE_DURATION_MS);
    return () => window.clearTimeout(timerId);
  }, [currentIndex, goToNextScene, isPlaying, scenes.length]);

  useEffect(() => {
    return () => stopVoiceover();
  }, [stopVoiceover]);

  if (!explainer || !activeScene) {
    return (
      <section className="glass-card grid min-h-[560px] place-items-center rounded-[2rem] p-8 text-center">
        <div>
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-sky-100 text-4xl">
            🎬
          </div>
          <h2 className="mt-5 text-2xl font-black text-slate-950">
            Your animated explainer will appear here
          </h2>
          <p className="mt-3 max-w-xl text-slate-600">
            Enter a topic, generate an explainer, then play through the animated
            browser scenes with optional voiceover.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="glass-card rounded-[2rem] p-4 md:p-6">
      <div className="mb-5 grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">
            ExplainMotion video
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            {explainer.topic}
          </h1>
        </div>

        <div className="rounded-3xl bg-slate-950 p-4 text-white">
          <p className="text-xs uppercase tracking-[0.22em] text-sky-200">
            Final takeaway
          </p>
          <p className="mt-2 text-sm leading-6">{explainer.final_takeaway}</p>
        </div>
      </div>

      <div className="mb-5 grid gap-3 md:grid-cols-3">
        <InfoPill title="Simple definition" text={explainer.definition} />
        <InfoPill title="Business use case" text={explainer.business_use_case} />
        <InfoPill title="Short story script" text={explainer.short_story_script} />
      </div>

      <SceneCard scene={activeScene} sceneIndex={currentIndex} />

      <div className="mt-5">
        <div className="h-3 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-500 to-violet-500 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="text-sm font-semibold text-slate-600">
            Scene {currentIndex + 1} of {scenes.length}
          </p>

          <div className="flex flex-wrap gap-2">
            <ControlButton onClick={goToPreviousScene} label="Previous">
              <SkipBack size={18} />
            </ControlButton>
            <ControlButton
              onClick={() => setIsPlaying((playing) => !playing)}
              label={isPlaying ? "Pause" : "Play"}
              isPrimary
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </ControlButton>
            <ControlButton onClick={goToNextScene} label="Next">
              <SkipForward size={18} />
            </ControlButton>
            <ControlButton
              onClick={isSpeaking ? stopVoiceover : speakActiveScene}
              label={isSpeaking ? "Stop voiceover" : "Speak scene"}
            >
              {isSpeaking ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </ControlButton>
          </div>
        </div>
      </div>
    </section>
  );
}


function InfoPill({ title, text }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white/80 p-4">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
        {title}
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-700">{text}</p>
    </div>
  );
}


function ControlButton({ children, label, onClick, isPrimary = false }) {
  const styles = isPrimary
    ? "bg-slate-950 text-white shadow-lg shadow-slate-900/20 hover:bg-slate-800"
    : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition hover:-translate-y-0.5 ${styles}`}
    >
      {children}
      {label}
    </button>
  );
}
