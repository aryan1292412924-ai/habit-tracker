import HabitList from '../components/HabitList'

function Habits({ habits, onToggle, onDelete, setCurrentPage }) {
    return (
        <div className="habits-page">
            <h1>My Habits</h1>

            <p>Track your daily habits and build a better routine.</p>

            <button onClick={() => setCurrentPage('addHabit')}>
                + Add New Habit
            </button>

            <HabitList
                habits={habits}
                onToggle={onToggle}
                onDelete={onDelete}
            />

            <button onClick={() => setCurrentPage('dashboard')}>
                Back to Dashboard
            </button>
        </div>
    )
}

export default Habits