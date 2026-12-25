import {useState} from 'react';
import "./Navbar.css";
function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const links = ["Home","How It Works","Features","Pricing"];
    return (
        <nav className="navbar">
            <div className="navbar-logo">Logo</div>
            <button className = "hamburger" onClick={() => setMenuOpen(true)} aria-label="Open Menu">
                </button>
                <div className={`nav-menu ${menuOpen ? "active" : ""}`}>
                    <button className="close-button" onClick={() => setMenuOpen(false)} aria-label="Close Menu">
                        </button>
                        <div className="nav-links">
                            {links.map((link, index) => (
                                <a href={`#${link.toLowerCase().replaceAll(" ", "-")}`} key={index} onClick={() => setMenuOpen(false)}>
                                    {link}
                                </a>
                            ))}
                        </div>
                </div>
        </nav>
    );
}
export default Navbar;