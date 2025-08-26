import { type PropsWithChildren, useEffect, useRef, type ElementType } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

/** Gradient moving spotlight background container */
export const SpotlightContainer = ({ children, className }: PropsWithChildren<{ className?: string }>) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 30, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 120, damping: 30, mass: 0.6 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handlePointer = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
    };
    el.addEventListener('pointermove', handlePointer);
    return () => el.removeEventListener('pointermove', handlePointer);
  }, [x, y]);

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-px opacity-60"
        style={
          {
            background: 'radial-gradient(circle at var(--spot-x) var(--spot-y), hsl(var(--blue-light) / .55), transparent 55%)',
            ['--spot-x']: springX as unknown as string,
            ['--spot-y']: springY as unknown as string,
          } as React.CSSProperties
        }
      />
      {children}
    </div>
  );
};

/** Shiny / glossy button */
export const ShinyButton = <T extends ElementType = 'button'>(
  { children, className, as, ...rest }: PropsWithChildren<{ className?: string; as?: T }> & Omit<React.ComponentPropsWithoutRef<T>, 'as' | 'children'>
) => {
  const Comp = (as || 'button') as ElementType;
  return (
    <Comp
      className={cn('relative inline-flex items-center justify-center rounded-full px-7 py-3 font-semibold text-sm md:text-base text-white bg-[linear-gradient(120deg,#009485,#1d3b9e_60%,#4a70d2)] shadow-lg shadow-teal/30 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal/40 hover:shadow-xl hover:shadow-teal/40 hover:scale-[1.03] active:scale-[0.98]',
        'before:absolute before:inset-0 before:rounded-full before:bg-[linear-gradient(90deg,rgba(255,255,255,0.35),rgba(255,255,255,0)_40%)] before:opacity-0 hover:before:opacity-100 before:transition-opacity',
        className)}
      {...rest}
    >
      <span className="relative z-10">{children}</span>
    </Comp>
  );
};

export const GradientText = ({ children, className }: PropsWithChildren<{ className?: string }>) => (
  <span className={cn('bg-[linear-gradient(120deg,#4a70d2,#1d3b9e,#009485)] bg-clip-text text-transparent', className)}>
    {children}
  </span>
);

/** Light beams subtle animated background */
export const BeamsBackground = ({ className }: { className?: string }) => {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <div className="absolute -left-1/4 top-0 h-[150%] w-[50%] rotate-[25deg] bg-gradient-to-b from-teal/10 via-transparent to-transparent blur-3xl" />
      <div className="absolute left-1/3 -top-1/4 h-[150%] w-[40%] -rotate-[18deg] bg-gradient-to-b from-blue-500/15 via-transparent to-transparent blur-3xl" />
      <div className="absolute -right-1/4 top-10 h-[140%] w-[45%] rotate-[15deg] bg-gradient-to-b from-blue-300/10 via-transparent to-transparent blur-3xl" />
    </div>
  );
};

