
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
  const [dark, setDark] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("mamun-theme");
    const isDark = savedTheme === "dark";

    setDark(isDark);
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }, []);

  // Toggle dark and light theme
  const toggleTheme = () => {
    const nextTheme = !dark;

    setDark(nextTheme);
    document.documentElement.dataset.theme = nextTheme ? "dark" : "light";

    localStorage.setItem("mamun-theme", nextTheme ? "dark" : "light");
  };

  // Active section detection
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
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [onHome]);

  // Close mobile menu using Escape
  useEffect(() => {
    if (!open) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <nav className="nav-pill" aria-label="Main navigation">

          {/* Brand */}
          <Link
            className="brand"
            href="/"
            onClick={() => setOpen(false)}
          >
            <span className="brand-mark">M</span>
            <span>
              Mamun<span className="brand-dot">.</span>
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen((previous) => !previous)}
          >
            <span />
            <span />
          </button>

          {/* Navigation Links */}
          <div
            id="nav-links"
            className={`nav-links ${open ? "is-open" : ""}`}
          >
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

            {/* Theme Toggle */}
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
              title={`Switch to ${dark ? "light" : "dark"} mode`}
            >
              <span aria-hidden="true">
                {dark ? "☀" : "☾"}
              </span>
            </button>

            {/* Contact Button */}
            <Link
              className="nav-cta"
              href="/#contact"
              onClick={() => setOpen(false)}
            >
              Let's talk <span aria-hidden="true">↗</span>
            </Link>
          </div>

        </nav>
      </div>
    </header>
  );
}
