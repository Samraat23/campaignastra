import RevealText from "@/components/motion/RevealText";
import Badge from "./Badge";

/**
 * Standard section heading: eyebrow badge + headline + optional supporting copy.
 */
export default function SectionHeading({
  eyebrow,
  headline,
  copy,
  align = "center",
  className = "",
}) {
  const alignClasses = align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div className={`flex flex-col gap-4 ${alignClasses} ${className}`}>
      {eyebrow && <Badge>{eyebrow}</Badge>}
      <RevealText as="h2" className="max-w-2xl text-3xl font-semibold leading-tight text-slate sm:text-4xl md:text-[2.75rem]">
        {headline}
      </RevealText>
      {copy && (
        <p className={`max-w-xl text-base leading-relaxed text-slate-soft sm:text-lg ${align === "left" ? "" : "mx-auto"}`}>
          {copy}
        </p>
      )}
    </div>
  );
}
