import { useState } from "react";
import type { Wish } from "../lib";
import { LABEL, money, safeHttp } from "../lib";
import { api } from "../lib";
import { useFetch, usePageTitle } from "../hooks";
import { ErrorNote, Film, GhostButton, InkButton, Loading, PageIntro } from "../components";

export default function Wishlist() {
  usePageTitle("Wishlist");
  const { data, error, loading, setData } = useFetch<Wish[]>("/api/public/wishlist");
  const [category, setCategory] = useState("All");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState<number | null>(null);
  if (loading) return <Loading />;
  if (error || !data) return <ErrorNote message={error || "The wishlist could not be opened."} />;
  const wishes = data;
  const categories = ["All", ...Array.from(new Set(wishes.map((item) => item.category)))];
  const items = wishes.filter((item) => category === "All" || item.category === category);

  async function reserve(id: number) {
    setBusy(id);
    setMessage(null);
    try {
      const updated = await api<Wish>(`/api/public/wishlist/${id}/reserve`, { method: "POST" });
      setData(wishes.map((item) => (item.id === id ? updated : item)));
      setMessage("Saved quietly. Your name is not shown anywhere.");
    } catch (reason) {
      setMessage(reason instanceof Error ? reason.message : "That could not be reserved.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div>
      <PageIntro kicker="no wrapping required, but it is welcome" title="A few things I'd love to own.">
        Prices are approximate, and easy to change. If you reserve something, only I can see that it is spoken for — not who spoke for it.
      </PageIntro>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button key={item} type="button" onClick={() => setCategory(item)} className={`rounded-full px-3 py-1 text-sm ${category === item ? "bg-ink text-paper" : "bg-sand"}`}>
              {item}
            </button>
          ))}
        </div>
        {message && <p className="mt-4 font-hand text-2xl text-sea">{message}</p>}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const href = safeHttp(item.purchaseUrl);
            const closed = item.status === "RECEIVED" || item.status === "PURCHASED";
            return (
              <article key={item.id} className="relative bg-white p-3 shadow-photo">
                <Film src={item.imageUrl} alt={item.name} className="h-52 w-full" />
                <span className="absolute right-5 top-5 inline-block -rotate-6 border-2 border-wax px-2 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-wax">
                  {item.reserved ? "Promised" : LABEL[item.status] || item.status}
                </span>
                <p className="mt-3 font-hand text-2xl text-sea">{item.category}</p>
                <h2 className="font-serif text-3xl leading-tight">{item.name}</h2>
                <p className="mt-1 text-sm text-mute">{item.description}</p>
                <p className="mt-2 font-hand text-2xl">{money(item.priceAmount, item.currency)}</p>
                <p className="text-xs uppercase tracking-[0.14em] text-mute">{LABEL[item.priority]} priority</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {href && <GhostButton href={href}>See it</GhostButton>}
                  <InkButton disabled={item.reserved || closed || busy === item.id} onClick={() => reserve(item.id)}>
                    {item.reserved ? "Already promised" : closed ? "No longer waiting" : busy === item.id ? "Saving…" : "I'll get this"}
                  </InkButton>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
