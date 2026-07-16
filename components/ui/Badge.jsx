export default function Badge({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-sky/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-sky ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[linear-gradient(90deg,var(--color-sky),var(--color-lavender))]" />
      {children}
    </span>
  );
}
