import Link from "next/link";
import { BRAND } from "@/lib/media";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <img className="logo-dark" src={BRAND.logoDark} alt="Hunting Australia" width={220} height={34} />
            <p className="footer-blurb">
              An independent field guide to hunting in Australia. Not a government agency, and not a permit.
            </p>
          </div>
          <div>
            <h2>Guide</h2>
            <ul>
              <li><Link href="/licensing">Licences and seasons</Link></li>
              <li><Link href="/animals">Animals</Link></li>
              <li><Link href="/armory">Armory</Link></li>
              <li><Link href="/areas">Areas</Link></li>
              <li><Link href="/events">Events</Link></li>
            </ul>
          </div>
          <div>
            <h2>Places</h2>
            <ul>
              <li><Link href="/states">States and territories</Link></li>
              <li><Link href="/gun-shops">Gun shops</Link></li>
              <li><Link href="/shooting-ranges">Shooting ranges</Link></li>
              <li><Link href="/states/vic">Victoria</Link></li>
              <li><Link href="/news">News</Link></li>
              <li><Link href="/journal">Journal</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
          </div>
          <div>
            <h2>Authorities</h2>
            <ul>
              <li><a href="https://www.gma.vic.gov.au/">Game Management Authority</a></li>
              <li><a href="https://www.parks.vic.gov.au/things-to-do/hunting">Parks Victoria hunting</a></li>
              <li><a href="https://www.dpi.nsw.gov.au/hunting">NSW DPI Hunting</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-legal">
          <span>Hunting Australia. Seasons, boundaries and licence classes change. Check the authority for the state you are hunting in before you go.</span>
          <span>Hunt legal. Hunt ethical.</span>
        </div>
      </div>
    </footer>
  );
}
