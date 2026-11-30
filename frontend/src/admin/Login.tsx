import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth";
import { api } from "../lib";
import { usePageTitle } from "../hooks";
import { InkButton } from "../components";

export default function Login() {
  usePageTitle("The desk");
  const { login, authed } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("hareni");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (authed) navigate("/admin", { replace: true });
  }, [authed, navigate]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const result = await api<{ token: string; username: string }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });
      login(result.token, result.username);
      navigate("/admin");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not sign in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-[#e4e1db] px-4">
      <form onSubmit={submit} className="w-full max-w-md bg-paper p-8 shadow-lift">
        <p className="font-sans text-xs uppercase tracking-[0.2em]">Chapter 25</p>
        <h1 className="mt-2 font-serif text-5xl">The desk</h1>
        <p className="mt-2 text-sm text-mute">Only the owner of this chapter can open it.</p>
        <label className="mt-6 block">
          <span className="font-hand text-2xl text-sea">Name</span>
          <input className="line-input" value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" />
        </label>
        <label className="mt-4 block">
          <span className="font-hand text-2xl text-sea">Password</span>
          <input className="line-input" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" />
        </label>
        {error && <p className="mt-3 text-sm text-wax">{error}</p>}
        <div className="mt-6 flex items-center justify-between">
          <InkButton type="submit" disabled={busy}>{busy ? "Opening…" : "Enter"}</InkButton>
          <Link to="/" className="font-hand text-2xl text-sea">Back to the chapter</Link>
        </div>
      </form>
    </div>
  );
}
