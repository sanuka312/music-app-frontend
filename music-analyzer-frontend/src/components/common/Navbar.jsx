import { NavLink } from 'react-router-dom';
import '../../styles/navbar.css';
function Navbar() {
  const getClass = ({ isActive }) => 
    isActive ? 'nav-link-active' : 'nav-link';

  return(
    <nav className="navbar">
      <div className="navbar-logo">Music Analyzer</div>
      <div className="navbar-links">
        <NavLink to="/" className={getClass}>Upload</NavLink>
        <NavLink to="/result" className={getClass}>Result</NavLink>
        <NavLink to="/history" className={getClass}>History</NavLink>
      </div>
    </nav>
  )
}

export default Navbar;