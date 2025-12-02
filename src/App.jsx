import './App.css'
import { useEffect, useState } from 'react'
import ProgressWidget from './components/ProgressWidget.jsx'

function App() {
  const [groups, setGroups] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(
          'https://gist.githubusercontent.com/huvber/ba0d534f68e34f1be86d7fe7eff92c96/raw/98a91477905ea518222a6d88dd8b475328a632d3/mock-progress',
        )

        if (!response.ok) {
          throw new Error('Failed to fetch groups')
        }

        const data = await response.json()
        setGroups(data)
      } catch (err) {
        setError(err.message || 'Something went wrong')
      } finally {
        setLoading(false)
      }
    }

    fetchGroups()
  }, [])

  const handleToggleTask = (groupIndex, taskIndex) => {
    setGroups((prevGroups) => {
      if (!Array.isArray(prevGroups)) return prevGroups

      const nextGroups = [...prevGroups]
      const group = nextGroups[groupIndex]

      if (!group || !Array.isArray(group.tasks)) {
        return prevGroups
      }

      const tasks = [...group.tasks]
      const task = tasks[taskIndex]

      if (!task) {
        return prevGroups
      }

      const updatedTask = {
        ...task,
        checked: !task.checked,
      }

      tasks[taskIndex] = updatedTask
      nextGroups[groupIndex] = {
        ...group,
        tasks,
      }

      return nextGroups
    })
  }

  return (
    <div className="app">
      <div className="widget-card">
        <h1 className="widget-title">Lodgify Grouped Tasks</h1>
        <div className="tasks-container">
          {loading && <div>Loading groups...</div>}
          {error && <div>Error loading data: {error}</div>}
          {!loading && !error && (
            <ProgressWidget groups={groups} onToggleTask={handleToggleTask} />
          )}
        </div>
      </div>
    </div>
  )
}

export default App
