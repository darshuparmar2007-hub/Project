
import React from "react";
import "./Sellerheader.css";

function SellerHeader() {
    return (
        <header className="seller-header">

            {/* Logo */}
            <div className="seller-logo">
                <span className="logo-icon">⌂</span>
                <h2>SmartStay</h2>
            </div>

            {/* Navigation */}
            <nav className="seller-nav">

                <a href="/seller-dashboard" className="active">
                    Dashboard
                </a>

                <a href="/add-property">
                    Add Property
                </a>

                <a href="/my-products">
                    My Properties
                </a>

                <a href="/seller-orders">
                    Bookings
                </a>

                <a href="/seller-profile">
                    Profile
                </a>

                <a href="/logout">
                    Logout
                </a>

            </nav>

        </header>
    );
}

export default SellerHeader;
