"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const pathname = usePathname();
  const onHome = pathname === "/";

  // Highlight the link of the section currently in view (home page only).
  useEffect(() => {
    if (!onHome) {
      setActive("");
      return;
    }
    const ids = ["home", ...links.map((link) => link.id)];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [onHome]);

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <nav className="nav-pill" aria-label="Main navigation">
          <Link className="brand" href="/" onClick={() => setOpen(false)}>
            <span className="brand-mark">M</span>
            <span>Mamun</span>
          </Link>

          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen(!open)}
          >
            <span /><span />
          </button>

          <div id="nav-links" className={`nav-links ${open ? "is-open" : ""}`}>
            {links.map((link) => (
              <Link
                key={link.id}
                href={`/#${link.id}`}
                className={active === link.id ? "is-active" : undefined}
                aria-current={active === link.id ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link className="nav-cta" href="/#contact" onClick={() => setOpen(false)}>
              Let&rsquo;s talk
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
