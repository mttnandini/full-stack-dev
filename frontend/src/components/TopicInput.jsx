import { useState } from "react";
import { motion } from "framer-motion";


export default function TopicInput({ isLoading, onGenerate }) {
  const [topic, setTopic] = useState("What is n8n and how do businesses use it?");

  function handleSubmit(event) {
    event.preventDefault();
    onGenerate(topic);
  }

  return (
    <motion.form
      className="rounded-3xl border border-white/70 bg-white/90 p-5 shadow-xl shadow-blue-900/10 backdrop-blur"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
    >
      <label className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
        Your topic or question
      </label>

      <textarea
        className="min-h-28 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 p-4 text-lg text-slate-800 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
        placeholder="Example: What is n8n and how do businesses use it?"
        value={topic}
        onChange={(event) => setTopic(event.target.value)}
      />

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">
          ExplainMotion creates a definition, use case, scene script, voiceover,
          and takeaway.
        </p>
        <button
          className="rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-violet-500/25 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isLoading || topic.trim().length < 2}
          type="submit"
        >
          {isLoading ? "Generating..." : "Generate Video Explanation"}
        </button>
      </div>
    </motion.form>
  );
}
