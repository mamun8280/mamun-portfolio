
import Link from "next/link";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/mamun8280",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ma-mun-55188432b",
  },
  {
    name: "Portfolio",
    href: "https://mamun-portfolio-fawn.vercel.app/",
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-intro">
            <Link className="brand" href="/">
              <span className="brand-mark">M</span>
              <span>Mamun</span>
            </Link>

            <p className="footer-motto">
              Build. Learn. Improve.
            </p>

            <p className="footer-description">
              Creating modern web experiences with passion,
              creativity, and continuous learning.
            </p>
          </div>

          <div className="footer-social">
            <h3>Connect With Me</h3>

            <div className="footer-social-links">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.name}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Mamun. All rights reserved.
          </p>

          <p>Designed and built with curiosity by Mamun.</p>

          <a className="footer-top" href="#main">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
