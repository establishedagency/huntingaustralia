import Link from "next/link";
import { CloseNavOnNavigate } from "@/components/CloseNavOnNavigate";
import { BRAND } from "@/lib/media";

const links = [
  { href: "/licensing", label: "Licences" },
  { href: "/animals", label: "Animals" },
  { href: "/armory", label: "Armory" },
  { href: "/areas", label: "Areas" },
  { href: "/gun-shops", label: "Gun shops" },
  { href: "/shooting-ranges", label: "Shooting ranges" },
  { href: "/states", label: "States" },
  { href: "/events", label: "Events" },
  { href: "/news", label: "News" },
  { href: "/journal", label: "Journal" },
];

export function Header() {
  return (
    <header className="nav">
      <CloseNavOnNavigate />
      <div className="wrap nav-inner">
        <Link href="/" className="logo" aria-label="Hunting Australia home">
          <img src={BRAND.logoLight} alt="" width={276} height={42} />
        </Link>
        <input id="menu" type="checkbox" className="nav-toggle" aria-label="Open menu" />
        <nav className="nav-links" aria-label="Main">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <label htmlFor="menu" className="nav-burger" aria-hidden="true">
          <span />
          <span />
          <span />
        </label>
      </div>
    </header>
  );
}
