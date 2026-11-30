import { useState } from "react";
import type { Note } from "../lib";
import { LABEL, api, prettyDate } from "../lib";
import { useFetch, usePageTitle } from "../hooks";
import { ErrorNote, InkButton, Loading, PageIntro, Tape } from "../components";

export default function Guestbook() {
  usePageTitle("Guestbook");
  const { data, error, loading } = useFetch<Note[]>("/api/public/guestbook");
  const [startedAt] = useState(() => Date.now());
  const [authorName, setAuthorName] = useState("");
  const [kind, setKind] = useState("BIRTHDAY");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [note, setNote] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  if (loading) return <Loading />;
  if (error || !data) return <ErrorNote message={error || "The guestbook could not be opened."} />;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setSending(true);
    setNote(null);
    try {
      await api("/api/public/guestbook", {
        method: "POST",
        body: JSON.stringify({ authorName, kind, message, website, startedAt }),
      });
      setAuthorName("");
      setMessage("");
      setNote("Pinned in the waiting pile. It will appear here after I have read it.");
    } catch (reason) {
      setNote(reason instanceof Error ? reason.message : "The note could not be sent.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div>
      <PageIntro kicker="friends, family, and the kind ones" title="Leave a little something here.">
        A birthday wish, a memory, or advice for the year. Notes stay private until I approve them.
      </PageIntro>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
        <form className="relative bg-white p-6 shadow-photo" onSubmit={submit}>
          <Tape className="-top-3 left-8 rotate-2" />
          <label className="block">
            <span className="font-hand text-2xl text-sea">Name, if you want</span>
            <input className="line-input" value={authorName} onChange={(event) => setAuthorName(event.target.value)} maxLength={80} />
          </label>
          <label className="mt-4 block">
            <span className="font-hand text-2xl text-sea">What kind of note</span>
            <select className="line-input bg-transparent" value={kind} onChange={(event) => setKind(event.target.value)}>
              <option value="BIRTHDAY">A birthday message</option>
              <option value="MEMORY">A favourite memory</option>
              <option value="ADVICE">Advice for this year</option>
            </select>
          </label>
          <label className="mt-4 block">
            <span className="font-hand text-2xl text-sea">The note</span>
            <textarea className="line-input min-h-32" required minLength={2} maxLength={800} value={message} onChange={(event) => setMessage(event.target.value)} />
          </label>
          <label className="absolute -left-[9999px]" aria-hidden="true">
            Company
            <input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
          </label>
          <div className="mt-5">
            <InkButton type="submit" disabled={sending}>{sending ? "Sending…" : "Pin this note"}</InkButton>
          </div>
          {note && <p className="mt-4 font-hand text-2xl text-sea">{note}</p>}
        </form>
        <div className="grid gap-4 sm:grid-cols-2">
          {data.length === 0 && <p className="font-hand text-3xl text-mute">The wall is empty. Be the first handwriting on it.</p>}
          {data.map((item, index) => (
            <article key={item.id} className={`bg-[#fffdf8] p-4 shadow-photo ${index % 2 ? "rotate-1" : "-rotate-1"}`}>
              <p className="font-hand text-xl text-sea">{LABEL[item.kind]}</p>
              <p className="mt-2 font-serif text-xl leading-snug">{item.message}</p>
              <p className="mt-3 text-sm text-mute">{item.authorName || "Someone"} · {prettyDate(item.createdAt)}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
