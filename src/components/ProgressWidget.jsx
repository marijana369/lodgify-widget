import GroupAccordion from './GroupAccordion.jsx'

function calculateProgress(groups) {
  if (!Array.isArray(groups) || groups.length === 0) {
    return 0
  }

  const allTasks = groups.flatMap((group) =>
    Array.isArray(group.tasks) ? group.tasks : [],
  )

  const totals = allTasks.reduce(
    (acc, task) => {
      const value = typeof task.value === 'number' ? task.value : 0
      acc.totalValue += value
      if (task.checked) {
        acc.checkedValue += value
      }
      return acc
    },
    { totalValue: 0, checkedValue: 0 },
  )

  if (totals.totalValue === 0) {
    return 0
  }

  return (totals.checkedValue * 100) / totals.totalValue
}

function ProgressWidget({ groups, onToggleTask }) {
  if (!groups || groups.length === 0) {
    return <div className="progress-widget">No tasks available</div>
  }

  const progress = calculateProgress(groups)
  const roundedProgress = Math.round(progress)

  return (
    <div className="progress-widget">
      <div className="progress-summary">
        <div className="progress-bar">
          <div
            className="progress-bar-fill"
            style={{ width: `${progress}%` }}
          >
            <span className="progress-bar-label">
              {roundedProgress}%
            </span>
          </div>
        </div>
      </div>
  
      <div className="groups-card">
        {groups.map((group, index) => (
          <GroupAccordion
            key={group.id ?? index}
            group={group}
            groupIndex={index}
            onToggleTask={onToggleTask}
          />
        ))}
      </div>
    </div>
  )
}

export default ProgressWidget


