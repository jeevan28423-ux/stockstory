const STEPS = [
  {
    title: "Track the move",
    text: "Prices and charts for Indian and US stocks, refreshed about every 20 minutes.",
  },
  {
    title: "Read the news",
    text: "Headlines are collected from Google News and tagged bullish, bearish or neutral.",
  },
  {
    title: "See the reason",
    text: "Each card shows the headline that most likely explains the move. It is an approximation, not advice.",
  },
];

export default function HowItWorks() {
  return (
    <ol className="ov-steps">
      {STEPS.map((step, index) => (
        <li key={step.title} className="ov-step">
          <span className="ov-step-number">{String(index + 1).padStart(2, "0")}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}