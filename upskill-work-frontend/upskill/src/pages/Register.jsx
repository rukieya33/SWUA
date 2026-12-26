import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import Field from "../components/Field";

function validate({ name, email, password, confirm }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = "Enter at least 2 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = "Enter a valid email.";
  if (password.length < 12) errors.password = "Use at least 12 characters.";
  if (password !== confirm) errors.confirm = "Passwords don’t match.";
  return errors;
}

export default function Register() {
  const { register } = useAuth();
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("busy");
    try {
      await register({ name: data.name.trim(), email: data.email.trim(), password: data.password });
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setErrors({ form: err.status === 429
        ? "Too many attempts. Try again later."
        : "Couldn’t create the account. Check your details and try again." });
    }
  }

  if (status === "done") {
    return (
      <main>
        <h1>Check your email</h1>
        <p>Follow the link we sent to finish signing up.</p>
        <Link to="/login">Back to log in</Link>
      </main>
    );
  }

  return (
    <main>
      <h1>Create account</h1>
      <form method="post" onSubmit={onSubmit} noValidate>
        <Field label="Name" name="name" autoComplete="name" maxLength={80} error={errors.name} />
        <Field label="Email" name="email" type="email" autoComplete="email" maxLength={254} error={errors.email} />
        <Field label="Password (12+ characters)" name="password" type="password" autoComplete="new-password" maxLength={128} error={errors.password} />
        <Field label="Confirm password" name="confirm" type="password" autoComplete="new-password" maxLength={128} error={errors.confirm} />
        {errors.form && <p className="error" role="alert">{errors.form}</p>}
        <button disabled={status === "busy"}>{status === "busy" ? "Creating…" : "Create account"}</button>
      </form>
      <p>Have an account? <Link to="/login">Log in</Link></p>
    </main>
  );
}
