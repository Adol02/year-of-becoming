import { useMemo, useState } from "react";
import type { JournalEntry } from "../lib";
import { MONTHS, prettyDate } from "../lib";
import { useFetch, usePageTitle } from "../hooks";
import { ErrorNote, Film, Loading, PageIntro } from "../components";

export default function Journal() {
  usePageTitle("Journal");
  const { data, error, loading } = useFetch<JournalEntry[]>("/api/public/journal");
  const [month, setMonth] = useState("All");
  const [query, setQuery] = useState("");
  const entries = data || [];
  const months = useMemo(() => {
    const found = new Set(entries.map((entry) => entry.entryDate.slice(0, 7)));
    return ["All", ...Array.from(found)];
  }, [entries]);
  if (loading) return <Loading />;
  if (error || !data) return <ErrorNote message={error || "The journal could not be opened."} />;
  const visible = entries.filter((entry) => {
    const matchesMonth = month === "All" || entry.entryDate.startsWith(month);
    const haystack = `${entry.title} ${entry.whatHappened || ""} ${entry.thoughts || ""}`.toLowerCase();
    return matchesMonth && haystack.includes(query.trim().toLowerCase());
  });
  return (
    <div>
      <PageIntro kicker="only what I choose to publish" title="Notes from my 25th year.">
        Private entries stay in the desk. This timeline is the part I am willing to leave open.
      </PageIntro>
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <div className="flex flex-wrap gap-2">
          {months.map((item) => (
            <button key={item} type="button" onClick={() => setMonth(item)} className={`rounded-full px-3 py-1 text-sm ${month === item ? "bg-ink text-paper" : "bg-sand"}`}>
              {item === "All" ? "All" : labelMonth(item)}
            </button>
          ))}
        </div>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search notes" aria-label="Search journal" className="line-input mt-4" />
        <div className="relative mt-8 border-l border-wax/50 pl-6">
          {visible.map((entry) => (
            <article key={entry.id} className="relative mb-8 bg-white p-5 shadow-photo">
              <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full bg-wax" />
              <p className="font-hand text-2xl text-sea">{prettyDate(entry.entryDate)}</p>
              <h2 className="font-serif text-3xl">{entry.title}</h2>
              {entry.imageUrl && <Film src={entry.imageUrl} alt="" className="mt-3 h-52 w-full" />}
              <Block label="What happened" text={entry.whatHappened} />
              <Block label="What I learned" text={entry.whatLearned} />
              <Block label="What made me happy" text={entry.whatMadeHappy} />
              <p className="mt-3 font-hand text-2xl leading-snug">{entry.thoughts}</p>
            </article>
          ))}
          {visible.length === 0 && <p className="font-hand text-3xl">No notes in this month yet.</p>}
        </div>
      </div>
    </div>
  );
}

function labelMonth(value: string) {
  const [year, month] = value.split("-");
  return `${MONTHS[Number(month) - 1] || month} ${year}`;
}

function Block({ label, text }: { label: string; text: string | null }) {
  if (!text) return null;
  return (
    <p className="mt-3 text-sm leading-relaxed">
      <span className="font-hand text-2xl text-sea">{label}. </span>
      {text}
    </p>
  );
}
