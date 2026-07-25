import "./navbar.css";
import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">

            <div className="navbar-container">

                <NavLink to="/" className="navbar-logo">
                    <h2>📊 DataScope</h2>
                </NavLink>

                <div className="navbar-links">

                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >
                        Browse Jobs
                    </NavLink>

                    <NavLink
                        to="/saved"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >
                        Saved Jobs
                    </NavLink>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;