
function Navbar({ setCurrentPage, onLogout }) {
    return (
        <nav className="navbar">
            <h2>Habit Tracker</h2>

            <div className="nav-links">
                <button onClick={() => setCurrentPage('dashboard')}>
                    Dashboard
                </button>

                <button onClick={() => setCurrentPage('habits')}>
                    Habits
                </button>

                <button onClick={onLogout}>
                    Logout
                </button>
            </div>
        </nav>
    )
}

export default Navbar
