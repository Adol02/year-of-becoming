import { useEffect, useState } from "react";
import { api } from "./lib";

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title === "Home" ? "Chapter 25 — A Year of Becoming" : `${title} — Chapter 25`;
  }, [title]);
}

export function useFetch<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  function reload() {
    setLoading(true);
    api<T>(path)
      .then((next) => {
        setData(next);
        setError(null);
      })
      .catch((reason: Error) => setError(reason.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    let active = true;
    api<T>(path)
      .then((next) => {
        if (active) setData(next);
      })
      .catch((reason: Error) => {
        if (active) setError(reason.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [path]);

  return { data, error, loading, reload, setData };
}
