import { NavLink } from "react-router-dom";
import "../css/NavBar.css"

function NavBar({ right }) {
    return (
        <nav className="navBar">
            <div className="navBar-inner">
                <div className="navBar-links">
                    <NavLink
                        to="/home"
                        className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/favoritesPage"
                        className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                    >
                        Favorites
                    </NavLink>
                    <NavLink
                        to="/tutorial"
                        className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                    >
                        Tutorial
                    </NavLink>
                </div>
                {right ? <div className="navBar-right">{right}</div> : null}
            </div>
        </nav>
    )
}

export default NavBar