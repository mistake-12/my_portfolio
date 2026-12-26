const STATIC_GRAIN_SVG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='0.9'/%3E%3C/svg%3E\")";

export default function NoiseTexture() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-[0.03] motion-reduce:hidden"
      style={{
        backgroundImage: STATIC_GRAIN_SVG,
        backgroundRepeat: "repeat",
        backgroundSize: "180px 180px",
        contain: "strict",
        transform: "translateZ(0)",
      }}
    />
  );
}
