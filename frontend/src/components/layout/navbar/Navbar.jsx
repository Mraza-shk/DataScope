import "./navbar.css";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
            <div className="navbar-container">
                <NavLink to="/" className="navbar-logo">
                    <h2>📊 DataScope</h2>
                </NavLink>

                <div className="navbar-links">
                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        Browse Jobs
                    </NavLink>
                    <NavLink
                        to="/saved"
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        Saved Jobs
                    </NavLink>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;