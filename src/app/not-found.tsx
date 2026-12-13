import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap page-title">
        <p className="kicker">404</p>
        <h1>That page is not on the map</h1>
        <p className="lede">The guide does not have a page at this address.</p>
        <p>
          <Link className="btn btn-line" href="/">
            Back to the field guide
          </Link>
        </p>
      </div>
    </section>
  );
}
