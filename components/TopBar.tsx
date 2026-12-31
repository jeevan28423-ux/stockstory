import Image from "next/image";
import Link from "next/link";
import SearchBar from "./SearchBar";
import WatchlistLink from "./WatchlistLink";

export default function TopBar() {
  return (
    <header className="topbar">
      <Link href="/" className="brand" aria-label="StockStory home">
        <Image
          src="/logo-mark.png"
          alt=""
          width={154}
          height={120}
          className="brand-mark"
          priority
        />
        <span className="brand-text">
          Stock<span>Story</span>
        </span>
      </Link>
      <SearchBar />
      <nav className="topbar-right">
        <WatchlistLink />
      </nav>
    </header>
  );
}