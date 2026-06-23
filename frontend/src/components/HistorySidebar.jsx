import { Clock3, Film, RefreshCw } from "lucide-react";


export default function HistorySidebar({
  history,
  onSelectHistory,
  onRefresh,
  selectedTopic,
}) {
  return (
    <aside className="glass-card rounded-[2rem] p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-600">
            History
          </p>
          <h2 className="mt-1 text-2xl font-black text-slate-950">
            Recent videos
          </h2>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-slate-700 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:bg-slate-50"
          aria-label="Refresh history"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      <div className="mt-5 space-y-3">
        {history.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white/60 p-5 text-center text-sm text-slate-500">
            Generated explainers will appear here.
          </div>
        ) : (
          history.map((item) => {
            const isSelected = item.explainer.topic === selectedTopic;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectHistory(item.explainer)}
                className={`w-full rounded-3xl p-4 text-left transition hover:-translate-y-0.5 ${
                  isSelected
                    ? "bg-slate-950 text-white shadow-xl shadow-slate-900/20"
                    : "bg-white/85 text-slate-800 ring-1 ring-slate-200 hover:bg-white"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${
                      isSelected ? "bg-white/15" : "bg-sky-50 text-sky-700"
                    }`}
                  >
                    <Film size={18} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate font-bold">{item.explainer.topic}</p>
                    <p
                      className={`mt-1 line-clamp-2 text-sm ${
                        isSelected ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {item.explainer.definition}
                    </p>
                    <div
                      className={`mt-3 flex items-center gap-1 text-xs ${
                        isSelected ? "text-sky-100" : "text-slate-400"
                      }`}
                    >
                      <Clock3 size={14} />
                      {formatDate(item.created_at)}
                    </div>
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}


function formatDate(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}
