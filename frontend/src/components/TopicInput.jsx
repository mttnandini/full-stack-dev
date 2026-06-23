import { Sparkles } from "lucide-react";
import { useState } from "react";


const EXAMPLE_PROMPT = "What is n8n and how do businesses use it?";


export default function TopicInput({ onSubmit, isLoading }) {
  const [topic, setTopic] = useState(EXAMPLE_PROMPT);

  function handleSubmit(event) {
    event.preventDefault();
    const cleanedTopic = topic.trim();

    if (cleanedTopic) {
      onSubmit(cleanedTopic);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-5">
      <label
        htmlFor="topic"
        className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600"
      >
        Topic or question
      </label>

      <div className="mt-3 flex flex-col gap-3 lg:flex-row">
        <textarea
          id="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          placeholder="Example: What is n8n and how do businesses use it?"
          className="min-h-28 flex-1 resize-none rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 lg:w-64"
        >
          <Sparkles size={20} />
          {isLoading ? "Generating..." : "Generate Video Explanation"}
        </button>
      </div>
    </form>
  );
}
