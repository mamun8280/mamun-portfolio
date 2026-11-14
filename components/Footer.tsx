import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-motto">Build. Learn. Improve.</p>
        <div className="footer-bottom">
          <Link className="brand" href="/">
            <span className="brand-mark">M</span>
            <span>Mamun</span>
          </Link>
          <p>Designed and built with curiosity by Mamun.</p>
          <a className="footer-top" href="#main">Back to top</a>
          <span>© {new Date().getFullYear()} Mamun</span>
        </div>
      </div>
    </footer>
  );
}
