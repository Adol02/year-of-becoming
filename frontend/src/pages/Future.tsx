import { useEffect, useState } from "react";
import type { FutureLetter, Settings } from "../lib";
import { api } from "../lib";
import { useAuth } from "../auth";
import { useFetch, usePageTitle } from "../hooks";
import { ErrorNote, InkButton, Loading, PageIntro } from "../components";

const PROMPTS = [
  ["dreaming", "What am I dreaming about right now?"],
  ["afraid", "What am I afraid of?"],
  ["accomplish", "What do I want to accomplish?"],
  ["becomePerson", "What kind of person do I want to become?"],
  ["hopeLife", "What do I hope my life looks like?"],
  ["remember", "What do I want my future self to remember?"],
] as const;

export default function Future() {
  usePageTitle("Dear Future Me");
  const { data, error, loading, reload } = useFetch<FutureLetter>("/api/public/future");
  const { authed } = useAuth();
  const [draft, setDraft] = useState<FutureLetter | null>(null);
  const [unlock, setUnlock] = useState("");
  const [note, setNote] = useState<string | null>(null);
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    if (!data?.unlockDate) return;
    const target = new Date(`${data.unlockDate}T00:00:00`);
    const diff = Math.ceil((target.getTime() - Date.now()) / 86400000);
    setDays(diff);
  }, [data]);

  useEffect(() => {
    if (!authed) return;
    api<FutureLetter & { updatedAt?: string }>("/api/admin/letter").then((letter) => {
      setDraft({
        unlockDate: null,
        released: false,
        releaseOnDate: letter.releaseOnDate,
        dreaming: letter.dreaming,
        afraid: letter.afraid,
        accomplish: letter.accomplish,
        becomePerson: letter.becomePerson,
        hopeLife: letter.hopeLife,
        remember: letter.remember,
        closing: letter.closing,
      });
    }).catch((reason: Error) => setNote(reason.message));
    api<Settings>("/api/admin/settings").then((settings) => setUnlock(settings.letterUnlockDate || "")).catch(() => undefined);
  }, [authed]);

  if (loading) return <Loading />;
  if (error || !data) return <ErrorNote message={error || "The letter could not be opened."} />;

  async function save(event: React.FormEvent) {
    event.preventDefault();
    if (!draft) return;
    setNote(null);
    try {
      const settings = await api<Settings>("/api/admin/settings");
      await api("/api/admin/settings", {
        method: "PUT",
        body: JSON.stringify({ ...settings, letterUnlockDate: unlock || null }),
      });
      await api("/api/admin/letter", { method: "PUT", body: JSON.stringify(draft) });
      setNote("The letter is saved. It stays sealed unless you choose to release it.");
      reload();
    } catch (reason) {
      setNote(reason instanceof Error ? reason.message : "The letter could not be saved.");
    }
  }

  return (
    <div>
      <PageIntro kicker="kept private" title="A letter to my future self.">
        Written toward thirty. The questions are public. The answers are not, unless I open the seal.
      </PageIntro>
      <div className="mx-auto max-w-2xl px-5 md:px-8">
        <article className="bg-[#fffdf8] px-6 py-10 text-center shadow-photo md:px-12">
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border-4 border-wax font-hand text-2xl text-wax">
            {data.released ? "open" : "sealed"}
          </div>
          <p className="mt-4 font-hand text-3xl text-sea">
            {days == null ? "No unlock date yet." : days > 0 ? `${days} days until the date I chose.` : "The date has arrived."}
          </p>
          <ul className="mt-6 space-y-2 text-left font-serif text-2xl">
            {PROMPTS.map(([, question]) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
          {data.released && (
            <div className="mt-8 space-y-4 text-left">
              {PROMPTS.map(([key, question]) => (
                <p key={key}>
                  <span className="font-hand text-2xl text-sea">{question}</span>
                  <br />
                  {data[key] || "—"}
                </p>
              ))}
              {data.closing && <p className="font-serif text-2xl italic">{data.closing}</p>}
            </div>
          )}
        </article>

        {authed && draft && (
          <form className="mt-10 space-y-4" onSubmit={save}>
            <h2 className="font-serif text-3xl">Write it here. Only the desk can read this.</h2>
            {PROMPTS.map(([key, question]) => (
              <label key={key} className="block">
                <span className="font-hand text-2xl text-sea">{question}</span>
                <textarea className="line-input min-h-24" value={draft[key] || ""} onChange={(event) => setDraft({ ...draft, [key]: event.target.value })} />
              </label>
            ))}
            <label className="block">
              <span className="font-hand text-2xl text-sea">A closing line</span>
              <textarea className="line-input min-h-20" value={draft.closing || ""} onChange={(event) => setDraft({ ...draft, closing: event.target.value })} />
            </label>
            <label className="block">
              <span className="font-hand text-2xl text-sea">Unlock date</span>
              <input type="date" className="line-input" value={unlock} onChange={(event) => setUnlock(event.target.value)} />
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={draft.releaseOnDate} onChange={(event) => setDraft({ ...draft, releaseOnDate: event.target.checked })} />
              Release the letter publicly on that date
            </label>
            <InkButton type="submit">Save the letter</InkButton>
            {note && <p className="font-hand text-2xl text-sea">{note}</p>}
          </form>
        )}
      </div>
    </div>
  );
}
