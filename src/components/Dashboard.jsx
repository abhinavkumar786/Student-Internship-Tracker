function Dashboard({ internships, setCurrentView, setActiveFilter }) {
  const counts = {
    total: internships.length,
    wishlist: internships.filter((i) => i.status === 'wishlist').length,
    applied: internships.filter((i) => i.status === 'applied').length,
    interview: internships.filter((i) => i.status === 'interview').length,
    offered: internships.filter((i) => i.status === 'offered').length,
    rejected: internships.filter((i) => i.status === 'rejected').length,
  }

  const handleStatClick = (filter) => {
    setActiveFilter(filter === 'total' ? 'all' : filter)
    setCurrentView('list')
  }

  const recentActivity = [...internships]
    .sort((a, b) => {
      const dateA = a.appliedDate ? new Date(a.appliedDate) : new Date(0)
      const dateB = b.appliedDate ? new Date(b.appliedDate) : new Date(0)
      return dateB - dateA
    })
    .slice(0, 5)

  const upcomingDeadlines = [...internships]
    .filter((i) => i.deadline && i.status !== 'rejected')
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0, 5)

  const getDaysUntil = (dateStr) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const target = new Date(dateStr)
    const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24))
    return diff
  }

  const getDeadlineClass = (days) => {
    if (days < 0) return 'urgent'
    if (days <= 7) return 'urgent'
    if (days <= 14) return 'soon'
    return 'safe'
  }

  const formatDeadline = (days) => {
    if (days < 0) return `${Math.abs(days)}d overdue`
    if (days === 0) return 'Today!'
    if (days === 1) return 'Tomorrow'
    return `${days} days`
  }

  const successRate =
    counts.total > 0
      ? Math.round(
          ((counts.offered) / (counts.offered + counts.rejected || 1)) * 100
        )
      : 0

  return (
    <div className="dashboard">
      <div className="dashboard-greeting">
        <h1>📊 Your Internship Dashboard</h1>
        <p>
          Tracking {counts.total} internship{counts.total !== 1 ? 's' : ''} •{' '}
          {counts.offered} offer{counts.offered !== 1 ? 's' : ''} •{' '}
          {successRate}% success rate
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card" onClick={() => handleStatClick('total')}>
          <div className="stat-icon total">📁</div>
          <div className="stat-number total-num">{counts.total}</div>
          <div className="stat-label">Total</div>
        </div>
        <div className="stat-card" onClick={() => handleStatClick('wishlist')}>
          <div className="stat-icon wishlist">⭐</div>
          <div className="stat-number wishlist-num">{counts.wishlist}</div>
          <div className="stat-label">Wishlist</div>
        </div>
        <div className="stat-card" onClick={() => handleStatClick('applied')}>
          <div className="stat-icon applied">📤</div>
          <div className="stat-number applied-num">{counts.applied}</div>
          <div className="stat-label">Applied</div>
        </div>
        <div className="stat-card" onClick={() => handleStatClick('interview')}>
          <div className="stat-icon interview">💬</div>
          <div className="stat-number interview-num">{counts.interview}</div>
          <div className="stat-label">Interview</div>
        </div>
        <div className="stat-card" onClick={() => handleStatClick('offered')}>
          <div className="stat-icon offered">🎉</div>
          <div className="stat-number offered-num">{counts.offered}</div>
          <div className="stat-label">Offered</div>
        </div>
        <div className="stat-card" onClick={() => handleStatClick('rejected')}>
          <div className="stat-icon rejected">❌</div>
          <div className="stat-number rejected-num">{counts.rejected}</div>
          <div className="stat-label">Rejected</div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="dash-section">
          <h3 className="dash-section-title">🕐 Recent Activity</h3>
          {recentActivity.length === 0 ? (
            <div className="empty-section">No applications yet</div>
          ) : (
            recentActivity.map((item) => (
              <div key={item.id} className="timeline-item">
                <div className={`timeline-dot ${item.status}`}></div>
                <div className="timeline-content">
                  <h4>{item.role}</h4>
                  <p>
                    {item.company} •{' '}
                    {item.appliedDate
                      ? new Date(item.appliedDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })
                      : 'Not applied yet'}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="dash-section">
          <h3 className="dash-section-title">⏰ Upcoming Deadlines</h3>
          {upcomingDeadlines.length === 0 ? (
            <div className="empty-section">No upcoming deadlines</div>
          ) : (
            upcomingDeadlines.map((item) => {
              const days = getDaysUntil(item.deadline)
              return (
                <div key={item.id} className="deadline-item">
                  <div className="deadline-info">
                    <h4>{item.company}</h4>
                    <p>{item.role}</p>
                  </div>
                  <span className={`deadline-badge ${getDeadlineClass(days)}`}>
                    {formatDeadline(days)}
                  </span>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
