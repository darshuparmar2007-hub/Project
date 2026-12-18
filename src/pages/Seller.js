
import React from "react";
import "./Seller.css";
import SellerHeader from "./SellerHeader";

import pg1 from "./images/pg1.jpg";
import pg2 from "./images/pg2.jpg";

function SellerDashboard() {

    const bookings = [
        {
            customer: "Rahul Patel",
            property: "Sunshine PG",
            amount: "₹7,500",
            status: "Pending",
            date: "10 Dec 2026"
        },
        {
            customer: "Priya Shah",
            property: "Green Residency",
            amount: "₹6,500",
            status: "Confirmed",
            date: "08 Dec 2026"
        },
        {
            customer: "Amit Kumar",
            property: "Sunshine PG",
            amount: "₹7,500",
            status: "Confirmed",
            date: "05 Dec 2026"
        },
        {
            customer: "Neha Desai",
            property: "Green Residency",
            amount: "₹6,500",
            status: "Cancelled",
            date: "02 Dec 2026"
        }
    ];

    const properties = [
        {
            name: "Sunshine PG",
            location: "Surat, Gujarat",
            price: "₹7,500 / month",
            image: pg1
        },
        {
            name: "Green Residency",
            location: "Surat, Gujarat",
            price: "₹6,500 / month",
            image: pg2
        }
    ];

    return (
        <div className="seller-dashboard">

            {/* Header */}
            <SellerHeader />

            <div className="seller-container">

                {/* Welcome Section */}
                <div className="seller-welcome-section">

                    <div>
                        <h1>Seller Dashboard</h1>
                        <p>
                            Welcome back! Manage your properties
                            and bookings.
                        </p>
                    </div>

                    <button className="add-property-btn">
                        + Add Property
                    </button>

                </div>

                {/* Statistics Cards */}
                <div className="seller-stats">

                    <div className="stat-card properties-stat">
                        <div className="stat-icon">🏠</div>
                        <div>
                            <h3>Total Properties</h3>
                            <h2>12</h2>
                            <p>Listed properties</p>
                        </div>
                    </div>

                    <div className="stat-card bookings-stat">
                        <div className="stat-icon">📅</div>
                        <div>
                            <h3>Total Bookings</h3>
                            <h2>28</h2>
                            <p>All bookings</p>
                        </div>
                    </div>

                    <div className="stat-card pending-stat">
                        <div className="stat-icon">◷</div>
                        <div>
                            <h3>Pending Bookings</h3>
                            <h2>05</h2>
                            <p>Waiting for approval</p>
                        </div>
                    </div>

                    <div className="stat-card earnings-stat">
                        <div className="stat-icon">₹</div>
                        <div>
                            <h3>Total Earnings</h3>
                            <h2>₹45,000</h2>
                            <p>Overall earnings</p>
                        </div>
                    </div>

                </div>

                {/* My Properties */}
                <section className="seller-section">

                    <div className="section-heading">
                        <h2>My Properties</h2>
                        <a href="/my-products">View All →</a>
                    </div>

                    <div className="property-list">

                        {properties.map((property, index) => (

                            <div className="property-card" key={index}>

                                <img
                                    src={property.image}
                                    alt={property.name}
                                />

                                <div className="property-info">

                                    <h3>{property.name}</h3>

                                    <p>📍 {property.location}</p>

                                    <h4>{property.price}</h4>

                                    <span className="available-status">
                                        ● Available
                                    </span>

                                </div>

                                <button className="edit-btn">
                                    ✎ Edit
                                </button>

                            </div>

                        ))}

                    </div>

                </section>

                {/* Recent Bookings */}
                <section className="seller-section">

                    <div className="section-heading">
                        <h2>Recent Bookings</h2>
                        <a href="/seller-orders">View All →</a>
                    </div>

                    <div className="table-responsive">

                        <table className="booking-table">

                            <thead>
                                <tr>
                                    <th>Customer</th>
                                    <th>Property</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th>Booking Date</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {bookings.map((booking, index) => (

                                    <tr key={index}>

                                        <td>{booking.customer}</td>

                                        <td>{booking.property}</td>

                                        <td>{booking.amount}</td>

                                        <td>
                                            <span className={`booking-status ${booking.status.toLowerCase()}`}>
                                                {booking.status}
                                            </span>
                                        </td>

                                        <td>{booking.date}</td>

                                        <td>
                                            <button className="view-btn">
                                                View
                                            </button>
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </section>

            </div>

        </div>
    );
}

export default SellerDashboard;
