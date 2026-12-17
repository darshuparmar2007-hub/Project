
import "./FinderDashboard.css";

function FinderDashboard() {

    // DASHBOARD NAVIGATION
    function goToDashboard() {
        window.location.href = "/finder-dashboard";
    }

    function logout() {
        window.location.href = "/";
    }

    function viewRooms() {
        window.location.href = "/rooms";
    }

    function viewPG() {
        window.location.href = "/pg";
    }

    function viewHostel() {
        window.location.href = "/hostel";
    }

    return (
        <div className="finder-dashboard">

            {/* HEADER */}
            <header className="finder-header">

                <h2>🏠 RentEase</h2>

                <nav>

                    <button onClick={goToDashboard}>
                        Dashboard
                    </button>

                    <button onClick={logout}>
                        Logout
                    </button>

                </nav>

            </header>

            {/* HERO SECTION */}
            <section className="finder-hero">

                <h1>Welcome to RentEase Finder</h1>

                <p>Find Your Perfect Room, PG or Hostel</p>

            </section>

            {/* CATEGORY SECTION */}
            <section className="category-section">

                <h2>Explore Accommodation</h2>

                <p>Select an option to view available properties.</p>

                <div className="category-container">

                    {/* ROOMS */}
                    <div className="category-card">

                        <div className="category-icon">
                            🏠
                        </div>

                        <h3>Rooms</h3>

                        <p>
                            Find single and shared rooms.
                        </p>

                        <button onClick={viewRooms}>
                            View Rooms
                        </button>

                    </div>

                    {/* PG */}
                    <div className="category-card">

                        <div className="category-icon">
                            🏢
                        </div>

                        <h3>PG Accommodation</h3>

                        <p>
                            Find comfortable PG accommodation.
                        </p>

                        <button onClick={viewPG}>
                            View PG Accommodation
                        </button>

                    </div>

                    {/* HOSTEL */}
                    <div className="category-card">

                        <div className="category-icon">
                            🏨
                        </div>

                        <h3>Hostels</h3>

                        <p>
                            Find affordable student hostels.
                        </p>

                        <button onClick={viewHostel}>
                            View Hostels
                        </button>

                    </div>

                </div>

            </section>

            {/* FOOTER */}
            <footer className="finder-footer">

                <h3>RentEase</h3>

                <p>Find Your Perfect Stay.</p>

                <p>© 2026 RentEase. All Rights Reserved.</p>

            </footer>

        </div>
    );
}

export default FinderDashboard;
