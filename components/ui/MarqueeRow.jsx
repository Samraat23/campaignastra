/**
 * Infinite horizontal auto-scroll row. Renders the item list twice
 * back-to-back and animates via the `animate-marquee` CSS keyframe
 * so it works without JS and keeps scrolling smoothly.
 */
export default function MarqueeRow({ items, renderItem, className = "" }) {
  const doubled = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="animate-marquee flex w-max items-center gap-12">
        {doubled.map((item, index) => (
          <div key={`${item}-${index}`} className="shrink-0">
            {renderItem ? renderItem(item, index) : item}
          </div>
        ))}
      </div>
    </div>
  );
}
