import { cn } from "@/lib/utils";

interface ShinyTextProps {
  text: string;
  className?: string;
  speed?: number;
}

export default function ShinyText({
  text,
  className,
  speed = 5,
}: ShinyTextProps) {
  return (
    <span
      className={cn(
        "inline-block bg-gradient-to-r from-neutral-900 via-neutral-500 to-neutral-900 bg-[length:200%_auto] bg-clip-text text-transparent",
        className
      )}
      style={{
        animation: `shine ${speed}s linear infinite`,
      }}
    >
      {text}
      <style>{`
        @keyframes shine {
          to {
            background-position: 200% center;
          }
        }
      `}</style>
    </span>
  );
}
