import { Link } from "react-router-dom";
import DarkModeToggle from "../../components/DarkmodeToggle/page";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        🚗 DriveNow
      </Link>

      <button className="hamburger" aria-label="Toggle Menu">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul className="navbar-links" id="nav-menu">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Our Fleet</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/profile">Profile</Link></li>
        <li><Link to="/cart">Cart 🛒</Link></li>
        <li><Link to="/reviews">Reviews</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><DarkModeToggle /></li>  {/* ADD THIS LINE */}
        <li><Link to="/signup"><button className="btn-nav">Sign Up</button></Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;