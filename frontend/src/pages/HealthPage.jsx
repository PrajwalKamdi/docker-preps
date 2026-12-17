import { useEffect, useState } from 'react'
import axios from 'axios'

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5001'
).replace(/\/$/, '')

const HEALTH_ENDPOINT = `${API_BASE_URL}/api/health`

function formatTimestamp(isoString) {
  if (!isoString) return '—'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return isoString
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'medium',
  }).format(date)
}

export default function HealthPage() {
  const [health, setHealth] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [refreshCount, setRefreshCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadHealth() {
      try {
        const response = await axios.get(HEALTH_ENDPOINT, {
          signal: controller.signal,
          timeout: 8000,
        })
        setHealth(response.data)
        setError(null)
      } catch (err) {
        if (axios.isCancel(err) || err.name === 'CanceledError') return
        setHealth(null)
        setError(
          err.response?.data?.message ||
            err.message ||
            'Unable to reach the backend server.',
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadHealth()

    return () => controller.abort()
  }, [refreshCount])

  function handleRefresh() {
    if (loading) return
    setLoading(true)
    setError(null)
    setRefreshCount((count) => count + 1)
  }

  const isHealthy = health?.status === 'ok'
  const isDbConnected = health?.db === 'connected'

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              System Monitor
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-white">
              Backend Health Status
            </h1>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            aria-disabled={loading}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 disabled:opacity-60 aria-disabled:cursor-not-allowed aria-disabled:opacity-60"
          >
            <svg
              aria-hidden="true"
              className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <polyline points="21 3 21 9 15 9" />
            </svg>
            {loading ? 'Checking…' : 'Refresh'}
          </button>
        </header>

        <section className="mt-6 space-y-5" aria-busy={loading}>
          {loading && !health && !error && (
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
              <p className="text-sm text-slate-300">
                Contacting backend service…
              </p>
              <progress
                aria-label="Checking backend health"
                className="mt-3 h-1.5 w-full overflow-hidden rounded-full accent-indigo-500"
              />
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-500/40 bg-rose-950/40 p-5 text-rose-200"
            >
              <div className="flex items-center gap-2.5 font-semibold text-rose-100">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full bg-rose-400"
                />
                Connection Failed
              </div>
              <p className="mt-2 text-sm text-rose-200/90">{error}</p>
            </div>
          )}

          {health && (
            <div
              aria-live="polite"
              className="rounded-xl border border-slate-800 bg-slate-950/60 p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-slate-300">
                  API Status
                </span>
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                    isHealthy
                      ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30'
                      : 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      isHealthy ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                  />
                  {health.status}
                </span>
              </div>

              <dl className="mt-5 divide-y divide-slate-800/80 text-sm">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-400">Message</dt>
                  <dd className="font-medium text-slate-100">
                    {health.message}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-400">Database</dt>
                  <dd
                    className={`font-medium capitalize ${
                      isDbConnected ? 'text-emerald-300' : 'text-amber-300'
                    }`}
                  >
                    {health.db}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-400">Timestamp</dt>
                  <dd className="font-mono text-xs text-slate-200">
                    <time dateTime={health.timestamp}>
                      {formatTimestamp(health.timestamp)}
                    </time>
                  </dd>
                </div>
              </dl>
            </div>
          )}

          <footer className="flex items-center justify-between gap-2 pt-2 text-xs text-slate-400">
            <span>Endpoint</span>
            <code className="rounded bg-slate-800 px-2 py-1 font-mono text-slate-200">
              GET {HEALTH_ENDPOINT}
            </code>
          </footer>
        </section>
      </div>
    </main>
  )
}
