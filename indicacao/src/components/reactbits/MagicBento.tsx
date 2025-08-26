import React, { useRef } from "react";
import { cn } from "@/lib/utils";

export interface MagicBentoProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export const BentoCard: React.FC<BentoCardProps> = ({
  children,
  className = "",
  size = "md",
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const sizeClasses = {
    sm: "col-span-1 row-span-1",
    md: "col-span-1 row-span-2 md:col-span-2",
    lg: "col-span-2 row-span-2",
    xl: "col-span-2 row-span-3 md:col-span-3",
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      className={cn(
        "relative rounded-xl border border-slate-800 bg-slate-950 p-6 overflow-hidden group",
        "before:absolute before:inset-0 before:rounded-xl before:p-[1px] before:-m-[1px]",
        "before:bg-gradient-to-r before:from-pink-500 before:via-purple-500 before:to-cyan-500",
        "before:opacity-0 before:transition-opacity before:duration-500",
        "hover:before:opacity-100",
        "after:absolute after:inset-[1px] after:rounded-[11px] after:bg-slate-950",
        sizeClasses[size],
        className
      )}
      style={
        {
          "--mouse-x": "0px",
          "--mouse-y": "0px",
        } as React.CSSProperties
      }
      onMouseMove={handleMouseMove}
      {...props}
    >
      {/* Radial gradient that follows mouse */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(300px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.06), transparent 40%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
};

export const MagicBento: React.FC<MagicBentoProps> = ({
  children,
  className = "",
  ...props
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 auto-rows-[120px] w-full",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default MagicBento;
