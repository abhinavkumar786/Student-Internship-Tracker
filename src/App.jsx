import { useState, useEffect } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import InternshipList from './components/InternshipList'
import InternshipForm from './components/InternshipForm'
import AuthPage from './components/AuthPage'
import Footer from './components/Footer'
import './App.css'

const SAMPLE_DATA = [
  {
    id: '1',
    company: 'Google',
    role: 'Software Engineering Intern',
    location: 'Mountain View, CA',
    status: 'interview',
    appliedDate: '2026-11-01',
    deadline: '2026-12-15',
    stipend: '$9,500/month',
    duration: '12 weeks',
    notes: 'Completed online assessment. Phone screen scheduled for Nov 28.',
    link: 'https://careers.google.com',
    contactName: 'Sarah Chen',
    contactEmail: 'sarah@google.com',
  },
  {
    id: '2',
    company: 'Microsoft',
    role: 'Product Management Intern',
    location: 'Redmond, WA',
    status: 'applied',
    appliedDate: '2026-11-10',
    deadline: '2026-12-01',
    stipend: '$8,800/month',
    duration: '12 weeks',
    notes: 'Applied through university portal.',
    link: 'https://careers.microsoft.com',
    contactName: '',
    contactEmail: '',
  },
  {
    id: '3',
    company: 'Tesla',
    role: 'Data Science Intern',
    location: 'Austin, TX',
    status: 'offered',
    appliedDate: '2026-10-15',
    deadline: '2026-11-30',
    stipend: '$7,500/month',
    duration: '10 weeks',
    notes: 'Received offer! Need to respond by Nov 30.',
    link: 'https://www.tesla.com/careers',
    contactName: 'Mike Johnson',
    contactEmail: 'mike.j@tesla.com',
  },
  {
    id: '4',
    company: 'Amazon',
    role: 'Cloud Engineering Intern',
    location: 'Seattle, WA',
    status: 'rejected',
    appliedDate: '2026-10-01',
    deadline: '2026-11-01',
    stipend: '$9,000/month',
    duration: '12 weeks',
    notes: 'Did not pass the final round.',
    link: 'https://amazon.jobs',
    contactName: '',
    contactEmail: '',
  },
  {
    id: '5',
    company: 'Stripe',
    role: 'Backend Engineering Intern',
    location: 'San Francisco, CA',
    status: 'applied',
    appliedDate: '2026-11-18',
    deadline: '2026-12-20',
    stipend: '$10,000/month',
    duration: '14 weeks',
    notes: 'Referred by alumni. Waiting for initial response.',
    link: 'https://stripe.com/jobs',
    contactName: 'Alex Wong',
    contactEmail: 'alex@stripe.com',
  },
  {
    id: '6',
    company: 'Figma',
    role: 'Design Engineering Intern',
    location: 'Remote',
    status: 'wishlist',
    appliedDate: '',
    deadline: '2026-12-31',
    stipend: '$8,000/month',
    duration: '12 weeks',
    notes: 'Application opens in December. Need to prepare portfolio.',
    link: 'https://figma.com/careers',
    contactName: '',
    contactEmail: '',
  },
]

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('currentUser')
    return saved ? JSON.parse(saved) : null
  })
  const [internships, setInternships] = useState(() => {
    const saved = localStorage.getItem('internships')
    return saved ? JSON.parse(saved) : SAMPLE_DATA
  })
  const [showForm, setShowForm] = useState(false)
  const [editingInternship, setEditingInternship] = useState(null)
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentView, setCurrentView] = useState('dashboard')

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('currentUser', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('currentUser')
  }

  useEffect(() => {
    localStorage.setItem('internships', JSON.stringify(internships))
  }, [internships])

  const addInternship = (internship) => {
    const newInternship = {
      ...internship,
      id: Date.now().toString(),
    }
    setInternships((prev) => [newInternship, ...prev])
    setShowForm(false)
  }

  const updateInternship = (updated) => {
    setInternships((prev) =>
      prev.map((i) => (i.id === updated.id ? updated : i))
    )
    setEditingInternship(null)
    setShowForm(false)
  }

  const deleteInternship = (id) => {
    setInternships((prev) => prev.filter((i) => i.id !== id))
  }

  const handleEdit = (internship) => {
    setEditingInternship(internship)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingInternship(null)
  }

  const filteredInternships = internships.filter((i) => {
    const matchesFilter = activeFilter === 'all' || i.status === activeFilter
    const matchesSearch =
      searchQuery === '' ||
      i.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.location.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  if (!user) {
    return <AuthPage onLogin={handleLogin} />
  }

  return (
    <div className="app">
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
        user={user}
        onLogout={handleLogout}
        onAddNew={() => {
          setEditingInternship(null)
          setShowForm(true)
        }}
      />

      <main className="main-content">
        {currentView === 'dashboard' && (
          <Dashboard
            internships={internships}
            setCurrentView={setCurrentView}
            setActiveFilter={setActiveFilter}
          />
        )}

        {currentView === 'list' && (
          <InternshipList
            internships={filteredInternships}
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onEdit={handleEdit}
            onDelete={deleteInternship}
            onUpdateStatus={(id, status) => {
              setInternships((prev) =>
                prev.map((i) => (i.id === id ? { ...i, status } : i))
              )
            }}
          />
        )}
      </main>

      <Footer />

      {showForm && (
        <InternshipForm
          onSubmit={editingInternship ? updateInternship : addInternship}
          onClose={handleCloseForm}
          initialData={editingInternship}
        />
      )}
    </div>
  )
}

export default App
