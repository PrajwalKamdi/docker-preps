import { useCallback, useEffect, useState } from 'react'
import AuthPage from './pages/AuthPage.jsx'
import HealthPage from './pages/HealthPage.jsx'
import HomePage from './pages/HomePage.jsx'

const STORAGE_KEY = 'dockerpreps_user'

function loadStoredUser() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function getPageFromPath(pathname, hasUser) {
  if (pathname === '/health') return 'health'
  if (pathname === '/home') return hasUser ? 'home' : 'auth'
  if (pathname === '/login') return hasUser ? 'home' : 'auth'
  return hasUser ? 'home' : 'auth'
}

const PAGE_PATHS = {
  auth: '/login',
  home: '/home',
  health: '/health',
}

const PAGE_TITLES = {
  auth: 'Sign In / Sign Up',
  home: 'Home',
  health: 'Backend Health Status',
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
    navigate('home')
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

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="h-16 border-b border-slate-800 bg-slate-900/70 backdrop-blur">
        <div className="mx-auto flex h-full max-w-4xl items-center justify-between px-6">
          <span className="text-sm font-semibold tracking-wide text-white">
            DockerPreps
          </span>
          <nav aria-label="Primary" className="flex items-center gap-2">
            {user ? (
              <button
                type="button"
                onClick={() => navigate('home')}
                aria-current={page === 'home' ? 'page' : undefined}
                className={`min-h-10 rounded-lg px-3.5 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 ${
                  page === 'home'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                Home
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('auth')}
                aria-current={page === 'auth' ? 'page' : undefined}
                className={`min-h-10 rounded-lg px-3.5 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 ${
                  page === 'auth'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                Sign In / Up
              </button>
            )}

            <button
              type="button"
              onClick={() => navigate('health')}
              aria-current={page === 'health' ? 'page' : undefined}
              className={`min-h-10 rounded-lg px-3.5 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 ${
                page === 'health'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              Health
            </button>

            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="min-h-10 rounded-lg border border-slate-700 px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
              >
                Sign Out
              </button>
            )}
          </nav>
        </div>
      </header>

      {page === 'home' && user ? (
        <HomePage
          user={user}
          onOpenHealth={() => navigate('health')}
          onSignOut={handleSignOut}
        />
      ) : page === 'health' ? (
        <HealthPage />
      ) : (
        <AuthPage onAuthSuccess={handleAuthSuccess} />
      )}
    </div>
  )
}

export default App
