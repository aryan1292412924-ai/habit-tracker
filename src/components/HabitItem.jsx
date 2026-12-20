
function HabitItem({ habit, onToggle, onDelete }) {
    return (
        <div className="habit-item">
            <div className="habit-info">
                <h3>{habit.name}</h3>

                <p>
                    {habit.completed
                        ? 'Completed for today!'
                        : 'Not completed yet'}
                </p>
            </div>

            <div className="habit-actions">
                <button onClick={() => onToggle(habit.id)}>
                    {habit.completed ? 'Undo' : 'Complete'}
                </button>

                <button onClick={() => onDelete(habit.id)}>
                    Delete
                </button>
            </div>
        </div>
    )
}

export default HabitItem
