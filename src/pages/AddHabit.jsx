import HabitForm from '../components/HabitForm'

function AddHabit({ onAddHabit, setCurrentPage }) {
    function handleAddHabit(habitName) {
        onAddHabit(habitName)
        setCurrentPage('habits')
    }

    return (
        <div className="add-habit-page">
            <h1>Add a New Habit</h1>

            <p>Start building a better daily routine!</p>

            <HabitForm onAddHabit={handleAddHabit} />

            <button onClick={() => setCurrentPage('habits')}>
                Cancel
            </button>
        </div>
    )
}

export default AddHabit