function TaskRow({ task, groupIndex, taskIndex, onToggleTask }) {
  if (!task) {
    return null
  }

  return (
    <div className="task-row">
      <input
        type="checkbox"
        checked={Boolean(task.checked)}
        onChange={() => onToggleTask(groupIndex, taskIndex)}
      />
      <label>{task.description}</label>
    </div>
  )
}

export default TaskRow


