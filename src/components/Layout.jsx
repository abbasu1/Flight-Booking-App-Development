import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, User, Menu } from 'lucide-react';

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <header className="header">
        <div className="container header-content">
          <Link to="/" className="logo">
            <div className="logo-icon">
              <Plane size={24} color="white" />
            </div>
            <span className="logo-text">SkyHigh</span>
          </Link>

          <nav className="desktop-nav">
            <Link to="/" className="nav-link">Flights</Link>
            <Link to="/bookings" className="nav-link">My Bookings</Link>
            <Link to="/deals" className="nav-link">Deals</Link>
          </nav>

          <div className="header-actions">
            <Link to="/login" className="btn btn-outline btn-sm">
              <User size={18} />
              <span>Sign In</span>
            </Link>
            <button className="mobile-menu-btn">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {children}
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h3>SkyHigh</h3>
              <p>Experience the world with premium travel.</p>
            </div>
            <div className="footer-links">
              <div>
                <h4>Company</h4>
                <Link to="/about">About Us</Link>
                <Link to="/careers">Careers</Link>
                <Link to="/press">Press</Link>
              </div>
              <div>
                <h4>Support</h4>
                <a href="#">Help Center</a>
                <a href="#">Terms of Service</a>
                <a href="#">Privacy Policy</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 SkyHigh Airlines. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        .app-container {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }

        .header {
          background-color: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border);
          position: sticky;
          top: 0;
          z-index: 100;
          padding: 1rem 0;
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-weight: 700;
          font-size: 1.5rem;
          color: var(--primary);
        }

        .logo-icon {
          background: linear-gradient(135deg, var(--primary), var(--primary-dark));
          padding: 8px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-md);
        }

        .nav-link {
          color: var(--text-secondary);
          font-weight: 500;
          margin: 0 1rem;
          transition: color var(--transition-fast);
        }

        .nav-link:hover {
          color: var(--primary);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .mobile-menu-btn {
          display: none;
        }

        .main-content {
          flex: 1;
        }

        .footer {
          background-color: #1e293b;
          color: #94a3b8;
          padding: 4rem 0 2rem;
          margin-top: auto;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 4rem;
          margin-bottom: 3rem;
        }

        .footer-brand h3 {
          color: white;
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }

        .footer-links {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .footer-links h4 {
          color: white;
          margin-bottom: 1.25rem;
        }

        .footer-links a {
          display: block;
          margin-bottom: 0.75rem;
          transition: color var(--transition-fast);
        }

        .footer-links a:hover {
          color: white;
        }

        .footer-bottom {
          border-top: 1px solid #334155;
          padding-top: 2rem;
          text-align: center;
          font-size: 0.875rem;
        }

        @media (max-width: 768px) {
          .desktop-nav { display: none; }
          .mobile-menu-btn { display: block; }
          .footer-content { grid-template-columns: 1fr; gap: 2rem; }
        }
      `}</style>
    </div>
  );
};

export default Layout;
