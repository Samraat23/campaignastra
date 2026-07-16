export default function Loading() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <span className="relative flex h-12 w-12 items-center justify-center">
          <span className="absolute h-full w-full animate-ping rounded-full bg-sky/30" />
          <span className="relative h-6 w-6 rounded-full bg-[linear-gradient(135deg,var(--color-sky),var(--color-lavender))]" />
        </span>
        <p className="text-sm font-medium text-slate-soft">Loading&hellip;</p>
      </div>
    </div>
  );
}
