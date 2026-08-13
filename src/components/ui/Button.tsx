import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  onClick?: () => void;
}

export default function Button({ children, variant = "primary", className = "", onClick }: ButtonProps) {
  const base = "inline-flex items-center gap-2 rounded-2xl text-sm font-semibold transition-all duration-300";

  const styles = {
    primary:
      "bg-zinc-950 text-white px-6 py-3 hover:bg-zinc-800 hover:scale-[1.02] active:scale-[0.98]",
    secondary:
      "bg-white text-zinc-950 px-6 py-3 card-surface hover:scale-[1.02] active:scale-[0.98]",
    ghost:
      "text-zinc-600 hover:text-zinc-950 px-2 py-1",
  };

  return (
    <button onClick={onClick} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
}
