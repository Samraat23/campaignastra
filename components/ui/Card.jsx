export default function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-3xl border border-slate/8 bg-white p-8 shadow-[0_10px_30px_-18px_rgba(30,36,51,0.15)] ${className}`}
    >
      {children}
    </div>
  );
}
