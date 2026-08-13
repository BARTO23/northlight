import type { ReactNode } from "react";

export default function EyebrowBadge({ children }: { children: ReactNode }) {
  return (
    <span
      className="
        inline-flex items-center gap-2
        rounded-full
        border border-white/60
        bg-white/40
        px-3 py-1.5
        text-[10px] font-medium tracking-wider text-zinc-500 uppercase
        shadow-sm
        backdrop-blur-md
      "
    >
      <span className="h-1.5 w-1.5 rounded-full dot-aurora" />
      {children}
    </span>
  );
}
