import { useMemo } from "react";

export function SnowfallOverlay({ active }: { active: boolean }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 5.7) % 100}%`,
        duration: `${7 + (i % 6)}s`,
        delay: `${(i % 5) * 0.9}s`,
        size: 10 + (i % 4) * 3,
      })),
    [],
  );

  if (!active) return null;

  return (
    <div aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: f.left,
            fontSize: f.size,
            animationDuration: f.duration,
            animationDelay: f.delay,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
