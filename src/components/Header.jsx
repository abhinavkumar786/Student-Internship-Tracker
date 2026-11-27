import { useState } from 'react'

function Header({ currentView, setCurrentView, user, onLogout, onAddNew }) {
  const [showUserMenu, setShowUserMenu] = useState(false)

  const getInitials = (name) => {
    if (!name) return '?'
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <header className="header">
      <div className="header-top-bar">
        <span>🏫 ABESEC Ghaziabad</span>
        <span>Student Internship Tracker — Full Stack Development Project</span>
      </div>
      <div className="header-inner">
        <div className="header-brand">
          <div className="header-logo">🎯</div>
          <h1 className="header-title">
            Intern<span>Track</span>
          </h1>
          <span className="header-college-badge">ABESEC</span>
        </div>

        <nav className="header-nav">
          <button
            className={`nav-btn ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentView('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={`nav-btn ${currentView === 'list' ? 'active' : ''}`}
            onClick={() => setCurrentView('list')}
          >
            📋 Applications
          </button>
        </nav>

        <div className="header-actions">
          <button className="btn-add" onClick={onAddNew}>
            <span>＋</span> Add Internship
          </button>

          <div className="user-menu-wrapper">
            <button
              className="user-avatar-btn"
              onClick={() => setShowUserMenu(!showUserMenu)}
              title={user?.fullName || user?.email}
            >
              {getInitials(user?.fullName)}
            </button>
            {showUserMenu && (
              <>
                <div className="user-menu-backdrop" onClick={() => setShowUserMenu(false)}></div>
                <div className="user-menu">
                  <div className="user-menu-info">
                    <div className="user-menu-avatar">
                      {getInitials(user?.fullName)}
                    </div>
                    <div>
                      <div className="user-menu-name">{user?.fullName}</div>
                      <div className="user-menu-email">{user?.email}</div>
                      {user?.role && (
                        <span className={`user-menu-role ${user.role}`}>{user.role}</span>
                      )}
                    </div>
                  </div>
                  <div className="user-menu-divider"></div>
                  <button className="user-menu-item logout" onClick={onLogout}>
                    🚪 Sign Out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
