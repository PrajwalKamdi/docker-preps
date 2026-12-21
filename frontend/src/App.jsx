import { useCallback, useEffect, useState } from 'react'
import SidebarLayout from './components/SidebarLayout.jsx'
import AuthPage from './pages/AuthPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import HealthPage from './pages/HealthPage.jsx'
import HomePage from './pages/HomePage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import SalesPage from './pages/SalesPage.jsx'
import UsersPage from './pages/UsersPage.jsx'

const STORAGE_KEY = 'dockerpreps_user'

function loadStoredUser() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const PAGE_PATHS = {
  auth: '/login',
  dashboard: '/dashboard',
  users: '/users',
  orders: '/orders',
  sales: '/sales',
  home: '/home',
  health: '/health',
}

const PAGE_TITLES = {
  auth: 'Sign In / Sign Up',
  dashboard: 'Dashboard',
  users: 'Users',
  orders: 'Orders',
  sales: 'Sales',
  home: 'Home',
  health: 'Backend Health Status',
}

function getPageFromPath(pathname, hasUser) {
  if (pathname === '/dashboard') return 'dashboard'
  if (pathname === '/users') return 'users'
  if (pathname === '/orders') return 'orders'
  if (pathname === '/sales') return 'sales'
  if (pathname === '/health') return 'health'
  if (pathname === '/home') return hasUser ? 'home' : 'dashboard'
  if (pathname === '/login') return hasUser ? 'dashboard' : 'auth'
  return hasUser ? 'dashboard' : 'auth'
}

function App() {
  const [user, setUser] = useState(loadStoredUser)
  const [page, setPage] = useState(() =>
    getPageFromPath(window.location.pathname, Boolean(loadStoredUser())),
  )

  const navigate = useCallback((nextPage, replace = false) => {
    setPage(nextPage)
    const nextPath = PAGE_PATHS[nextPage] || '/'
    if (window.location.pathname !== nextPath) {
      if (replace) {
        window.history.replaceState({}, '', nextPath)
      } else {
        window.history.pushState({}, '', nextPath)
      }
    }
  }, [])

  useEffect(() => {
    document.title = PAGE_TITLES[page] || 'DockerPreps'
  }, [page])

  useEffect(() => {
    function handlePopState() {
      setPage(getPageFromPath(window.location.pathname, Boolean(user)))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [user])

  function handleAuthSuccess(authUser) {
    setUser(authUser)
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(authUser))
    } catch {
      // Ignore storage quota / private mode errors
    }
    navigate('dashboard')
  }

  function handleSignOut() {
    setUser(null)
    try {
      sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage errors
    }
    navigate('auth')
  }

  if (page === 'auth') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <header className="h-16 border-b border-slate-800 bg-slate-900/70 backdrop-blur">
          <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-6">
            <span className="text-sm font-semibold tracking-wide text-white">
              DockerPreps
            </span>
            <nav aria-label="Primary" className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="min-h-10 rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
              >
                Dashboard
              </button>
              <button
                type="button"
                onClick={() => navigate('health')}
                className="min-h-10 rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
              >
                Health
              </button>
            </nav>
          </div>
        </header>
        <AuthPage onAuthSuccess={handleAuthSuccess} />
      </div>
    )
  }

  return (
    <SidebarLayout
      activePage={page}
      onNavigate={navigate}
      user={user}
      onSignOut={handleSignOut}
    >
      {page === 'users' ? (
        <UsersPage />
      ) : page === 'orders' ? (
        <OrdersPage />
      ) : page === 'sales' ? (
        <SalesPage />
      ) : page === 'home' ? (
        <HomePage
          user={user}
          onOpenHealth={() => navigate('health')}
          onSignOut={handleSignOut}
        />
      ) : page === 'health' ? (
        <HealthPage />
      ) : (
        <DashboardPage onNavigate={navigate} />
      )}
    </SidebarLayout>
  )
}

export default App
