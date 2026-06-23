import { AnimatePresence, motion } from "framer-motion";


const sceneEmojis = ["🧩", "🤖", "📈", "💡", "🚀"];


export default function SceneCard({ scene, sceneIndex }) {
  const emoji = sceneEmojis[sceneIndex % sceneEmojis.length];

  return (
    <AnimatePresence mode="wait">
      <motion.article
        key={scene.scene_number}
        initial={{ opacity: 0, x: 48, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: -48, scale: 0.96 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative min-h-[430px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 p-6 text-white"
      >
        <motion.div
          className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-sky-400/30 blur-3xl"
          animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-20 left-10 h-52 w-52 rounded-full bg-violet-400/20 blur-3xl"
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        />

        <div className="relative z-10 flex h-full flex-col">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-200">
                Scene {scene.scene_number}
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
                {scene.title}
              </h2>
            </div>

            <motion.div
              aria-hidden="true"
              className="grid h-16 w-16 place-items-center rounded-3xl bg-white/15 text-4xl shadow-2xl ring-1 ring-white/20"
              animate={{ rotate: [-4, 4, -4], y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {emoji}
            </motion.div>
          </div>

          <div className="mt-8 grid flex-1 gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="rounded-3xl border border-white/15 bg-white/10 p-5"
            >
              <div className="flex items-center gap-4">
                <div className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-amber-200 to-orange-400 text-4xl shadow-lg">
                  👤
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-300">
                    Character
                  </p>
                  <h3 className="text-xl font-bold">{scene.character}</h3>
                </div>
              </div>

              <div className="mt-6 rounded-3xl bg-white p-4 text-slate-900 shadow-xl">
                <p className="text-sm font-semibold text-sky-600">Dialogue</p>
                <p className="mt-2 text-lg font-semibold leading-relaxed">
                  "{scene.dialogue}"
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/10 p-5"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-300">
                  Visual direction
                </p>
                <p className="mt-3 text-xl font-semibold leading-relaxed">
                  {scene.visual}
                </p>
              </div>

              <div className="mt-6 rounded-2xl bg-sky-300/15 p-4 ring-1 ring-sky-200/20">
                <p className="text-xs uppercase tracking-[0.22em] text-sky-100">
                  Animation hint
                </p>
                <p className="mt-2 text-sm leading-6 text-sky-50">
                  {scene.animation_hint}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.article>
    </AnimatePresence>
  );
}
