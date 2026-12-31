type Exchange = {
  name: string;
  timeZone: string;
  opens: number;
  closes: number;
};

const EXCHANGES: Exchange[] = [
  { name: "NSE", timeZone: "Asia/Kolkata", opens: 9 * 60 + 15, closes: 15 * 60 + 30 },
  { name: "NYSE", timeZone: "America/New_York", opens: 9 * 60 + 30, closes: 16 * 60 },
];

function isOpenNow(exchange: Exchange, now: Date): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: exchange.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const read = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const weekday = read("weekday");
  if (weekday === "Sat" || weekday === "Sun") return false;
  const minutes = Number(read("hour")) * 60 + Number(read("minute"));
  return minutes >= exchange.opens && minutes < exchange.closes;
}

function getStatuses() {
  const now = new Date();
  return EXCHANGES.map((exchange) => ({
    name: exchange.name,
    open: isOpenNow(exchange, now),
  }));
}

export default function MarketStatus() {
  const statuses = getStatuses();
  return (
    <div className="mkt-status">
      {statuses.map((status) => (
        <span key={status.name} className="mkt-item">
          <span className={status.open ? "mkt-dot is-open" : "mkt-dot"} />
          {status.name} <strong>{status.open ? "open" : "closed"}</strong>
        </span>
      ))}
    </div>
  );
}