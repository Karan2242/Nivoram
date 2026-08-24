export function SectionHeading({ eyebrow, title, description, align = 'center', className = '' }) {
  const alignCls = align === 'left' ? 'text-left items-start' : 'text-center items-center';
  return (
    <div className={`flex flex-col ${alignCls} gap-3 ${className}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] leading-tight text-charcoal text-balance">
        {title}
      </h2>
      {description ? (
        <p className={`max-w-2xl text-[15px] leading-relaxed text-muted-foreground ${align === 'left' ? '' : 'mx-auto'}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
