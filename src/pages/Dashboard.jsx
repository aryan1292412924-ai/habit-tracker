function Dashboard({ user, habits, setCurrentPage }) {
    const completedHabits = habits.filter(
        (habit) => habit.completed
    ).length

    const totalHabits = habits.length

    const progress = totalHabits === 0
        ? 0
        : Math.round((completedHabits / totalHabits) * 100)

    return (
        <div className="dashboard">
            <h1>Welcome, {user.name}!</h1>

            <p>Here's your daily habit progress.</p>

            <div className="dashboard-stats">
                <div className="stat-card">
                    <h2>{totalHabits}</h2>
                    <p>Total Habits</p>
                </div>

                <div className="stat-card">
                    <h2>{completedHabits}</h2>
                    <p>Completed Today</p>
                </div>

                <div className="stat-card">
                    <h2>{progress}%</h2>
                    <p>Daily Progress</p>
                </div>
            </div>

            <button onClick={() => setCurrentPage('habits')}>
                View My Habits
            </button>
        </div>
    )
}

export default Dashboard