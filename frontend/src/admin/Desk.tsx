import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth";
import { usePageTitle } from "../hooks";
import {
  CHAPTER_STATUS, GOAL_STATUS, LABEL, MONTHS, PHOTO_CATS, PRIORITIES, STAGES, WISH_STATUS,
  api, money, prettyDate,
} from "../lib";
import type {
  BucketItem, Chapter, Experiment, Fact, Goal, JournalEntry, Lesson, Metric, Note, NowCard, Photo, Profile,
  Settings, VisionCard, Wish,
} from "../lib";
import { InkButton } from "../components";

const SECTIONS = [
  ["overview", "Overview"],
  ["settings", "Birthday & words"],
  ["about", "About"],
  ["facts", "25 facts"],
  ["vision", "Vision board"],
  ["goals", "Goals"],
  ["wishlist", "Wishlist"],
  ["bucket", "Bucket list"],
  ["now", "Currently"],
  ["experiments", "Experiments"],
  ["journal", "Journal"],
  ["lessons", "Lessons"],
  ["photos", "Photographs"],
  ["guestbook", "Guestbook"],
  ["chapters", "Chapters"],
  ["metrics", "Life in numbers"],
] as const;

type SectionId = (typeof SECTIONS)[number][0];

export default function Desk() {
  usePageTitle("The desk");
  const { username, logout } = useAuth();
  const [section, setSection] = useState<SectionId>("overview");
  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[200px_1fr] md:px-8">
      <aside>
        <p className="font-hand text-3xl text-sea">Hello, {username}</p>
        <nav className="mt-4 flex flex-col gap-1" aria-label="Desk">
          {SECTIONS.map(([id, label]) => (
            <button key={id} type="button" onClick={() => setSection(id)} className={`text-left font-serif text-xl ${section === id ? "text-sea" : ""}`}>
              {label}
            </button>
          ))}
          <Link to="/future" className="mt-2 font-serif text-xl">Letter to the future</Link>
        </nav>
        <button type="button" className="mt-6 text-sm text-mute" onClick={logout}>Sign out</button>
      </aside>
      <div>
        {section === "overview" && <Overview />}
        {section === "settings" && <SettingsPanel />}
        {section === "about" && <AboutPanel />}
        {section === "facts" && <FactsPanel />}
        {section === "vision" && <VisionPanel />}
        {section === "goals" && <GoalsPanel />}
        {section === "wishlist" && <WishlistPanel />}
        {section === "bucket" && <BucketPanel />}
        {section === "now" && <NowPanel />}
        {section === "experiments" && <ExperimentsPanel />}
        {section === "journal" && <JournalPanel />}
        {section === "lessons" && <LessonsPanel />}
        {section === "photos" && <PhotosPanel />}
        {section === "guestbook" && <GuestbookPanel />}
        {section === "chapters" && <ChaptersPanel />}
        {section === "metrics" && <MetricsPanel />}
      </div>
    </div>
  );
}

function useCollection<T>(path: string) {
  const [items, setItems] = useState<T[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const reload = useCallback(() => {
    setLoading(true);
    api<T[]>(path)
      .then((next) => {
        setItems(next);
        setError(null);
      })
      .catch((reason: Error) => setError(reason.message))
      .finally(() => setLoading(false));
  }, [path]);
  useEffect(() => {
    reload();
  }, [reload]);
  return { items, error, setError, loading, reload };
}

function Banner({ error, note }: { error?: string | null; note?: string | null }) {
  if (!error && !note) return null;
  return <p className={`font-hand text-2xl ${error ? "text-wax" : "text-sea"}`}>{error || note}</p>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-hand text-2xl text-sea">{label}</span>
      {children}
    </label>
  );
}

function ImageField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [error, setError] = useState<string | null>(null);
  async function upload(file: File) {
    const body = new FormData();
    body.append("file", file);
    try {
      const result = await api<{ url: string }>("/api/admin/uploads", { method: "POST", body });
      onChange(result.url);
      setError(null);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Upload failed.");
    }
  }
  return (
    <div>
      {value && <img src={value} alt="" className="mb-2 h-28 w-full object-cover film" />}
      <input className="line-input" value={value} onChange={(event) => onChange(event.target.value)} placeholder="/photos/… or an uploaded image" />
      <input className="mt-2 block text-sm" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(event) => { const file = event.target.files?.[0]; if (file) upload(file); }} />
      {error && <p className="text-sm text-wax">{error}</p>}
    </div>
  );
}

function Overview() {
  const [data, setData] = useState<Record<string, number> | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    api<Record<string, number>>("/api/admin/overview").then(setData).catch((reason: Error) => setError(reason.message));
  }, []);
  if (error) return <Banner error={error} />;
  if (!data) return <p className="font-hand text-3xl">Counting the pages…</p>;
  const rows = [
    ["Goals completed", `${data.goalsCompleted} / ${data.goalsTotal}`],
    ["Bucket list", `${data.bucketDone} / ${data.bucketTotal}`],
    ["Wishlist items", data.wishlist],
    ["Notes waiting", data.pendingNotes],
    ["Photographs", data.photos],
    ["Journal entries", data.journal],
    ["Experiments", data.experiments],
  ];
  return (
    <section>
      <h2 className="font-serif text-4xl">The desk</h2>
      <p className="mt-2 max-w-xl text-sm text-mute">Change the words, the goals, the photographs. The public pages read from here.</p>
      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={String(label)} className="bg-white p-4 shadow-photo">
            <dt className="text-sm text-mute">{label}</dt>
            <dd className="font-serif text-3xl">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 font-hand text-2xl text-sea">The letter to your future self lives on its own page, once you are signed in.</p>
    </section>
  );
}

function SettingsPanel() {
  const [draft, setDraft] = useState<Settings | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    api<Settings>("/api/admin/settings").then(setDraft).catch((reason: Error) => setError(reason.message));
  }, []);
  if (!draft) return <Banner error={error} note="Opening settings…" />;
  async function save(event: React.FormEvent) {
    event.preventDefault();
    if (!draft) return;
    try {
      const saved = await api<Settings>("/api/admin/settings", { method: "PUT", body: JSON.stringify(draft) });
      setDraft(saved);
      setNote("Saved.");
      setError(null);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not save.");
    }
  }
  const set = (key: keyof Settings, value: string) => setDraft({ ...draft, [key]: value });
  return (
    <form className="space-y-4" onSubmit={save}>
      <h2 className="font-serif text-4xl">Birthday & words</h2>
      <Field label="Name"><input className="line-input" value={draft.ownerName} onChange={(event) => set("ownerName", event.target.value)} /></Field>
      <Field label="Birthday, the day this chapter begins"><input type="date" className="line-input" value={draft.birthday || ""} onChange={(event) => set("birthday", event.target.value)} /></Field>
      <Field label="Chapter number"><input type="number" className="line-input" value={draft.chapterNumber} onChange={(event) => setDraft({ ...draft, chapterNumber: Number(event.target.value) })} /></Field>
      <Field label="Years on the spine"><input className="line-input" value={draft.chapterSpan} onChange={(event) => set("chapterSpan", event.target.value)} /></Field>
      <Field label="Tagline"><input className="line-input" value={draft.tagline} onChange={(event) => set("tagline", event.target.value)} /></Field>
      <Field label="Alternative line"><input className="line-input" value={draft.altTagline || ""} onChange={(event) => set("altTagline", event.target.value)} /></Field>
      <Field label="Instagram URL"><input className="line-input" value={draft.instagramUrl || ""} onChange={(event) => set("instagramUrl", event.target.value)} placeholder="https://" /></Field>
      <Field label="Handwritten date"><input className="line-input" value={draft.annotationDate || ""} onChange={(event) => set("annotationDate", event.target.value)} /></Field>
      <Field label="Hero line"><textarea className="line-input min-h-20" value={draft.heroSupport || ""} onChange={(event) => set("heroSupport", event.target.value)} /></Field>
      <Field label="Second hero line"><textarea className="line-input min-h-20" value={draft.heroSecond || ""} onChange={(event) => set("heroSecond", event.target.value)} /></Field>
      <Field label="Welcome title"><input className="line-input" value={draft.welcomeTitle || ""} onChange={(event) => set("welcomeTitle", event.target.value)} /></Field>
      <Field label="Welcome text"><textarea className="line-input min-h-28" value={draft.welcomeBody || ""} onChange={(event) => set("welcomeBody", event.target.value)} /></Field>
      <Field label="Secret page heading"><input className="line-input" value={draft.surpriseHeading || ""} onChange={(event) => set("surpriseHeading", event.target.value)} /></Field>
      <Field label="Secret page letter"><textarea className="line-input min-h-32" value={draft.surpriseBody || ""} onChange={(event) => set("surpriseBody", event.target.value)} /></Field>
      <Field label="Secret page sign-off"><input className="line-input" value={draft.surpriseSignoff || ""} onChange={(event) => set("surpriseSignoff", event.target.value)} /></Field>
      <Field label="Letter unlock date, for age 30"><input type="date" className="line-input" value={draft.letterUnlockDate || ""} onChange={(event) => setDraft({ ...draft, letterUnlockDate: event.target.value || null })} /></Field>
      <p className="text-sm text-mute">The hidden page is at /surprise. It is not linked in the menu.</p>
      <InkButton type="submit">Save</InkButton>
      <Banner error={error} note={note} />
    </form>
  );
}

function AboutPanel() {
  const [draft, setDraft] = useState<Profile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  useEffect(() => {
    api<Profile>("/api/admin/about").then(setDraft).catch((reason: Error) => setError(reason.message));
  }, []);
  if (!draft) return <Banner error={error} />;
  const set = (key: keyof Profile, value: string) => setDraft({ ...draft, [key]: value });
  return (
    <form className="space-y-4" onSubmit={async (event) => {
      event.preventDefault();
      try {
        setDraft(await api<Profile>("/api/admin/about", { method: "PUT", body: JSON.stringify(draft) }));
        setNote("Saved.");
      } catch (reason) {
        setError(reason instanceof Error ? reason.message : "Could not save.");
      }
    }}>
      <h2 className="font-serif text-4xl">About</h2>
      <Field label="Name"><input className="line-input" value={draft.name} onChange={(event) => set("name", event.target.value)} /></Field>
      <Field label="Age line"><input className="line-input" value={draft.ageLabel || ""} onChange={(event) => set("ageLabel", event.target.value)} /></Field>
      <Field label="Profession"><input className="line-input" value={draft.profession || ""} onChange={(event) => set("profession", event.target.value)} /></Field>
      <Field label="Story"><textarea className="line-input min-h-36" value={draft.story || ""} onChange={(event) => set("story", event.target.value)} /></Field>
      <Field label="Personality"><textarea className="line-input min-h-24" value={draft.personality || ""} onChange={(event) => set("personality", event.target.value)} /></Field>
      <Field label="Dreams"><textarea className="line-input min-h-24" value={draft.dreams || ""} onChange={(event) => set("dreams", event.target.value)} /></Field>
      <Field label="Priorities"><textarea className="line-input min-h-24" value={draft.priorities || ""} onChange={(event) => set("priorities", event.target.value)} /></Field>
      <Field label="Interests, one per line"><textarea className="line-input min-h-32" value={draft.interests || ""} onChange={(event) => set("interests", event.target.value)} /></Field>
      <InkButton type="submit">Save</InkButton>
      <Banner error={error} note={note} />
    </form>
  );
}

function FactsPanel() {
  const collection = useCollection<Fact>("/api/admin/facts");
  const [draft, setDraft] = useState<Fact | null>(null);
  return (
    <Collection
      title="Facts"
      collection={collection}
      draft={draft}
      onEdit={setDraft}
      label={(item) => `${item.position}. ${item.body}`}
      blank={{ id: 0, position: collection.items.length + 1, body: "" }}
      path="/api/admin/facts"
      onSaveBody={() => draft}
    >
      {draft && (
        <>
          <Field label="Number"><input type="number" className="line-input" value={draft.position} onChange={(event) => setDraft({ ...draft, position: Number(event.target.value) })} /></Field>
          <Field label="Fact"><textarea className="line-input min-h-24" value={draft.body} onChange={(event) => setDraft({ ...draft, body: event.target.value })} /></Field>
        </>
      )}
    </Collection>
  );
}

function VisionPanel() {
  const collection = useCollection<VisionCard>("/api/admin/vision");
  const [draft, setDraft] = useState<VisionCard | null>(null);
  return (
    <Collection title="Vision cards" collection={collection} draft={draft} onEdit={setDraft} label={(item) => `${item.category} — ${item.title}`} blank={{ id: 0, category: "Career", title: "", description: "", imageUrl: "", sortOrder: collection.items.length }} path="/api/admin/vision" onSaveBody={() => draft}>
      {draft && (
        <>
          <Field label="Category"><input className="line-input" value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} /></Field>
          <Field label="Title"><input className="line-input" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></Field>
          <Field label="Description"><textarea className="line-input min-h-24" value={draft.description || ""} onChange={(event) => setDraft({ ...draft, description: event.target.value })} /></Field>
          <Field label="Photograph"><ImageField value={draft.imageUrl || ""} onChange={(imageUrl) => setDraft({ ...draft, imageUrl })} /></Field>
        </>
      )}
    </Collection>
  );
}

function GoalsPanel() {
  const collection = useCollection<Goal>("/api/admin/goals");
  const [draft, setDraft] = useState<Goal | null>(null);
  return (
    <Collection title="Goals" collection={collection} draft={draft} onEdit={setDraft} label={(item) => `${item.title} · ${item.progress}%`} blank={{ id: 0, category: "Career", title: "", description: "", targetDate: null, progress: 0, status: "NOT_STARTED", imageUrl: "", visible: true }} path="/api/admin/goals" onSaveBody={() => draft}>
      {draft && (
        <>
          <Field label="Category"><input className="line-input" value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} /></Field>
          <Field label="Title"><input className="line-input" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></Field>
          <Field label="Description"><textarea className="line-input min-h-24" value={draft.description || ""} onChange={(event) => setDraft({ ...draft, description: event.target.value })} /></Field>
          <Field label="Target date"><input type="date" className="line-input" value={draft.targetDate || ""} onChange={(event) => setDraft({ ...draft, targetDate: event.target.value || null })} /></Field>
          <Field label="Progress"><input type="number" min={0} max={100} className="line-input" value={draft.progress} onChange={(event) => setDraft({ ...draft, progress: Number(event.target.value) })} /></Field>
          <Field label="Status"><Select value={draft.status} options={GOAL_STATUS} onChange={(status) => setDraft({ ...draft, status })} /></Field>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.visible} onChange={(event) => setDraft({ ...draft, visible: event.target.checked })} /> Visible on the public page</label>
          <Field label="Photograph"><ImageField value={draft.imageUrl || ""} onChange={(imageUrl) => setDraft({ ...draft, imageUrl })} /></Field>
        </>
      )}
    </Collection>
  );
}

function WishlistPanel() {
  const collection = useCollection<Wish>("/api/admin/wishlist");
  const [draft, setDraft] = useState<Wish | null>(null);
  return (
    <Collection title="Wishlist" collection={collection} draft={draft} onEdit={setDraft} label={(item) => `${item.name} · ${item.reserved ? "promised" : money(item.priceAmount, item.currency)}`} blank={{ id: 0, category: "Technology", name: "", description: "", priceAmount: null, currency: "INR", purchaseUrl: "", priority: "MEDIUM", status: "ON_WISHLIST", imageUrl: "", sortOrder: collection.items.length, reserved: false }} path="/api/admin/wishlist" onSaveBody={() => draft} extra={(item) => item.reserved ? <button type="button" className="text-sm text-sea" onClick={() => api(`/api/admin/wishlist/${item.id}/reservation`, { method: "DELETE" }).then(collection.reload)}>Clear promise</button> : null}>
      {draft && (
        <>
          <Field label="Category"><input className="line-input" value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} /></Field>
          <Field label="Name"><input className="line-input" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} /></Field>
          <Field label="Description"><textarea className="line-input min-h-20" value={draft.description || ""} onChange={(event) => setDraft({ ...draft, description: event.target.value })} /></Field>
          <Field label="Approximate price"><input type="number" className="line-input" value={draft.priceAmount ?? ""} onChange={(event) => setDraft({ ...draft, priceAmount: event.target.value === "" ? null : Number(event.target.value) })} /></Field>
          <Field label="Currency"><input className="line-input" value={draft.currency} onChange={(event) => setDraft({ ...draft, currency: event.target.value })} /></Field>
          <Field label="Purchase link"><input className="line-input" value={draft.purchaseUrl || ""} onChange={(event) => setDraft({ ...draft, purchaseUrl: event.target.value })} placeholder="https://" /></Field>
          <Field label="Priority"><Select value={draft.priority} options={PRIORITIES} onChange={(priority) => setDraft({ ...draft, priority })} /></Field>
          <Field label="Status"><Select value={draft.status} options={WISH_STATUS} onChange={(status) => setDraft({ ...draft, status })} /></Field>
          <Field label="Photograph"><ImageField value={draft.imageUrl || ""} onChange={(imageUrl) => setDraft({ ...draft, imageUrl })} /></Field>
        </>
      )}
    </Collection>
  );
}

function BucketPanel() {
  const collection = useCollection<BucketItem>("/api/admin/bucket");
  const [draft, setDraft] = useState<BucketItem | null>(null);
  return (
    <Collection title="Bucket list" collection={collection} draft={draft} onEdit={setDraft} label={(item) => `${item.completed ? "✓ " : ""}${item.title}`} blank={{ id: 0, title: "", completed: false, completedOn: null, note: "", imageUrl: "", sortOrder: collection.items.length }} path="/api/admin/bucket" onSaveBody={() => draft}>
      {draft && (
        <>
          <Field label="Title"><input className="line-input" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></Field>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.completed} onChange={(event) => setDraft({ ...draft, completed: event.target.checked })} /> Completed</label>
          <Field label="Completed on"><input type="date" className="line-input" value={draft.completedOn || ""} onChange={(event) => setDraft({ ...draft, completedOn: event.target.value || null })} /></Field>
          <Field label="Note"><textarea className="line-input min-h-20" value={draft.note || ""} onChange={(event) => setDraft({ ...draft, note: event.target.value })} /></Field>
          <Field label="Photograph"><ImageField value={draft.imageUrl || ""} onChange={(imageUrl) => setDraft({ ...draft, imageUrl })} /></Field>
        </>
      )}
    </Collection>
  );
}

function NowPanel() {
  const collection = useCollection<NowCard>("/api/admin/now");
  const [draft, setDraft] = useState<NowCard | null>(null);
  return (
    <section className="space-y-4">
      <h2 className="font-serif text-4xl">Currently</h2>
      <Banner error={collection.error} />
      {collection.items.map((item) => (
        <button key={item.id} type="button" className="block text-left font-serif text-2xl" onClick={() => setDraft(item)}>{item.label}</button>
      ))}
      {draft && (
        <form className="space-y-3" onSubmit={async (event) => {
          event.preventDefault();
          await api(`/api/admin/now/${draft.id}`, { method: "PUT", body: JSON.stringify(draft) });
          setDraft(null);
          collection.reload();
        }}>
          <Field label="Label"><input className="line-input" value={draft.label} onChange={(event) => setDraft({ ...draft, label: event.target.value })} /></Field>
          <Field label="Title"><input className="line-input" value={draft.title || ""} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></Field>
          <Field label="Body"><textarea className="line-input min-h-28" value={draft.body || ""} onChange={(event) => setDraft({ ...draft, body: event.target.value })} /></Field>
          <InkButton type="submit">Save</InkButton>
        </form>
      )}
    </section>
  );
}

function ExperimentsPanel() {
  const collection = useCollection<Experiment>("/api/admin/experiments");
  const [draft, setDraft] = useState<Experiment | null>(null);
  return (
    <Collection title="Experiments" collection={collection} draft={draft} onEdit={setDraft} label={(item) => item.title} blank={{ id: 0, title: "", why: "", researchNotes: "", investmentNote: "", investmentAmount: null, stage: "IDEA", lessons: "", revenueAmount: null, nextSteps: "", sortOrder: collection.items.length }} path="/api/admin/experiments" onSaveBody={() => draft}>
      {draft && (
        <>
          <Field label="Idea"><input className="line-input" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></Field>
          <Field label="Why"><textarea className="line-input min-h-20" value={draft.why || ""} onChange={(event) => setDraft({ ...draft, why: event.target.value })} /></Field>
          <Field label="Research"><textarea className="line-input min-h-20" value={draft.researchNotes || ""} onChange={(event) => setDraft({ ...draft, researchNotes: event.target.value })} /></Field>
          <Field label="Investment, in words (public)"><textarea className="line-input min-h-16" value={draft.investmentNote || ""} onChange={(event) => setDraft({ ...draft, investmentNote: event.target.value })} /></Field>
          <Field label="Investment amount, private"><input type="number" className="line-input" value={draft.investmentAmount ?? ""} onChange={(event) => setDraft({ ...draft, investmentAmount: event.target.value === "" ? null : Number(event.target.value) })} /></Field>
          <Field label="Revenue amount, private"><input type="number" className="line-input" value={draft.revenueAmount ?? ""} onChange={(event) => setDraft({ ...draft, revenueAmount: event.target.value === "" ? null : Number(event.target.value) })} /></Field>
          <Field label="Stage"><Select value={draft.stage} options={STAGES} onChange={(stage) => setDraft({ ...draft, stage })} /></Field>
          <Field label="Lessons"><textarea className="line-input min-h-20" value={draft.lessons || ""} onChange={(event) => setDraft({ ...draft, lessons: event.target.value })} /></Field>
          <Field label="Next steps"><textarea className="line-input min-h-16" value={draft.nextSteps || ""} onChange={(event) => setDraft({ ...draft, nextSteps: event.target.value })} /></Field>
        </>
      )}
    </Collection>
  );
}

function JournalPanel() {
  const collection = useCollection<JournalEntry>("/api/admin/journal");
  const [draft, setDraft] = useState<JournalEntry | null>(null);
  return (
    <Collection title="Journal" collection={collection} draft={draft} onEdit={setDraft} label={(item) => `${prettyDate(item.entryDate)} — ${item.title}${item.published ? "" : " (private)"}`} blank={{ id: 0, entryDate: new Date().toISOString().slice(0, 10), title: "", imageUrl: "", whatHappened: "", whatLearned: "", whatMadeHappy: "", thoughts: "", published: false }} path="/api/admin/journal" onSaveBody={() => draft}>
      {draft && (
        <>
          <Field label="Date"><input type="date" className="line-input" value={draft.entryDate} onChange={(event) => setDraft({ ...draft, entryDate: event.target.value })} /></Field>
          <Field label="Title"><input className="line-input" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></Field>
          <Field label="What happened"><textarea className="line-input min-h-20" value={draft.whatHappened || ""} onChange={(event) => setDraft({ ...draft, whatHappened: event.target.value })} /></Field>
          <Field label="What I learned"><textarea className="line-input min-h-16" value={draft.whatLearned || ""} onChange={(event) => setDraft({ ...draft, whatLearned: event.target.value })} /></Field>
          <Field label="What made me happy"><textarea className="line-input min-h-16" value={draft.whatMadeHappy || ""} onChange={(event) => setDraft({ ...draft, whatMadeHappy: event.target.value })} /></Field>
          <Field label="Thoughts"><textarea className="line-input min-h-16" value={draft.thoughts || ""} onChange={(event) => setDraft({ ...draft, thoughts: event.target.value })} /></Field>
          <Field label="Photograph"><ImageField value={draft.imageUrl || ""} onChange={(imageUrl) => setDraft({ ...draft, imageUrl })} /></Field>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.published} onChange={(event) => setDraft({ ...draft, published: event.target.checked })} /> Publish on the journal page</label>
        </>
      )}
    </Collection>
  );
}

function LessonsPanel() {
  const collection = useCollection<Lesson>("/api/admin/lessons");
  const [draft, setDraft] = useState<Lesson | null>(null);
  return (
    <Collection title="Lessons" collection={collection} draft={draft} onEdit={setDraft} label={(item) => `${item.position}. ${item.body}`} blank={{ id: 0, position: collection.items.length + 1, body: "" }} path="/api/admin/lessons" onSaveBody={() => draft}>
      {draft && (
        <>
          <Field label="Number"><input type="number" className="line-input" value={draft.position} onChange={(event) => setDraft({ ...draft, position: Number(event.target.value) })} /></Field>
          <Field label="Lesson"><textarea className="line-input min-h-20" value={draft.body} onChange={(event) => setDraft({ ...draft, body: event.target.value })} /></Field>
        </>
      )}
    </Collection>
  );
}

function PhotosPanel() {
  const collection = useCollection<Photo>("/api/admin/photos");
  const [draft, setDraft] = useState<Photo | null>(null);
  return (
    <Collection title="Photographs" collection={collection} draft={draft} onEdit={setDraft} label={(item) => item.caption || item.imageUrl} blank={{ id: 0, imageUrl: "", caption: "", year: new Date().getFullYear(), month: new Date().getMonth() + 1, category: "EVERYDAY", takenOn: new Date().toISOString().slice(0, 10), sortOrder: collection.items.length }} path="/api/admin/photos" onSaveBody={() => draft}>
      {draft && (
        <>
          <Field label="Photograph"><ImageField value={draft.imageUrl} onChange={(imageUrl) => setDraft({ ...draft, imageUrl })} /></Field>
          <Field label="Caption"><input className="line-input" value={draft.caption || ""} onChange={(event) => setDraft({ ...draft, caption: event.target.value })} /></Field>
          <Field label="Year"><input type="number" className="line-input" value={draft.year ?? ""} onChange={(event) => setDraft({ ...draft, year: Number(event.target.value) })} /></Field>
          <Field label="Month"><Select value={String(draft.month || 1)} options={MONTHS.map((_, index) => String(index + 1))} names={MONTHS} onChange={(month) => setDraft({ ...draft, month: Number(month) })} /></Field>
          <Field label="Category"><Select value={draft.category} options={PHOTO_CATS} onChange={(category) => setDraft({ ...draft, category })} /></Field>
          <Field label="Date"><input type="date" className="line-input" value={draft.takenOn || ""} onChange={(event) => setDraft({ ...draft, takenOn: event.target.value })} /></Field>
        </>
      )}
    </Collection>
  );
}

function GuestbookPanel() {
  const collection = useCollection<Note>("/api/admin/guestbook");
  return (
    <section>
      <h2 className="font-serif text-4xl">Guestbook</h2>
      <Banner error={collection.error} />
      <ul className="mt-4 space-y-4">
        {collection.items.map((item) => (
          <li key={item.id} className="bg-white p-4 shadow-photo">
            <p className="text-xs uppercase tracking-[0.14em] text-mute">{LABEL[item.status]} · {LABEL[item.kind]} · {prettyDate(item.createdAt)}</p>
            <p className="mt-1 font-serif text-xl">{item.authorName || "Someone"}</p>
            <p className="mt-1 text-sm">{item.message}</p>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <button type="button" onClick={() => api(`/api/admin/guestbook/${item.id}/moderate`, { method: "POST", body: JSON.stringify({ status: "APPROVED" }) }).then(collection.reload)}>Approve</button>
              <button type="button" onClick={() => api(`/api/admin/guestbook/${item.id}/moderate`, { method: "POST", body: JSON.stringify({ status: "REJECTED" }) }).then(collection.reload)}>Set aside</button>
              <button type="button" onClick={() => api(`/api/admin/guestbook/${item.id}`, { method: "DELETE" }).then(collection.reload)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
      {collection.items.length === 0 && !collection.loading && <p className="mt-4 font-hand text-2xl">No notes yet.</p>}
    </section>
  );
}

function ChaptersPanel() {
  const collection = useCollection<Chapter>("/api/admin/chapters");
  const [draft, setDraft] = useState<Chapter | null>(null);
  return (
    <Collection title="Chapters" collection={collection} draft={draft} onEdit={setDraft} label={(item) => item.title} blank={{ id: 0, number: 28, title: "Chapter 28", spanLabel: "", summary: "", status: "UPCOMING", sortOrder: collection.items.length }} path="/api/admin/chapters" onSaveBody={() => draft}>
      {draft && (
        <>
          <Field label="Number"><input type="number" className="line-input" value={draft.number} onChange={(event) => setDraft({ ...draft, number: Number(event.target.value) })} /></Field>
          <Field label="Title"><input className="line-input" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></Field>
          <Field label="Years"><input className="line-input" value={draft.spanLabel || ""} onChange={(event) => setDraft({ ...draft, spanLabel: event.target.value })} /></Field>
          <Field label="Summary"><textarea className="line-input min-h-20" value={draft.summary || ""} onChange={(event) => setDraft({ ...draft, summary: event.target.value })} /></Field>
          <Field label="Status"><Select value={draft.status} options={CHAPTER_STATUS} onChange={(status) => setDraft({ ...draft, status })} /></Field>
        </>
      )}
    </Collection>
  );
}

function MetricsPanel() {
  const collection = useCollection<Metric>("/api/admin/metrics");
  const [draft, setDraft] = useState<Metric | null>(null);
  return (
    <section className="space-y-4">
      <h2 className="font-serif text-4xl">Life in numbers</h2>
      <p className="text-sm text-mute">Age follows the chapter number. Goals follow the goal list. Businesses fall as experiments are marked launched. Books, places, and skills use the progress you enter here.</p>
      <Banner error={collection.error} />
      {collection.items.map((item) => (
        <button key={item.id} type="button" className="block text-left" onClick={() => setDraft(item)}>
          <span className="font-serif text-2xl">{item.label}</span>
          <span className="ml-2 text-sm text-mute">{item.unlimited ? "Unlimited" : `${item.progressValue} of ${item.targetValue ?? 0}`}</span>
        </button>
      ))}
      {draft && (
        <form className="space-y-3" onSubmit={async (event) => {
          event.preventDefault();
          await api(`/api/admin/metrics/${draft.id}`, { method: "PUT", body: JSON.stringify(draft) });
          setDraft(null);
          collection.reload();
        }}>
          <Field label="Label"><input className="line-input" value={draft.label} onChange={(event) => setDraft({ ...draft, label: event.target.value })} /></Field>
          <Field label="Target"><input type="number" className="line-input" value={draft.targetValue ?? ""} onChange={(event) => setDraft({ ...draft, targetValue: event.target.value === "" ? null : Number(event.target.value) })} /></Field>
          <Field label="Progress"><input type="number" className="line-input" value={draft.progressValue} onChange={(event) => setDraft({ ...draft, progressValue: Number(event.target.value) })} /></Field>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.unlimited} onChange={(event) => setDraft({ ...draft, unlimited: event.target.checked })} /> Show as unlimited</label>
          <InkButton type="submit">Save</InkButton>
        </form>
      )}
    </section>
  );
}

function Select({ value, options, names, onChange }: { value: string; options: readonly string[]; names?: string[]; onChange: (value: string) => void }) {
  return (
    <select className="line-input bg-transparent" value={value} onChange={(event) => onChange(event.target.value)}>
      {options.map((option, index) => <option key={option} value={option}>{names ? names[index] : LABEL[option] || option}</option>)}
    </select>
  );
}

function Collection<T extends { id: number }>({
  title, collection, draft, onEdit, label, blank, path, onSaveBody, children, extra,
}: {
  title: string;
  collection: ReturnType<typeof useCollection<T>>;
  draft: T | null;
  onEdit: (item: T | null) => void;
  label: (item: T) => string;
  blank: T;
  path: string;
  onSaveBody: () => T | null;
  children: React.ReactNode;
  extra?: (item: T) => React.ReactNode;
}) {
  const [note, setNote] = useState<string | null>(null);
  async function save(event: React.FormEvent) {
    event.preventDefault();
    const body = onSaveBody();
    if (!body) return;
    try {
      await api(body.id ? `${path}/${body.id}` : path, { method: body.id ? "PUT" : "POST", body: JSON.stringify(body) });
      onEdit(null);
      setNote("Saved.");
      collection.setError(null);
      collection.reload();
    } catch (reason) {
      collection.setError(reason instanceof Error ? reason.message : "Could not save.");
    }
  }
  async function remove(id: number) {
    if (!window.confirm("Remove this from the chapter?")) return;
    await api(`${path}/${id}`, { method: "DELETE" });
    onEdit(null);
    collection.reload();
  }
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-serif text-4xl">{title}</h2>
        <button type="button" className="text-sm uppercase tracking-[0.14em]" onClick={() => onEdit(blank)}>Add</button>
      </div>
      <Banner error={collection.error} note={note} />
      {collection.loading && <p className="font-hand text-2xl">Gathering pages…</p>}
      <ul className="space-y-2">
        {collection.items.map((item) => (
          <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 py-2">
            <button type="button" className="text-left font-serif text-xl" onClick={() => onEdit(item)}>{label(item)}</button>
            <span className="flex gap-3 text-sm">
              {extra?.(item)}
              <button type="button" onClick={() => remove(item.id)}>Delete</button>
            </span>
          </li>
        ))}
      </ul>
      {draft && (
        <form className="space-y-3 bg-white p-4 shadow-photo" onSubmit={save}>
          {children}
          <div className="flex gap-3">
            <InkButton type="submit">Save</InkButton>
            <button type="button" onClick={() => onEdit(null)}>Close</button>
          </div>
        </form>
      )}
    </section>
  );
}
