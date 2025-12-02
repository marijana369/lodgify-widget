import { useState } from 'react'
import TaskRow from './TaskRow.jsx'

function GroupAccordion({ group, groupIndex, onToggleTask }) {
  if (!group) {
    return null
  }

  const [isOpen, setIsOpen] = useState(false)

  const isComplete =
    Array.isArray(group.tasks) && group.tasks.length > 0
      ? group.tasks.every((task) => task.checked)
      : false

  const handleToggleOpen = () => {
    setIsOpen((prev) => !prev)
  }

  return (
    <div className={`group-accordion${isComplete ? ' complete' : ''}`}>
      <button
        type="button"
        className="group-header"
        onClick={handleToggleOpen}
      >
        <h2>
          {group.name}
          {isComplete && (
            <span className="group-complete-indicator" aria-label="Complete">
              ●
            </span>
          )}
        </h2>
        <span className="group-toggle-label">
          {isOpen ? 'Hide' : 'Show'}
        </span>
      </button>
      {isOpen && (
        <div className="group-tasks">
          {Array.isArray(group.tasks) &&
            group.tasks.map((task, taskIndex) => (
              <TaskRow
                key={task.id ?? taskIndex}
                task={task}
                groupIndex={groupIndex}
                taskIndex={taskIndex}
                onToggleTask={onToggleTask}
              />
            ))}
        </div>
      )}
    </div>
  )
}

export default GroupAccordion


