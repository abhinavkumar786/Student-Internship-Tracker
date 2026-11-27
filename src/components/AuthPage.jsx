import { useState } from 'react'

function AuthPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true)
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    university: '',
  })
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!form.email.trim() || !form.password.trim()) {
      setError('Please fill in all required fields.')
      return
    }

    if (!isLogin) {
      // Sign Up
      if (!form.fullName.trim()) {
        setError('Please enter your full name.')
        return
      }
      if (form.password.length < 6) {
        setError('Password must be at least 6 characters.')
        return
      }
      if (form.password !== form.confirmPassword) {
        setError('Passwords do not match.')
        return
      }

      // Check if user already exists
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      if (users.find((u) => u.email === form.email)) {
        setError('An account with this email already exists.')
        return
      }

      // Save new user
      const newUser = {
        id: Date.now().toString(),
        fullName: form.fullName,
        email: form.email,
        password: form.password,
        university: form.university,
        createdAt: new Date().toISOString(),
      }
      users.push(newUser)
      localStorage.setItem('users', JSON.stringify(users))

      // Auto login
      const { password, ...safeUser } = newUser
      onLogin(safeUser)
    } else {
      // Login
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const user = users.find(
        (u) => u.email === form.email && u.password === form.password
      )
      if (!user) {
        setError('Invalid email or password.')
        return
      }
      const { password, ...safeUser } = user
      onLogin(safeUser)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-bg-shapes">
        <div className="auth-shape auth-shape-1"></div>
        <div className="auth-shape auth-shape-2"></div>
        <div className="auth-shape auth-shape-3"></div>
      </div>

      <div className="auth-container">
        <div className="auth-left">
          <div className="auth-brand">
            <div className="auth-logo">🎯</div>
            <h1>
              Intern<span>Track</span>
            </h1>
          </div>
          <h2 className="auth-tagline">
            Track your internship journey,
            <br />
            <span>from application to offer.</span>
          </h2>
          <div className="auth-features">
            <div className="auth-feature">
              <span className="auth-feature-icon">📊</span>
              <div>
                <h4>Smart Dashboard</h4>
                <p>Visual overview of all your applications</p>
              </div>
            </div>
            <div className="auth-feature">
              <span className="auth-feature-icon">🔔</span>
              <div>
                <h4>Deadline Alerts</h4>
                <p>Never miss an application deadline</p>
              </div>
            </div>
            <div className="auth-feature">
              <span className="auth-feature-icon">📈</span>
              <div>
                <h4>Progress Tracking</h4>
                <p>Monitor your success rate over time</p>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-card">
            <div className="auth-card-header">
              <h2>{isLogin ? 'Welcome back!' : 'Create an account'}</h2>
              <p>
                {isLogin
                  ? 'Sign in to continue tracking your internships'
                  : 'Start tracking your internship applications today'}
              </p>
            </div>

            {error && (
              <div className="auth-error">
                <span>⚠️</span> {error}
              </div>
            )}

            <form className="auth-form" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="auth-field">
                  <label>Full Name</label>
                  <div className="auth-input-wrapper">
                    <span className="auth-input-icon">👤</span>
                    <input
                      type="text"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="John Doe"
                    />
                  </div>
                </div>
              )}

              <div className="auth-field">
                <label>Email Address</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon">✉️</span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@university.edu"
                    required
                  />
                </div>
              </div>

              {!isLogin && (
                <div className="auth-field">
                  <label>University / College</label>
                  <div className="auth-input-wrapper">
                    <span className="auth-input-icon">🏫</span>
                    <input
                      type="text"
                      name="university"
                      value={form.university}
                      onChange={handleChange}
                      placeholder="e.g. MIT, Stanford"
                    />
                  </div>
                </div>
              )}

              <div className="auth-field">
                <label>Password</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon">🔒</span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder={isLogin ? 'Enter your password' : 'Min. 6 characters'}
                    required
                  />
                  <button
                    type="button"
                    className="auth-toggle-pw"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div className="auth-field">
                  <label>Confirm Password</label>
                  <div className="auth-input-wrapper">
                    <span className="auth-input-icon">🔒</span>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      placeholder="Re-enter your password"
                      required
                    />
                  </div>
                </div>
              )}

              <button type="submit" className="auth-submit">
                {isLogin ? 'Sign In →' : 'Create Account →'}
              </button>
            </form>

            <div className="auth-divider">
              <span>or</span>
            </div>

            <button className="auth-demo-btn" onClick={() => onLogin({ fullName: 'Demo User', email: 'demo@example.com', id: 'demo' })}>
              🚀 Try with Demo Account
            </button>

            <div className="auth-switch">
              {isLogin ? (
                <p>
                  Don't have an account?{' '}
                  <button onClick={() => { setIsLogin(false); setError('') }}>
                    Sign up
                  </button>
                </p>
              ) : (
                <p>
                  Already have an account?{' '}
                  <button onClick={() => { setIsLogin(true); setError('') }}>
                    Sign in
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthPage
