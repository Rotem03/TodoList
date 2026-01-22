function TaskStatsCard({ totalTasks, completedTasks }) {
  const activeCount = totalTasks - completedTasks
  const completedPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100)
  const activePercentage = totalTasks === 0 ? 0 : Math.round((activeCount / totalTasks) * 100)

  return (
    <div className="app-container stats-card">
      <div className="app-main stats-card-content">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-label">Active</div>
            <div className="stat-percentage">{activePercentage}%</div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Completed</div>
            <div className="stat-percentage">{completedPercentage}%</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TaskStatsCard
