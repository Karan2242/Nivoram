// Pure CSS scroll-entrance. No JS dependency, so content is always visible.
export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <div
      className={`animate-fade-up ${className}`}
      style={{ animationDelay: `${delay}s`, animationFillMode: 'both' }}
    >
      {children}
    </div>
  );
}
