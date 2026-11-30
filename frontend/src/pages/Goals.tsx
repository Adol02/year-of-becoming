import { useMemo, useState } from "react";
import type { Goal, GoalSummary } from "../lib";
import { LABEL, prettyDate } from "../lib";
import { useFetch, usePageTitle } from "../hooks";
import { ErrorNote, Film, Loading, PageIntro } from "../components";

export default function Goals() {
  usePageTitle("Goals");
  const { data, error, loading } = useFetch<{ goals: Goal[]; summary: GoalSummary }>("/api/public/goals");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const goals = data?.goals || [];
  const categories = useMemo(() => ["All", ...Array.from(new Set(goals.map((goal) => goal.category)))], [goals]);
  const visible = goals.filter((goal) => {
    const matches = category === "All" || goal.category === category;
    const haystack = `${goal.title} ${goal.description || ""}`.toLowerCase();
    return matches && haystack.includes(query.trim().toLowerCase());
  });
  const done = goals.filter((goal) => goal.status === "COMPLETED");
  if (loading) return <Loading />;
  if (error || !data) return <ErrorNote message={error || "Goals could not be opened."} />;
  return (
    <div>
      <PageIntro kicker="a year, written as work" title="25 goals for my 25th year.">
        <span className="font-hand text-3xl text-sea">
          {data.summary.completed} / {data.summary.total} goals completed
        </span>
      </PageIntro>
      <section className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="font-serif text-3xl">The achievement wall</h2>
        {done.length === 0 ? (
          <div className="relative mt-4 max-w-xs bg-white p-3 pb-8 shadow-photo">
            <Film src="/photos/notebook.jpg" alt="" className="h-40 w-full" />
            <p className="mt-2 text-center font-hand text-2xl">The wall is waiting.</p>
          </div>
        ) : (
          <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
            {done.map((goal) => (
              <article key={goal.id} className="w-48 shrink-0 bg-white p-2 pb-6 shadow-photo">
                <Film src={goal.imageUrl || "/photos/stars.jpg"} alt="" className="h-32 w-full" />
                <p className="mt-2 text-center font-hand text-xl">{goal.title}</p>
              </article>
            ))}
          </div>
        )}
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button key={item} type="button" onClick={() => setCategory(item)} className={`rounded-full px-3 py-1 text-sm ${category === item ? "bg-ink text-paper" : "bg-sand"}`}>
              {item}
            </button>
          ))}
        </div>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search goals" aria-label="Search goals" className="line-input mt-4 max-w-sm" />
        <ol className="mt-6 space-y-5">
          {visible.map((goal) => (
            <li key={goal.id} className="grid gap-4 border-t border-ink/10 py-5 md:grid-cols-[160px_1fr]">
              <Film src={goal.imageUrl} alt="" className="h-28 w-full bg-sand md:h-full" />
              <div>
                <p className="font-hand text-2xl text-sea">{goal.category}</p>
                <h3 className="font-serif text-3xl leading-tight">{goal.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-mute">{goal.description}</p>
                <div className="mt-3 h-1.5 w-full bg-sand" aria-hidden="true">
                  <div className="h-full bg-sea" style={{ width: `${goal.progress}%` }} />
                </div>
                <p className="mt-2 text-xs uppercase tracking-[0.14em] text-mute">
                  {LABEL[goal.status] || goal.status} · {goal.progress}%{goal.targetDate ? ` · ${prettyDate(goal.targetDate)}` : ""}
                </p>
              </div>
            </li>
          ))}
        </ol>
        {visible.length === 0 && <p className="py-8 font-hand text-3xl">No goals in this little search.</p>}
      </section>
    </div>
  );
}
