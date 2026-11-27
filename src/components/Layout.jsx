import { Outlet, NavLink, Link } from 'react-router-dom';
import { Camera } from 'lucide-react';

export default function Layout() {
  return (
    <div className="site-shell">

      <header className="navbar">
        <div className="container nav-inner">

          <Link to="/" className="brand">
            <span className="logo-box">
              <Camera size={24} />
            </span>
            <span>عدسة</span>
          </Link>

          <nav>
            <NavLink to="/" end>
              الرئيسية
            </NavLink>

            <NavLink to="/blog">
              المدونة
            </NavLink>
          </nav>

          <Link to="/blog" className="nav-cta">
            استكشف المقالات
          </Link>

        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <div className="container footer-grid">

          <div>
            <div className="brand">
              <span className="logo-box">
                <Camera size={22} />
              </span>
              <span>عدسة</span>
            </div>
          </div>

          <div>
            <h4>روابط سريعة</h4>
            <Link to="/">الرئيسية</Link>
            <Link to="/blog">المدونة</Link>
          </div>

          <div>
            <h4>تابعنا</h4>

            <div className="socials">
              <a href="#" aria-label="instagram">
                IG
              </a>

              <a href="#" aria-label="youtube">
                YT
              </a>

              <a href="#" aria-label="twitter">
                X
              </a>
            </div>
          </div>

        </div>

        <div className="copyright">
          © 2026 عدسة - جميع الحقوق محفوظة
        </div>
      </footer>

    </div>
  );
}