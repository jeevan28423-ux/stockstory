const POINTS = [
  150, 128, 140, 104, 118, 78, 96, 62, 84, 48, 74, 58, 96, 80, 118, 100, 134,
  114, 144, 126,
];
const STEP = 60;
const HEIGHT = 200;
const WIDTH = POINTS.length * STEP * 2;

const LINE = [...POINTS, ...POINTS, POINTS[0]]
  .map((y, index) => `${index === 0 ? "M" : "L"}${index * STEP} ${y}`)
  .join(" ");

export default function HeroBackdrop() {
  return (
    <div className="hero-backdrop" aria-hidden="true">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none">
        <path className="hero-area" d={`${LINE} L${WIDTH} ${HEIGHT} L0 ${HEIGHT} Z`} />
        <path className="hero-line" d={LINE} />
      </svg>
    </div>
  );
}