import React, { useRef } from 'react';

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  spotlightColor?: string;
}

// Lightweight reimplementation based on docs concept.
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(255,255,255,0.15)',
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--spotlight-x', x + 'px');
    el.style.setProperty('--spotlight-y', y + 'px');
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={
        'relative rounded-2xl border bg-white/5 backdrop-blur-md overflow-hidden group ' +
        'before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300 ' +
        'hover:before:opacity-100 ' +
        className
      }
      style={{
        '--spotlight-color': spotlightColor,
        background:
          'radial-gradient(circle at var(--spotlight-x,50%) var(--spotlight-y,50%), var(--spotlight-color), transparent 60%)',
      } as React.CSSProperties}
      {...rest}
    >
      <div className="relative z-10 p-6 sm:p-8" role="group">
        {children}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 to-transparent mix-blend-overlay" />
    </div>
  );
};

export default SpotlightCard;
