
import { Link } from "react-router-dom";
import "./PGPage.css";
import Header from "./Header";

// PG Data
const pgData = [
    {
        id: 1,
        title: "Comfortable Girls PG",
        city: "Surat",
        area: "Adajan",
        rent: 6000,
        sharing: "Double Sharing",
        gender: "Girls",
        image: "/images/pg1.jpg",
        facilities: ["Wi-Fi", "Food", "Laundry", "AC"]
    },
    {
        id: 2,
        title: "Premium Boys PG",
        city: "Surat",
        area: "Vesu",
        rent: 7500,
        sharing: "Single Sharing",
        gender: "Boys",
        image: "/images/pg2.jpg",
        facilities: ["Wi-Fi", "Food", "Parking", "AC"]
    },
    {
        id: 3,
        title: "Affordable Student PG",
        city: "Surat",
        area: "Varachha",
        rent: 4500,
        sharing: "Triple Sharing",
        gender: "Boys",
        image: "/images/pg3.jpg",
        facilities: ["Wi-Fi", "Food", "Laundry"]
    },
    {
        id: 4,
        title: "Modern Girls PG",
        city: "Ahmedabad",
        area: "Navrangpura",
        rent: 8000,
        sharing: "Double Sharing",
        gender: "Girls",
        image: "/images/pg4.jpg",
        facilities: ["Wi-Fi", "Food", "AC", "Security"]
    },
    {
        id: 5,
        title: "Luxury Working PG",
        city: "Ahmedabad",
        area: "Satellite",
        rent: 10000,
        sharing: "Single Sharing",
        gender: "Boys",
        image: "/images/pg5.jpg",
        facilities: ["Wi-Fi", "Food", "Parking", "AC"]
    },
    {
        id: 6,
        title: "Budget Friendly PG",
        city: "Vadodara",
        area: "Alkapuri",
        rent: 5000,
        sharing: "Triple Sharing",
        gender: "Girls",
        image: "/images/pg6.jpg",
        facilities: ["Wi-Fi", "Food", "Laundry"]
    },
    {
        id: 7,
        title: "Premium Girls PG",
        city: "Surat",
        area: "Vesu",
        rent: 8500,
        sharing: "Single Sharing",
        gender: "Girls",
        image: "/images/pg1.jpg",
        facilities: ["Wi-Fi", "Food", "AC", "CCTV"]
    },
    {
        id: 8,
        title: "Comfortable Boys PG",
        city: "Ahmedabad",
        area: "Bodakdev",
        rent: 6500,
        sharing: "Double Sharing",
        gender: "Boys",
        image: "/images/pg2.jpg",
        facilities: ["Wi-Fi", "Food", "Laundry", "Security"]
    },
    {
        id: 9,
        title: "Affordable Girls PG",
        city: "Vadodara",
        area: "Manjalpur",
        rent: 4500,
        sharing: "Triple Sharing",
        gender: "Girls",
        image: "/images/pg3.jpg",
        facilities: ["Wi-Fi", "Food", "Parking"]
    },
    {
        id: 10,
        title: "Modern Boys PG",
        city: "Surat",
        area: "Piplod",
        rent: 7000,
        sharing: "Double Sharing",
        gender: "Boys",
        image: "/images/pg4.jpg",
        facilities: ["Wi-Fi", "Food", "AC", "Laundry"]
    },
    {
        id: 11,
        title: "Student Both PG",
        city: "Ahmedabad",
        area: "Navrangpura",
        rent: 7500,
        sharing: "Triple Sharing",
        gender: "Both",
        image: "/images/pg5.jpg",
        facilities: ["Wi-Fi", "Food", "Study Room", "Security"]
    },
    {
        id: 12,
        title: "Premium Co-ed PG",
        city: "Vadodara",
        area: "Alkapuri",
        rent: 9000,
        sharing: "Single Sharing",
        gender: "Both",
        image: "/images/pg6.jpg",
        facilities: ["Wi-Fi", "Food", "AC", "Parking"]
    }
];

// Filter Function
function filterPGs() {

    const search = document.getElementById("pgSearch").value.toLowerCase();
    const city = document.getElementById("pgCity").value;
    const sharing = document.getElementById("pgSharing").value;
    const gender = document.getElementById("pgGender").value;
    const maxRent = document.getElementById("pgRent").value;

    let count = 0;

    const cards = document.querySelectorAll(".pg-card");

    cards.forEach(function (card) {

        const title = card.dataset.title.toLowerCase();
        const area = card.dataset.area.toLowerCase();
        const cardCity = card.dataset.city;
        const cardSharing = card.dataset.sharing;
        const cardGender = card.dataset.gender;
        const rent = Number(card.dataset.rent);

        const searchMatch =
            title.includes(search) ||
            area.includes(search) ||
            cardCity.toLowerCase().includes(search);

        const cityMatch =
            city === "All" || cardCity === city;

        const sharingMatch =
            sharing === "All" || cardSharing === sharing;

        const genderMatch =
            gender === "All" || cardGender === gender;

        const rentMatch =
            maxRent === "All" || rent <= Number(maxRent);

        if (
            searchMatch &&
            cityMatch &&
            sharingMatch &&
            genderMatch &&
            rentMatch
        ) {
            card.style.display = "block";
            count++;
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("pgCount").innerText =
        count + " PGs Found";

    document.getElementById("pgNoResults").style.display =
        count === 0 ? "block" : "none";
}

function PGPage() {

    return (
        <div className="pg-page">

            <Header />

            {/* Hero Section */}
            <section className="pg-hero">
                <div className="pg-hero-content">

                    <span className="pg-small-title">
                        FIND YOUR STAY
                    </span>

                    <h1>Find Your Perfect PG</h1>

                    <p>
                        Explore comfortable and affordable PG accommodations
                        that make you feel at home.
                    </p>

                </div>
            </section>

            {/* Search and Filter */}
            <section className="pg-filter-section">

                <div className="pg-search-box">

                    <input
                        type="text"
                        id="pgSearch"
                        placeholder="Search by PG name, city or area..."
                        onInput={filterPGs}
                    />

                    <button type="button" onClick={filterPGs}>
                        Search
                    </button>

                </div>

                <div className="pg-filters">

                    <select id="pgCity" onChange={filterPGs}>
                        <option value="All">All Cities</option>
                        <option value="Surat">Surat</option>
                        <option value="Ahmedabad">Ahmedabad</option>
                        <option value="Vadodara">Vadodara</option>
                    </select>

                    <select id="pgSharing" onChange={filterPGs}>
                        <option value="All">All Sharing Types</option>
                        <option value="Single Sharing">Single Sharing</option>
                        <option value="Double Sharing">Double Sharing</option>
                        <option value="Triple Sharing">Triple Sharing</option>
                    </select>

                    <select id="pgGender" onChange={filterPGs}>
                        <option value="All">Boys & Girls</option>
                        <option value="Boys">Boys PG</option>
                        <option value="Girls">Girls PG</option>
                        <option value="Both">Boys & Girls PG (Co-ed)</option>
                    </select>

                    <select id="pgRent" onChange={filterPGs}>
                        <option value="All">Any Budget</option>
                        <option value="5000">Below ₹5,000</option>
                        <option value="7000">Below ₹7,000</option>
                        <option value="10000">Below ₹10,000</option>
                    </select>

                </div>

            </section>

            {/* PG Listing */}
            <section className="pg-listing-section">

                <div className="pg-section-heading">

                    <div>
                        <span>OUR PG COLLECTION</span>
                        <h2>Available PG Accommodations</h2>
                    </div>

                    <p id="pgCount">
                        {pgData.length} PGs Found
                    </p>

                </div>

                <div className="pg-card-grid">

                    {pgData.map(function (pg) {

                        return (

                            <div
                                className="pg-card"
                                key={pg.id}
                                data-title={pg.title}
                                data-city={pg.city}
                                data-area={pg.area}
                                data-sharing={pg.sharing}
                                data-gender={pg.gender}
                                data-rent={pg.rent}
                            >

                                <div className="pg-image">

                                    <img
                                        src={pg.image}
                                        alt={pg.title}
                                    />

                                    <span className="pg-type-badge">
                                        {pg.gender === "Both"
                                            ? "Boys & Girls PG"
                                            : pg.gender + " PG"}
                                    </span>

                                </div>

                                <div className="pg-card-content">

                                    <h3>{pg.title}</h3>

                                    <p className="pg-location">
                                        📍 {pg.area}, {pg.city}
                                    </p>

                                    <div className="pg-details">
                                        <span>🛏️ {pg.sharing}</span>
                                        <span>👥 {pg.gender}</span>
                                    </div>

                                    <div className="pg-facilities">

                                        {pg.facilities.map(function (facility, index) {
                                            return (
                                                <span key={index}>
                                                    {facility}
                                                </span>
                                            );
                                        })}

                                    </div>

                                    <div className="pg-card-footer">

                                        <div className="pg-price">
                                            <h3>
                                                ₹{pg.rent.toLocaleString("en-IN")}
                                            </h3>
                                            <span>/ month</span>
                                        </div>

                                        <button
                                            className="pg-view-btn"
                                            onClick={function () {
                                                alert("PG details page will be connected here.");
                                            }}
                                        >
                                            View Details
                                        </button>

                                    </div>

                                </div>

                            </div>

                        );

                    })}

                    <div
                        className="pg-no-results"
                        id="pgNoResults"
                        style={{ display: "none" }}
                    >
                        <h3>No PG Found!</h3>
                        <p>Try changing your search or filter options.</p>
                    </div>

                </div>

            </section>

            {/* Footer */}
            <footer className="pg-footer">

                <div className="pg-footer-content">

                    <div>
                        <h2>RentEase</h2>
                        <p>
                            Find comfortable and affordable accommodation
                            with RentEase.
                        </p>
                    </div>

                    <div>
                        <h3>Quick Links</h3>
                        <Link to="/">Home</Link>
                        <Link to="/room-page">Rooms</Link>
                        <Link to="/pg-page">PG</Link>
                        <Link to="/hostel-page">Hostels</Link>
                    </div>

                    <div>
                        <h3>Contact Us</h3>
                        <p>Email: support@rentease.com</p>
                        <p>Phone: +91 98765 43210</p>
                    </div>

                </div>

                <div className="pg-copyright">
                    <p>© 2026 RentEase. All Rights Reserved.</p>
                </div>

            </footer>

        </div>
    );
}

export default PGPage;
