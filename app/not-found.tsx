import Link from "next/link";

export default function NotFound() {
  return (
    <div className="state-page">
      <h1>Page not found</h1>
      <p>That page doesn&apos;t exist. Head back to the market overview.</p>
      <Link href="/" className="chip">
        Back to home
      </Link>
    </div>
  );
}