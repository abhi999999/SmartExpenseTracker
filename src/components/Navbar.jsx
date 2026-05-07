import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <Link to="/dashboard" className="brand">
        Smart Expense Tracker
      </Link>

      <nav className="nav-actions">
        {currentUser ? (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <span className="user-email">{currentUser.email}</span>
            <button type="button" className="button secondary" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/signup" className="button primary">
              Sign Up
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
