export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <span>{task.text}</span>

      <div className="buttons">
        <button onClick={() => onToggle(task.id)}>
          {task.completed ? "↩️" : "✅"}
        </button>
        <button onClick={() => onDelete(task.id)}>🗑️</button>
      </div>
    </div>
  );
}
