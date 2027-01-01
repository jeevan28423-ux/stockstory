const CARD_COUNT = 6;
const TILE_COUNT = 12;
const NEWS_COUNT = 5;

function range(count: number) {
  return Array.from({ length: count }, (_, index) => index);
}

export function StocksSkeleton() {
  return (
    <div className="sk-wrap" role="status" aria-label="Loading stocks">
      <div className="sk sk-strip" />
      <div className="sk sk-title" />
      <div className="sk-tiles">
        {range(TILE_COUNT).map((index) => (
          <div key={index} className="sk sk-tile" />
        ))}
      </div>
      <div className="sk sk-title" />
      <div className="sk sk-filter" />
      <div className="sk-grid">
        {range(CARD_COUNT).map((index) => (
          <div key={index} className="sk-card">
            <div className="sk sk-line sk-w50" />
            <div className="sk sk-price" />
            <div className="sk sk-chart" />
            <div className="sk sk-line sk-w70" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function NewsSkeleton() {
  return (
    <div className="sk-wrap" role="status" aria-label="Loading news">
      <div className="sk sk-mood" />
      <div className="sk sk-filter" />
      <div className="sk-news">
        {range(NEWS_COUNT).map((index) => (
          <div key={index} className="sk-card">
            <div className="sk sk-line sk-w90" />
            <div className="sk sk-line sk-w40" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function DetailSkeleton({ label }: { label: string }) {
  return (
    <div className="sk-wrap" role="status" aria-label={`Loading ${label}`}>
      <div className="sk-card">
        <div className="sk sk-line sk-w40" />
        <div className="sk sk-price" />
        <div className="sk sk-chart sk-tall" />
      </div>
      <div className="sk-news">
        {range(3).map((index) => (
          <div key={index} className="sk-card">
            <div className="sk sk-line sk-w90" />
            <div className="sk sk-line sk-w40" />
          </div>
        ))}
      </div>
    </div>
  );
}