const STEPS = [
  {
    title: "Track the move",
    text: "Prices and charts for Indian and US stocks, refreshed about every 20 minutes.",
    icon: (
      <>
        <path d="M3 17l5-6 4 3 8-9" />
        <path d="M15 5h5v5" />
      </>
    ),
  },
  {
    title: "Read the news",
    text: "Headlines are collected from Google News and tagged bullish, bearish or neutral.",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 9h8M8 13h8M8 17h5" />
      </>
    ),
  },
  {
    title: "See the reason",
    text: "Each card shows the headline that most likely explains the move. It is an approximation, not advice.",
    icon: (
      <>
        <path d="M9 18h6M10 21h4" />
        <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
      </>
    ),
  },
];

export default function HowItWorks() {
  return (
    <>
      <ol className="hw-steps">
        {STEPS.map((step, index) => (
          <li key={step.title} className="hw-step">
            <span className="hw-circle" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {step.icon}
              </svg>
            </span>
            <span className="hw-num">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="hw-title">{step.title}</h3>
            <p className="hw-text">{step.text}</p>
          </li>
        ))}
      </ol>
      <div className="hw-example" aria-label="Example of how a stock card reads">
        <span className="hw-ex-label">Example</span>
        <span className="hw-ex-stock">
          TCS <span className="hw-ex-up">{"\u25B2"} 2.1%</span>
        </span>
        <span className="hw-ex-arrow" aria-hidden="true">{"\u2192"}</span>
        <span className="hw-ex-news">&ldquo;Q4 profit beats estimates&rdquo;</span>
        <span className="hw-ex-arrow" aria-hidden="true">{"\u2192"}</span>
        <span className="hw-ex-tag">Bullish</span>
      </div>
    </>
  );
}