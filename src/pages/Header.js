
import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

function Header() {

    return (
        <header className="header">

            {/* Logo */}
            <div className="header-logo">
                <Link to="/">RentEase</Link>
            </div>

            {/* Navigation */}
            <nav className="header-nav">

                <NavLink to="/finder-dashboard">
                    Dashboard
                </NavLink>

                <NavLink to="/rooms">
                    Rooms
                </NavLink>

                <NavLink to="/pg">
                    PG
                </NavLink>

                <NavLink to="/hostel">
                    Hostel
                </NavLink>

            </nav>

        </header>
    );
}

export default Header;
