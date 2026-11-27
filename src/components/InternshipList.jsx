function InternshipList({
  internships,
  activeFilter,
  setActiveFilter,
  searchQuery,
  setSearchQuery,
  onEdit,
  onDelete,
  onUpdateStatus,
}) {
  const statusOptions = [
    { value: 'all', label: 'All' },
    { value: 'wishlist', label: '⭐ Wishlist' },
    { value: 'applied', label: '📤 Applied' },
    { value: 'interview', label: '💬 Interview' },
    { value: 'offered', label: '🎉 Offered' },
    { value: 'rejected', label: '❌ Rejected' },
  ]

  const getAvatarColor = (name) => {
    const colors = [
      '#6366f1', '#a855f7', '#ec4899', '#ef4444',
      '#f59e0b', '#10b981', '#3b82f6', '#06b6d4',
    ]
    let hash = 0
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash)
    }
    return colors[Math.abs(hash) % colors.length]
  }

  const confirmDelete = (id, company) => {
    if (window.confirm(`Delete "${company}" internship? This cannot be undone.`)) {
      onDelete(id)
    }
  }

  return (
    <div className="internship-list">
      <div className="list-toolbar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by company, role, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-tabs">
          {statusOptions.map((opt) => (
            <button
              key={opt.value}
              className={`filter-tab ${activeFilter === opt.value ? 'active' : ''}`}
              onClick={() => setActiveFilter(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {internships.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No internships found</h3>
          <p>
            {searchQuery
              ? 'Try adjusting your search or filters.'
              : 'Click "Add Internship" to start tracking your applications!'}
          </p>
        </div>
      ) : (
        <div className="internships-grid">
          {internships.map((intern) => (
            <div key={intern.id} className="internship-card">
              <div className="card-main">
                <div className="card-header">
                  <div
                    className="company-avatar"
                    style={{
                      background: `${getAvatarColor(intern.company)}20`,
                      color: getAvatarColor(intern.company),
                    }}
                  >
                    {intern.company.charAt(0).toUpperCase()}
                  </div>
                  <div className="card-title-block">
                    <h3>{intern.role}</h3>
                    <div className="company-name">{intern.company}</div>
                  </div>
                </div>

                <div className="card-meta">
                  {intern.location && <span>📍 {intern.location}</span>}
                  {intern.stipend && <span>💰 {intern.stipend}</span>}
                  {intern.duration && <span>⏱️ {intern.duration}</span>}
                  {intern.appliedDate && (
                    <span>
                      📅{' '}
                      {new Date(intern.appliedDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  )}
                </div>

                {intern.notes && (
                  <div className="card-notes">{intern.notes}</div>
                )}
              </div>

              <div className="card-actions">
                <select
                  className={`status-select ${intern.status}`}
                  value={intern.status}
                  onChange={(e) => onUpdateStatus(intern.id, e.target.value)}
                >
                  <option value="wishlist">⭐ Wishlist</option>
                  <option value="applied">📤 Applied</option>
                  <option value="interview">💬 Interview</option>
                  <option value="offered">🎉 Offered</option>
                  <option value="rejected">❌ Rejected</option>
                </select>

                <div className="card-btn-group">
                  {intern.link && (
                    <a
                      href={intern.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-btn"
                      title="Open Link"
                    >
                      🔗
                    </a>
                  )}
                  <button
                    className="icon-btn"
                    onClick={() => onEdit(intern)}
                    title="Edit"
                  >
                    ✏️
                  </button>
                  <button
                    className="icon-btn delete"
                    onClick={() => confirmDelete(intern.id, intern.company)}
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default InternshipList
