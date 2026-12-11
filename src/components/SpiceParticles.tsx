/** Deterministic drifting spice specks (CSS only, hidden under reduced-motion). */
const specks = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 53) % 100,
  size: 3 + ((i * 7) % 5),
  delay: (i * 1.7) % 14,
  duration: 16 + ((i * 5) % 12),
  color: ["#f0a30a", "#c4161c", "#e9b824", "#c9a24a"][i % 4],
}));

export default function SpiceParticles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
      {specks.map((s, i) => (
        <span
          key={i}
          className="absolute -bottom-4 animate-drift rounded-full opacity-0"
          style={{
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            background: s.color,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
