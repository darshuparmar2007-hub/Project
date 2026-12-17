
import "./HostelPage.css";
import Header from "./Header";

// Hostel Data
const hostels = [
    {
        id: 1,
        title: "Comfortable Boys Hostel",
        city: "Surat",
        area: "Adajan",
        rent: 4500,
        sharing: "Double",
        gender: "Boys",
        address: "Near LP Savani Road, Adajan, Surat",
        facilities: ["Wi-Fi", "Food", "Laundry", "Security"],
        owner: "Rahul Patel",
        phone: "9876543210",
        available: true,
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=700"
    },
    {
        id: 2,
        title: "Premium Girls Hostel",
        city: "Surat",
        area: "Vesu",
        rent: 6500,
        sharing: "Single",
        gender: "Girls",
        address: "Near VIP Road, Vesu, Surat",
        facilities: ["Wi-Fi", "Food", "AC", "CCTV"],
        owner: "Priya Shah",
        phone: "9876543211",
        available: true,
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=700"
    },
    {
        id: 3,
        title: "Affordable Student Hostel",
        city: "Ahmedabad",
        area: "Navrangpura",
        rent: 4000,
        sharing: "Triple",
        gender: "Boys",
        address: "Near Commerce College, Navrangpura",
        facilities: ["Wi-Fi", "Food", "Study Room", "Security"],
        owner: "Amit Desai",
        phone: "9876543212",
        available: true,
        image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=700"
    },
    {
        id: 4,
        title: "Modern Girls Hostel",
        city: "Ahmedabad",
        area: "Vastrapur",
        rent: 7000,
        sharing: "Double",
        gender: "Girls",
        address: "Near Ahmedabad University, Vastrapur",
        facilities: ["Wi-Fi", "Food", "Laundry", "CCTV"],
        owner: "Neha Mehta",
        phone: "9876543213",
        available: true,
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700"
    },
    {
        id: 5,
        title: "Budget Friendly Boys Hostel",
        city: "Surat",
        area: "Varachha",
        rent: 3500,
        sharing: "Triple",
        gender: "Boys",
        address: "Near Sarthana Jakatnaka, Varachha",
        facilities: ["Wi-Fi", "Food", "Fan", "Parking"],
        owner: "Meet Patel",
        phone: "9876543214",
        available: true,
        image: "https://images.unsplash.com/photo-1615874694520-474822394e73?w=700"
    },
    {
        id: 6,
        title: "Luxury Girls Hostel",
        city: "Vadodara",
        area: "Alkapuri",
        rent: 8000,
        sharing: "Single",
        gender: "Girls",
        address: "Near Railway Station, Alkapuri",
        facilities: ["AC", "Wi-Fi", "Food", "Security"],
        owner: "Kavita Joshi",
        phone: "9876543215",
        available: true,
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700"
    },
    {
        id: 7,
        title: "Student Boys Hostel",
        city: "Ahmedabad",
        area: "Satellite",
        rent: 5000,
        sharing: "Double",
        gender: "Boys",
        address: "Near Iscon Cross Road, Satellite",
        facilities: ["Wi-Fi", "Food", "Study Room", "Laundry"],
        owner: "Jay Shah",
        phone: "9876543216",
        available: true,
        image: "https://images.unsplash.com/photo-1617104678098-de229db51175?w=700"
    },
    {
        id: 8,
        title: "Affordable Girls Hostel",
        city: "Surat",
        area: "Piplod",
        rent: 5500,
        sharing: "Double",
        gender: "Girls",
        address: "Near Lake View Garden, Piplod",
        facilities: ["Wi-Fi", "Food", "CCTV", "Laundry"],
        owner: "Riya Desai",
        phone: "9876543217",
        available: true,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=700"
    },
    {
        id: 9,
        title: "Comfortable Student Hostel",
        city: "Vadodara",
        area: "Fatehgunj",
        rent: 4500,
        sharing: "Triple",
        gender: "Boys",
        address: "Near MS University, Fatehgunj",
        facilities: ["Wi-Fi", "Food", "Fan", "Security"],
        owner: "Kunal Joshi",
        phone: "9876543218",
        available: true,
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=700"
    }
];

function HostelPage() {

    // SEARCH AND FILTER FUNCTION
    function filterHostels() {

        const search = document.getElementById("hostelSearch").value.toLowerCase();
        const city = document.getElementById("hostelCity").value;
        const gender = document.getElementById("hostelGender").value;
        const sharing = document.getElementById("hostelSharing").value;
        const maxRent = document.getElementById("hostelRent").value;

        const filteredHostels = hostels.filter(function (hostel) {

            const searchMatch =
                hostel.title.toLowerCase().includes(search) ||
                hostel.city.toLowerCase().includes(search) ||
                hostel.area.toLowerCase().includes(search);

            const rentMatch =
                maxRent === "" || hostel.rent <= Number(maxRent);

            const cityMatch =
                city === "" || hostel.city === city;

            const genderMatch =
                gender === "" || hostel.gender === gender;

            const sharingMatch =
                sharing === "" || hostel.sharing === sharing;

            return searchMatch && rentMatch && cityMatch && genderMatch && sharingMatch;
        });

        displayHostels(filteredHostels);
    }

    // DISPLAY HOSTEL CARDS
    function displayHostels(hostelList) {

        const hostelGrid = document.getElementById("hostelGrid");
        const hostelCount = document.getElementById("hostelCount");

        hostelGrid.innerHTML = "";

        hostelCount.innerText = hostelList.length + " Hostels Found";

        if (hostelList.length === 0) {

            hostelGrid.innerHTML = `
                <div class="hostel-no-results">
                    <h3>No Hostels Found!</h3>
                    <p>
                        Try another city, area, sharing type
                        or budget.
                    </p>
                </div>
            `;

            return;
        }

        hostelList.forEach(function (hostel) {

            const facilitiesHTML = hostel.facilities.map(function (facility) {
                return `<span>${facility}</span>`;
            }).join("");

            const hostelCard = document.createElement("div");

            hostelCard.className = "hostel-card";

            hostelCard.innerHTML = `
                <div class="hostel-image">

                    <img src="${hostel.image}" alt="${hostel.title}">

                    <span class="hostel-badge">
                        ${hostel.gender}
                    </span>

                </div>

                <div class="hostel-card-content">

                    <h3>${hostel.title}</h3>

                    <p class="hostel-location">
                        📍 ${hostel.area}, ${hostel.city}
                    </p>

                    <h2 class="hostel-rent">
                        ₹${hostel.rent.toLocaleString("en-IN")}
                        <small> / month</small>
                    </h2>

                    <div class="hostel-details">

                        <span>
                            🛏️ ${hostel.sharing} Sharing
                        </span>

                        <span>
                            👥 ${hostel.gender}
                        </span>

                    </div>

                    <p class="hostel-address">
                        ${hostel.address}
                    </p>

                    <h4>Facilities</h4>

                    <div class="hostel-facilities">
                        ${facilitiesHTML}
                    </div>

                    <div class="hostel-owner">

                        <p>
                            <b>Owner:</b> ${hostel.owner}
                        </p>

                        <p>
                            <b>Contact:</b> ${hostel.phone}
                        </p>

                    </div>

                    <div class="hostel-status">
                        ${hostel.available ? "Available" : "Not Available"}
                    </div>

                    <a
                        href="tel:${hostel.phone}"
                        class="hostel-contact-btn"
                    >
                        Contact Owner
                    </a>

                </div>
            `;

            hostelGrid.appendChild(hostelCard);

        });
    }

    // SEARCH BUTTON
    function handleSearch() {
        filterHostels();
    }

    return (
        <div className="hostel-page">

            {/* HEADER */}
            <Header />

            {/* HERO SECTION */}
            <section className="hostel-hero">

                <div className="hostel-hero-content">

                    <span>FIND YOUR COMFORTABLE STAY</span>

                    <h1>Find Your Perfect Hostel</h1>

                    <p>
                        Explore safe, comfortable and affordable hostels
                        for students and working professionals.
                    </p>

                </div>

            </section>

            {/* SEARCH AND FILTER SECTION */}
            <section className="hostel-search-section">

                <div className="hostel-search-box">

                    <input
                        type="text"
                        id="hostelSearch"
                        placeholder="Search by hostel name, city or area..."
                        onInput={filterHostels}
                    />

                    <button type="button" onClick={handleSearch}>
                        Search
                    </button>

                </div>

                <div className="hostel-filters">

                    <select id="hostelCity" onChange={filterHostels}>
                        <option value="">All Cities</option>
                        <option value="Surat">Surat</option>
                        <option value="Ahmedabad">Ahmedabad</option>
                        <option value="Vadodara">Vadodara</option>
                    </select>

                    <select id="hostelGender" onChange={filterHostels}>
                        <option value="">Boys & Girls</option>
                        <option value="Boys">Boys Hostel</option>
                        <option value="Girls">Girls Hostel</option>
                    </select>

                    <select id="hostelSharing" onChange={filterHostels}>
                        <option value="">All Sharing Types</option>
                        <option value="Single">Single Sharing</option>
                        <option value="Double">Double Sharing</option>
                        <option value="Triple">Triple Sharing</option>
                    </select>

                    <select id="hostelRent" onChange={filterHostels}>
                        <option value="">All Budgets</option>
                        <option value="4000">Up to ₹4,000</option>
                        <option value="5000">Up to ₹5,000</option>
                        <option value="6000">Up to ₹6,000</option>
                        <option value="7000">Up to ₹7,000</option>
                        <option value="8000">Up to ₹8,000</option>
                    </select>

                </div>

            </section>

            {/* HOSTEL LISTING SECTION */}
            <section className="hostel-list-section">

                <div className="hostel-heading">

                    <div>
                        <span>EXPLORE HOSTELS</span>

                        <h2>Available Hostels</h2>

                        <p>
                            Choose a comfortable place for your stay.
                        </p>
                    </div>

                    <strong id="hostelCount">
                        {hostels.length} Hostels Found
                    </strong>

                </div>

                <div className="hostel-grid" id="hostelGrid">

                    {/* HOSTEL CARDS WILL DISPLAY HERE */}

                </div>

            </section>

            {/* FOOTER */}
            <footer className="hostel-footer">

                <p>© 2026 RentEase. All Rights Reserved.</p>

            </footer>

            {/* DISPLAY INITIAL HOSTELS */}
            <script>
            </script>

        </div>
    );
}

export default HostelPage;
