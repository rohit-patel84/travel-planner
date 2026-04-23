import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Menu, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useState } from 'react';
import styles from './Header.module.css';

export const Header = () => {
  const navigate = useNavigate();
  const { logout, isAuthenticated, currentUser } = useAppContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className={styles.header}>
      <div className={`${styles.container} container`}>
        <Link to="/" className={styles.logo} onClick={() => setMobileMenuOpen(false)}>
          <span className={styles.logoText}>✈️ TravelPlanner</span>
        </Link>

        <nav className={`${styles.nav} ${mobileMenuOpen ? styles.mobileOpen : ''}`}>
          <div className={styles.navLinks}>
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className={styles.navLink}>
              Home
            </Link>
            {isAuthenticated && (
              <>
                <Link to="/my-trips" onClick={() => setMobileMenuOpen(false)} className={styles.navLink}>
                  My Trips
                </Link>
              </>
            )}
          </div>

          <div className={styles.actions}>
            {isAuthenticated ? (
              <div className={styles.userMenu}>
                <span className={styles.userName}>{currentUser?.name}</span>
                <button
                  onClick={handleLogout}
                  className={styles.logoutBtn}
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className={styles.loginBtn}
              >
                Login
              </button>
            )}
          </div>
        </nav>

        <button
          className={styles.mobileMenuBtn}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};
