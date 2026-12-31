const TERMS = [
  {
    term: "Bullish",
    text: "News or a mood that suggests prices may rise. Shown in green.",
  },
  {
    term: "Bearish",
    text: "News or a mood that suggests prices may fall. Shown in red.",
  },
  {
    term: "Market cap",
    text: "The total value of a company's shares: share price times the number of shares.",
  },
  {
    term: "P/E ratio",
    text: "Share price divided by yearly earnings per share. It hints at how expensive a stock is compared with its profits.",
  },
  {
    term: "52-week high / low",
    text: "The highest and lowest prices a stock has traded at in the past year.",
  },
  {
    term: "Volume",
    text: "How many shares changed hands in a day. High volume means lots of activity.",
  },
  {
    term: "Sector",
    text: "A group of similar companies, such as banking, pharma or IT.",
  },
  {
    term: "Index",
    text: "A basket of top companies that shows how a market is doing, like Sensex, Nifty 50 or the S&P 500.",
  },
];

export default function Glossary() {
  return (
    <dl className="gl-grid">
      {TERMS.map((item) => (
        <div key={item.term} className="gl-item">
          <dt>{item.term}</dt>
          <dd>{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}