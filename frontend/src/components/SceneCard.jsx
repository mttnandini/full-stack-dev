import { motion } from "framer-motion";


const avatarStyles = [
  { emoji: "👩‍💼", color: "from-violet-500 to-fuchsia-500" },
  { emoji: "🤖", color: "from-blue-500 to-cyan-500" },
  { emoji: "🧑‍💻", color: "from-emerald-500 to-teal-500" },
  { emoji: "🚀", color: "from-orange-500 to-amber-500" },
  { emoji: "💡", color: "from-indigo-500 to-purple-500" },
];


export default function SceneCard({ scene, sceneIndex }) {
  const avatar = avatarStyles[sceneIndex % avatarStyles.length];

  return (
    <motion.article
      key={scene.scene_number}
      className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-slate-950 p-6 text-white shadow-2xl shadow-blue-950/30"
      initial={{ opacity: 0, scale: 0.96, x: 30 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.96, x: -30 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,0.45),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(37,99,235,0.35),_transparent_30%)]" />
      <div className="absolute right-8 top-8 h-28 w-28 rounded-full bg-white/10 blur-2xl" />

      <div className="relative grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-blue-100">
            <span>Scene {scene.scene_number}</span>
            <span>•</span>
            <span>{scene.title}</span>
          </div>

          <motion.div
            className={`mb-5 flex h-28 w-28 items-center justify-center rounded-[2rem] bg-gradient-to-br ${avatar.color} text-6xl shadow-xl`}
            animate={{ y: [0, -8, 0], rotate: [0, -2, 2, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            {avatar.emoji}
          </motion.div>

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">
            {scene.character}
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            {scene.title}
          </h2>
        </div>

        <div className="space-y-4">
          <motion.div
            className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200">
              Visual
            </p>
            <p className="text-lg leading-relaxed text-white">{scene.visual}</p>
          </motion.div>

          <motion.div
            className="relative rounded-3xl bg-white p-5 text-slate-900 shadow-xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <div className="absolute -left-2 top-8 h-5 w-5 rotate-45 bg-white" />
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-violet-600">
              Dialogue / voiceover
            </p>
            <p className="text-xl font-bold leading-relaxed">"{scene.dialogue}"</p>
          </motion.div>

          <motion.div
            className="rounded-3xl border border-amber-200/30 bg-amber-300/15 p-4 text-amber-50"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <span className="font-bold">Animation hint:</span>{" "}
            {scene.animation_hint}
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}
