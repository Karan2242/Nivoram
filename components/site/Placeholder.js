// Branded product-image placeholder (used until real photography is added).
export function Placeholder({ label = 'Nivoram', ratio = 'square', className = '' }) {
  const aspect =
    ratio === 'portrait' ? 'aspect-[4/5]' : ratio === 'wide' ? 'aspect-[16/10]' : ratio === 'tall' ? 'aspect-[3/4]' : 'aspect-square';
  return (
    <div className={`relative ${aspect} w-full overflow-hidden bg-ivory-200 ${className}`}>
      <div className="absolute inset-0 placeholder-shimmer opacity-70" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <span className="font-display text-4xl leading-none text-olive/30">N</span>
        <span className="text-[9px] uppercase tracking-luxe text-charcoal/30">{label}</span>
      </div>
      <div className="pointer-events-none absolute inset-3 border border-olive/10" />
    </div>
  );
}
