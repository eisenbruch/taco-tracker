import { useMemo } from "react";

const TACO_EMOJIS = ["🌮", "🫔", "🌶️", "🥑", "🍋‍🟩"];
const COUNT = 80;

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

export default function TacoBackground() {
  const tacos = useMemo(() => {
    const rand = seededRandom(42);
    return Array.from({ length: COUNT }, (_, i) => ({
      id: i,
      emoji: TACO_EMOJIS[Math.floor(rand() * TACO_EMOJIS.length)],
      top: rand() * 100,
      left: rand() * 100,
      size: 1.2 + rand() * 2.8,
      rotation: rand() * 360,
      opacity: 0.08 + rand() * 0.15,
    }));
  }, []);

  return (
    <div className="taco-background">
      {tacos.map((t) => (
        <span
          key={t.id}
          className="taco-bg-emoji"
          style={{
            top: `${t.top}%`,
            left: `${t.left}%`,
            fontSize: `${t.size}rem`,
            transform: `rotate(${t.rotation}deg)`,
            opacity: t.opacity,
          }}
        >
          {t.emoji}
        </span>
      ))}
    </div>
  );
}
