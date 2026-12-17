
import { Link } from "react-router-dom";
import "./RoomsPage.css";
import Header from "./Header";

// Room Data
const rooms = [
    {
        id: 1,
        title: "Beautiful Single Room",
        city: "Surat",
        area: "Adajan",
        rent: 5000,
        type: "Room",
        sharing: "Single",
        address: "Near LP Savani Road, Adajan, Surat",
        facilities: ["Wi-Fi", "Fan", "Bed", "Bathroom"],
        owner: "Rahul Patel",
        phone: "9876543210",
        available: true,
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=700"
    },
    {
        id: 2,
        title: "Furnished Single Room",
        city: "Surat",
        area: "Vesu",
        rent: 6000,
        type: "Room",
        sharing: "Single",
        address: "Near VIP Road, Vesu, Surat",
        facilities: ["Wi-Fi", "AC", "Bed", "Attached Bathroom"],
        owner: "Karan Shah",
        phone: "9876543213",
        available: true,
        image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=700"
    },
    {
        id: 3,
        title: "Affordable Student Room",
        city: "Ahmedabad",
        area: "Navrangpura",
        rent: 4000,
        type: "Room",
        sharing: "Double",
        address: "Near Commerce College, Ahmedabad",
        facilities: ["Wi-Fi", "Fan", "Study Table", "Bed"],
        owner: "Amit Desai",
        phone: "9876543212",
        available: true,
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=700"
    },
    {
        id: 4,
        title: "Modern Fully Furnished Room",
        city: "Surat",
        area: "Pal",
        rent: 6500,
        type: "Room",
        sharing: "Single",
        address: "Near Pal Lake, Pal, Surat",
        facilities: ["Wi-Fi", "AC", "Bed", "Wardrobe"],
        owner: "Meet Patel",
        phone: "9876543214",
        available: true,
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700"
    },
    {
        id: 5,
        title: "Comfortable Double Sharing Room",
        city: "Surat",
        area: "Varachha",
        rent: 4500,
        type: "Room",
        sharing: "Double",
        address: "Near Sarthana Jakatnaka, Varachha, Surat",
        facilities: ["Fan", "Bed", "Wi-Fi", "Bathroom"],
        owner: "Nirav Patel",
        phone: "9876543215",
        available: true,
        image: "https://images.unsplash.com/photo-1615874694520-474822394e73?w=700"
    },
    {
        id: 6,
        title: "Premium AC Room",
        city: "Ahmedabad",
        area: "Satellite",
        rent: 7500,
        type: "Room",
        sharing: "Single",
        address: "Near Iscon Cross Road, Satellite, Ahmedabad",
        facilities: ["AC", "Wi-Fi", "TV", "Attached Bathroom"],
        owner: "Rohan Mehta",
        phone: "9876543216",
        available: true,
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=700"
    },
    {
        id: 7,
        title: "Budget Friendly Student Room",
        city: "Ahmedabad",
        area: "Vastrapur",
        rent: 3500,
        type: "Room",
        sharing: "Double",
        address: "Near Ahmedabad University, Vastrapur",
        facilities: ["Fan", "Bed", "Study Table", "Wi-Fi"],
        owner: "Jay Shah",
        phone: "9876543217",
        available: true,
        image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=700"
    },
    {
        id: 8,
        title: "Spacious Private Room",
        city: "Surat",
        area: "Piplod",
        rent: 8000,
        type: "Room",
        sharing: "Single",
        address: "Near Lake View Garden, Piplod, Surat",
        facilities: ["AC", "Wi-Fi", "Bed", "Balcony"],
        owner: "Dhruv Desai",
        phone: "9876543218",
        available: true,
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700"
    },
    {
        id: 9,
        title: "Simple Furnished Room",
        city: "Vadodara",
        area: "Alkapuri",
        rent: 5500,
        type: "Room",
        sharing: "Double",
        address: "Near Railway Station, Alkapuri, Vadodara",
        facilities: ["Fan", "Bed", "Wardrobe", "Bathroom"],
        owner: "Kunal Joshi",
        phone: "9876543219",
        available: true,
        image: "https://images.unsplash.com/photo-1617104678098-de229db51175?w=700"
    }
];

// Normal JavaScript Filter Function
function filterRooms() {

    var search = document.getElementById("roomSearch").value.toLowerCase();
    var maxRent = document.getElementById("maxRent").value;

    var cards = document.querySelectorAll(".room-card");
    var count = 0;

    cards.forEach(function(card) {

        var title = card.getAttribute("data-title").toLowerCase();
        var city = card.getAttribute("data-city").toLowerCase();
        var area = card.getAttribute("data-area").toLowerCase();
        var rent = Number(card.getAttribute("data-rent"));

        var searchMatch =
            title.includes(search) ||
            city.includes(search) ||
            area.includes(search);

        var rentMatch =
            maxRent === "" || rent <= Number(maxRent);

        if (searchMatch && rentMatch) {
            card.style.display = "block";
            count++;
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("roomCount").innerText =
        count + " Rooms Found";

    document.getElementById("noRoom").style.display =
        count === 0 ? "block" : "none";
}

function RoomPage() {

    return (
        <div className="room-page">

            <Header />

            {/* Hero Section */}
            <section className="room-hero">

                <h1>Find Your Perfect Room</h1>

                <p>
                    Explore comfortable and affordable rooms
                    according to your needs.
                </p>

            </section>

            {/* Search Section */}
            <section className="room-search">

                <input
                    type="text"
                    id="roomSearch"
                    placeholder="Search by room name, city or area..."
                    onInput={filterRooms}
                />

                <select id="maxRent" onChange={filterRooms}>

                    <option value="">All Budgets</option>
                    <option value="4000">Up to ₹4,000</option>
                    <option value="5000">Up to ₹5,000</option>
                    <option value="6000">Up to ₹6,000</option>
                    <option value="7000">Up to ₹7,000</option>
                    <option value="8000">Up to ₹8,000</option>

                </select>

            </section>

            {/* Room Listing */}
            <section className="room-list-section">

                <div className="room-heading">

                    <div>
                        <h2>Available Rooms</h2>
                        <p>Find a room that suits your lifestyle.</p>
                    </div>

                    <span id="roomCount">
                        {rooms.length} Rooms Found
                    </span>

                </div>

                <div className="room-grid">

                    {rooms.map(function(room) {

                        return (

                            <div
                                className="room-card"
                                key={room.id}
                                data-title={room.title}
                                data-city={room.city}
                                data-area={room.area}
                                data-rent={room.rent}
                            >

                                <img
                                    src={room.image}
                                    alt={room.title}
                                />

                                <div className="room-card-content">

                                    <h3>{room.title}</h3>

                                    <p className="room-location">
                                        📍 {room.area}, {room.city}
                                    </p>

                                    <h2 className="room-rent">
                                        ₹{room.rent}
                                        <small> / month</small>
                                    </h2>

                                    <div className="room-details">
                                        <span>{room.type}</span>
                                        <span>{room.sharing} Sharing</span>
                                    </div>

                                    <p className="room-address">
                                        {room.address}
                                    </p>

                                    <h4>Facilities</h4>

                                    <div className="room-facilities">

                                        {room.facilities.map(function(facility, index) {

                                            return (
                                                <span key={index}>
                                                    {facility}
                                                </span>
                                            );

                                        })}

                                    </div>

                                    <div className="room-owner">

                                        <p>
                                            <b>Owner:</b> {room.owner}
                                        </p>

                                        <p>
                                            <b>Contact:</b> {room.phone}
                                        </p>

                                    </div>

                                    <div className="room-status">
                                        {room.available
                                            ? "Available"
                                            : "Not Available"}
                                    </div>

                                    <a
                                        href={"tel:" + room.phone}
                                        className="room-contact-btn"
                                    >
                                        Contact Owner
                                    </a>

                                </div>

                            </div>

                        );

                    })}

                    {/* No Rooms Found */}
                    <div
                        className="no-room"
                        id="noRoom"
                        style={{ display: "none" }}
                    >
                        <h3>No Rooms Found!</h3>
                        <p>Try another city, area or budget.</p>
                    </div>

                </div>

            </section>

            {/* Footer */}
            <footer className="room-footer">
                <p>© 2026 RentEase. All Rights Reserved.</p>
            </footer>

        </div>
    );

}

export default RoomPage;
