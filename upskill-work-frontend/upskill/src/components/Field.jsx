export default function Field({ label, name, error, ...props }) {
  return (
    <label>
      {label}
      <input name={name} aria-invalid={!!error} required {...props} />
      {error && <span className="error">{error}</span>}
    </label>
  );
}
