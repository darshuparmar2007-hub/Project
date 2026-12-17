
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Home.css";

import home1 from "./images/home1.jpg";
import home2 from "./images/home2.jpg";
import home3 from "./images/home3.jpg";

function Home() {

    const navigate = useNavigate();

    const [deviceMode, setDeviceMode] = useState("desktop");

    const [menuOpen, setMenuOpen] = useState(false);

    const categories = [
        {
            id: 1,
            title: "Rooms",
            description: "Find comfortable and affordable rooms.",
            image: home1,
            type: "Room"
        },
        {
            id: 2,
            title: "PG",
            description: "Find the best paying guest accommodation.",
            image: home2,
            type: "PG"
        },
        {
            id: 3,
            title: "Hostels",
            description: "Find safe and budget-friendly hostels.",
            image: home3,
            type: "Hostel"
        }
    ];

    const benefits = [
        {
            id: 1,
            icon: "✓",
            title: "Verified Properties",
            description: "Find trusted and verified rooms, PGs and hostels."
        },
        {
            id: 2,
            icon: "☎",
            title: "24/7 Support",
            description: "Get support whenever you need help."
        },
        {
            id: 3,
            icon: "⌂",
            title: "Easy Booking",
            description: "Send booking requests easily from anywhere."
        },
        {
            id: 4,
            icon: "₹",
            title: "Affordable Rent",
            description: "Choose accommodation according to your budget."
        }
    ];

    const media = [
        {
            id: 1,
            image: home1,
            title: "Comfortable Rooms"
        },
        {
            id: 2,
            image: home2,
            title: "Beautiful PG Accommodation"
        },
        {
            id: 3,
            image: home3,
            title: "Affordable Hostels"
        }
    ];

    function exploreCategory(selectedType) {

        navigate("/finder-dashboard", {
            state: {
                type: selectedType
            }
        });
    }

    // Image Open Function
    function handleImage(image) {
        window.open(image, "_blank");
    }

    // Close Mobile Menu
    function closeMenu() {
        setMenuOpen(false);
    }

    return (

        <div className={`website device-${deviceMode}`}>

            <header className="header">

                <div className="logo">
                    <Link to="/" onClick={closeMenu}>
                        <span>⌂</span> RentEase
                    </Link>
                </div>

                <div className="device-options">

                    <button
                        className={
                            deviceMode === "desktop" ? "selected" : ""
                        }
                        onClick={() => setDeviceMode("desktop")}
                        title="Desktop"
                        aria-label="Desktop preview"
                    >
                        <svg viewBox="0 0 24 24">
                            <rect
                                x="2"
                                y="3"
                                width="20"
                                height="14"
                                rx="1"
                            />
                            <path d="M8 21h8M12 17v4" />
                        </svg>
                    </button>

                    <button
                        className={
                            deviceMode === "tablet" ? "selected" : ""
                        }
                        onClick={() => setDeviceMode("tablet")}
                        title="Tablet"
                        aria-label="Tablet preview"
                    >
                        <svg viewBox="0 0 24 24">
                            <rect
                                x="5"
                                y="2"
                                width="14"
                                height="20"
                                rx="2"
                            />
                            <path d="M11 19h2" />
                        </svg>
                    </button>

                    <button
                        className={
                            deviceMode === "mobile" ? "selected" : ""
                        }
                        onClick={() => setDeviceMode("mobile")}
                        title="Mobile"
                        aria-label="Mobile preview"
                    >
                        <svg viewBox="0 0 24 24">
                            <rect
                                x="7"
                                y="2"
                                width="10"
                                height="20"
                                rx="2"
                            />
                            <path d="M11 18h2" />
                        </svg>
                    </button>

                </div>

                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <nav className={`nav ${menuOpen ? "active" : ""}`}>

                    <a href="#home" onClick={closeMenu}>
                        Home
                    </a>

                    <a href="#categories" onClick={closeMenu}>
                        Categories
                    </a>

                    <a href="#about" onClick={closeMenu}>
                        About
                    </a>

                    <a href="#media" onClick={closeMenu}>
                        Media
                    </a>

                    <a href="#contact" onClick={closeMenu}>
                        Contact
                    </a>

                    <Link
                        to="/finder-dashboard"
                        onClick={closeMenu}
                    >
                        Explore
                    </Link>

                    <Link
                        to="/login"
                        className="login"
                        onClick={closeMenu}
                    >
                        Login
                    </Link>

                    <Link
                        to="/register"
                        className="register"
                        onClick={closeMenu}
                    >
                        Register
                    </Link>

                </nav>

            </header>

            <section className="hero" id="home">

                <div className="hero-content">

                    <h1>
                        Find Your <span>Perfect Room</span>
                    </h1>

                    <h3>
                        Room • PG • Hostel – All in One Place
                    </h3>

                    <div className="features">

                        <span>✓ Verified Properties</span>

                        <span>✓ Affordable Rent</span>

                        <span>✓ Easy Booking</span>

                    </div>

                </div>

            </section>

            
            <section className="section" id="categories">

                <div className="section-title">

                    <small>EXPLORE ACCOMMODATION</small>

                    <h2>Find Your Perfect Stay</h2>

                    <p>
                        Choose from rooms, PGs and hostels
                        according to your needs.
                    </p>

                </div>


                <div className="category-grid">

                    {categories.map((item) => (

                        <div className="category-card" key={item.id}>

                            <img
                                src={item.image}
                                alt={item.title}
                            />

                            <div className="category-info">

                                <h3>{item.title}</h3>

                                <p>{item.description}</p>

                                <button
                                    onClick={() => exploreCategory(item.type)}
                                >
                                    Explore {item.title}
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            </section>

            <section className="why" id="about">

                <div className="section-title">

                    <small>WHY CHOOSE US</small>

                    <h2>Why Choose RentEase?</h2>

                    <p>
                        We make finding your perfect accommodation
                        simple and convenient.
                    </p>

                </div>


                <div className="why-grid">

                    {benefits.map((item) => (

                        <div className="why-card" key={item.id}>

                            <div className="benefit-icon">
                                {item.icon}
                            </div>

                            <h3>{item.title}</h3>

                            <p>{item.description}</p>

                        </div>

                    ))}

                </div>

            </section>

            <section className="media-section" id="media">

                <div className="section-title">

                    <small>OUR GALLERY</small>

                    <h2>Explore Our Gallery</h2>

                    <p>
                        Take a look at different accommodation options.
                    </p>

                </div>


                <div className="media-grid">

                    {media.map((item) => (

                        <div
                            className="media-card"
                            key={item.id}
                            onClick={() => handleImage(item.image)}
                        >

                            <img
                                src={item.image}
                                alt={item.title}
                            />

                            <span>{item.title}</span>

                        </div>

                    ))}

                </div>

                <div className="video-container">

                    <video controls poster={home1}>

                        <source
                            src="/videos/rentease-video.mp4"
                            type="video/mp4"
                        />

                        Your browser does not support video.

                    </video>


                    <div className="video-info">

                        <h2>Discover RentEase</h2>

                        <p>
                            RentEase helps students and working
                            professionals find suitable rooms,
                            PGs and hostels in their preferred
                            locations and budget.

                            Explore different properties and
                            choose a comfortable place to stay.
                        </p>

                    </div>

                </div>

            </section>

            <footer id="contact">

                <div className="footer-content">

                    <div className="footer-box">

                        <div className="footer-logo">
                            <span>⌂</span> RentEase
                        </div>

                        <p>
                            RentEase helps students and working
                            professionals find comfortable and
                            affordable rooms, PGs and hostels.
                        </p>

                    </div>

                    <div className="footer-box">

                        <h3>Quick Links</h3>

                        <Link to="/">Home</Link>

                        <a href="#about">About Us</a>

                        <a href="#categories">Categories</a>

                        <a href="#media">Gallery</a>

                    </div>

                    <div className="footer-box">

                        <h3>Accommodation</h3>

                        <Link to="/room-page">Rooms</Link>

                        <Link to="/pg-page">PG</Link>

                        <Link to="/hostel-page">Hostels</Link>

                        <Link to="/finder-dashboard">
                            Dashboard
                        </Link>

                    </div>

                    <div className="footer-box">

                        <h3>Contact Us</h3>

                        <p>Surat, Gujarat, India</p>

                        <p>Email: support@rentease.com</p>

                        <p>Phone: +91 98765 43210</p>

                    </div>

                </div>

                <div className="copyright">

                    <p>
                        © 2026 RentEase. All Rights Reserved.
                    </p>

                </div>

            </footer>

        </div>

    );

}

export default Home;
