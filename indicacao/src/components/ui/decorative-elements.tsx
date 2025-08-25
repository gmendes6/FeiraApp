import { cn } from "@/lib/utils";
import coinIcon from "@/assets/coinIcon.png";
import starIcon from "@/assets/starIcon.svg";

interface DecorativeStarProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const DecorativeStar = ({
  className,
  size = "md",
}: DecorativeStarProps) => {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  return (
    <div
      className={cn(
        "absolute text-yellow-300 animate-float",
        sizeClasses[size],
        className
      )}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    </div>
  );
};

// Nova versão baseada na imagem starIcon.svg
export const DecorativeStarIcon = ({
  className,
  size = "md",
}: DecorativeStarProps) => {
  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-16 h-16",
    lg: "w-24 h-24",
  } as const;

  return (
    <div
      className={cn(
        "absolute animate-float select-none pointer-events-none",
        sizeClasses[size],
        className
      )}
    >
      <img
        src={starIcon}
        alt="Brilho decorativo"
        className="w-full h-full object-contain drop-shadow-[0_0_12px_rgba(255,215,130,0.55)]"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
};

interface DecorativeCoinProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const DecorativeCoin = ({
  className,
  size = "md",
}: DecorativeCoinProps) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  return (
    <div
      className={cn(
        "absolute text-yellow-400 animate-bounce-slow",
        sizeClasses[size],
        className
      )}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <circle cx="12" cy="12" r="10" />
        <path
          d="M12 6v12M8 10h8M8 14h8"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </div>
  );
};

export const DecorativeSparkle = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn("absolute text-yellow-200 animate-pulse-glow", className)}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 0l1.5 6L20 6l-5 4 2 6-5-4-5 4 2-6-5-4 6.5 0L12 0z" />
      </svg>
    </div>
  );
};

// Novo: usar imagem coinIcon.png fornecida pelo usuário
interface DecorativeCoinIconProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const DecorativeCoinIcon = ({
  className,
  size = "md",
}: DecorativeCoinIconProps) => {
  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-20 h-20",
    lg: "w-28 h-28",
  } as const;

  return (
    <div
      className={cn(
        "absolute animate-float-slow select-none pointer-events-none",
        sizeClasses[size],
        className
      )}
    >
      <img
        src={coinIcon}
        alt="Moeda decorativa"
        className="w-full h-full object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
};
