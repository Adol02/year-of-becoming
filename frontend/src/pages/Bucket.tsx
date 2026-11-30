import { useState } from "react";
import type { BucketItem } from "../lib";
import { api, prettyDate } from "../lib";
import { useAuth } from "../auth";
import { useFetch, usePageTitle } from "../hooks";
import { Confetti, ErrorNote, Film, InkButton, Loading, PageIntro } from "../components";

export default function Bucket() {
  usePageTitle("Bucket List");
  const { data, error, loading, setData } = useFetch<BucketItem[]>("/api/public/bucket");
  const { authed } = useAuth();
  const [open, setOpen] = useState<number | null>(null);
  const [burst, setBurst] = useState(0);
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState<string | null>(null);
  if (loading) return <Loading />;
  if (error || !data) return <ErrorNote message={error || "The list could not be opened."} />;
  const items = data;
  const done = items.filter((item) => item.completed).length;
  const percent = items.length ? Math.round((done / items.length) * 100) : 0;

  async function toggle(item: BucketItem) {
    const next = !item.completed;
    const saved = await api<BucketItem>(`/api/admin/bucket/${item.id}`, {
      method: "PUT",
      body: JSON.stringify({ ...item, completed: next, completedOn: next ? item.completedOn : null }),
    });
    setData(items.map((row) => (row.id === item.id ? saved : row)));
    if (next) setBurst((value) => value + 1);
  }

  async function addItem() {
    if (!draft.trim()) return;
    const saved = await api<BucketItem>("/api/admin/bucket", {
      method: "POST",
      body: JSON.stringify({ title: draft.trim(), completed: false, sortOrder: items.length }),
    });
    setData([...items, saved]);
    setDraft("");
  }

  return (
    <div>
      <Confetti burst={burst} />
      <PageIntro kicker="before the next birthday" title="Things I want to experience before 26.">
          <span className="font-hand text-3xl text-sea">{percent}% complete · {done} of {items.length}</span>
      </PageIntro>
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <div className="mb-8 h-1.5 w-full bg-sand" aria-hidden="true">
          <div className="h-full bg-wax" style={{ width: `${percent}%` }} />
        </div>
        <ul className="space-y-3">
          {items.map((item) => (
            <li key={item.id} className="bg-white px-4 py-3 shadow-photo">
              <div className="flex items-start gap-3">
                {authed ? (
                  <button
                    type="button"
                    aria-pressed={item.completed}
                    onClick={() => toggle(item).catch((reason: Error) => setNote(reason.message))}
                    className={`mt-1 grid h-6 w-6 shrink-0 place-items-center border ${item.completed ? "border-sea bg-sea text-paper" : "border-ink"}`}
                  >
                    {item.completed ? "✓" : ""}
                  </button>
                ) : (
                  <span className={`mt-1 grid h-6 w-6 shrink-0 place-items-center border ${item.completed ? "border-sea bg-sea text-paper" : "border-ink/30"}`} aria-hidden="true">
                    {item.completed ? "✓" : ""}
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <button type="button" className="text-left" onClick={() => setOpen(open === item.id ? null : item.id)}>
                    <span className={`font-serif text-2xl ${item.completed ? "text-mute line-through" : ""}`}>{item.title}</span>
                  </button>
                  {open === item.id && (
                    <div className="mt-2">
                      {item.imageUrl && <Film src={item.imageUrl} alt="" className="mb-2 h-36 w-full" />}
                      <p className="text-sm text-mute">{item.note || "No note yet."}</p>
                      {item.completedOn && <p className="font-hand text-xl text-sea">{prettyDate(item.completedOn)}</p>}
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
        {authed ? (
          <form
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              addItem().catch((reason: Error) => setNote(reason.message));
            }}
          >
            <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Add something I want to experience" aria-label="New bucket list item" className="line-input" />
            <InkButton type="submit">Add it</InkButton>
          </form>
        ) : (
          <p className="mt-8 font-hand text-2xl text-mute">I tick these off from the desk, when they actually happen.</p>
        )}
        {note && <p className="mt-3 text-sm text-wax">{note}</p>}
      </div>
    </div>
  );
}
