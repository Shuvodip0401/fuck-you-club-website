"use client";

import { cn } from "@/lib/utils";

interface BarcodeProps {
  className?: string;
}

const BAR_WIDTHS = [
  2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 2, 1, 3, 1, 2,
];

export function Barcode({ className }: BarcodeProps) {
  let x = 0;

  return (
    <div
      className={cn("flex items-center gap-2 select-none", className)}
      aria-hidden="true"
    >
      <span className="font-mono text-[10px] tracking-widest text-secondary/70 uppercase hidden sm:inline">
        FYC-001
      </span>
      <svg
        width="64"
        height="18"
        viewBox="0 0 64 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-70"
      >
        {BAR_WIDTHS.map((width, index) => {
          const currentX = x;
          x += width + (index % 2 === 0 ? 1.5 : 1);
          if (currentX + width > 64) return null;
          return (
            <rect
              key={index}
              x={currentX}
              y={0}
              width={width}
              height={18}
              fill={index === 7 || index === 19 ? "#FF003C" : "#FFFFFF"}
              fillOpacity={index === 7 || index === 19 ? 0.9 : 0.65}
            />
          );
        })}
      </svg>
    </div>
  );
}
