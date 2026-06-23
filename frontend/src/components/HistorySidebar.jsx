import { motion } from "framer-motion";


export default function HistorySidebar({ history, selectedId, onSelect }) {
  return (
    <aside className="rounded-[2rem] border border-white/70 bg-white/85 p-4 shadow-xl shadow-blue-900/10 backdrop-blur">
      <div className="mb-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
          History
        </p>
        <h2 className="mt-1 text-2xl font-black text-slate-900">
          Recent explainers
        </h2>
      </div>

      {history.length === 0 ? (
        <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-500">
          Generated explainers will be saved here automatically.
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((item) => {
            const isSelected = selectedId === item.id;

            return (
              <motion.button
                key={item.id}
                className={`w-full rounded-3xl border p-4 text-left transition ${
                  isSelected
                    ? "border-violet-300 bg-violet-50 shadow-md shadow-violet-500/10"
                    : "border-slate-100 bg-white hover:border-blue-200 hover:bg-blue-50/60"
                }`}
                whileHover={{ y: -2 }}
                onClick={() => onSelect(item)}
                type="button"
              >
                <p className="line-clamp-2 font-bold text-slate-900">
                  {item.topic}
                </p>
                <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                  {item.final_takeaway}
                </p>
                {item.created_at && (
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                    {new Date(`${item.created_at}Z`).toLocaleString()}
                  </p>
                )}
              </motion.button>
            );
          })}
        </div>
      )}
    </aside>
  );
}
