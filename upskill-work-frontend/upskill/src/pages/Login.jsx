import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import Field from "../components/Field";

export default function Login() {
  const { user, login } = useAuth();
  const from = useLocation().state?.from;
  const safeFrom = from?.startsWith("/") && !from.startsWith("//") ? from : "/";
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={safeFrom} replace />;

  async function onSubmit(e) {
    e.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    setError("");
    try {
      await login(email.trim(), password);
    } catch (err) {
      setError(
        err.status === 429 ? "Too many attempts. Wait a few minutes and try again."
        : err.status === 401 ? "Email or password is incorrect."
        : "Couldn’t log in. Check your connection and try again."
      );
      setBusy(false);
    }
  }

  return (
    <main>
      <h1>Log in</h1>
      <form method="post" onSubmit={onSubmit}>
        <Field label="Email" name="email" type="email" autoComplete="username" maxLength={254} />
        <Field label="Password" name="password" type="password" autoComplete="current-password" maxLength={128} />
        {error && <p className="error" role="alert">{error}</p>}
        <button disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
      </form>
      <p>New here? <Link to="/register">Create an account</Link></p>
    </main>
  );
}
