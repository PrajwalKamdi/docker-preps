export default function HomePage({ user, onOpenHealth, onSignOut }) {
  const displayName = user?.username || user?.email?.split('@')[0] || 'there'

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Signed In
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">
          Welcome, {displayName}
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          You have successfully signed in
          {user?.email ? ` as ${user.email}` : ''}.
        </p>

        <dl className="mt-6 divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-950/60 px-5 text-sm">
          {user?.username && (
            <div className="flex items-center justify-between gap-4 py-3.5">
              <dt className="text-slate-400">Username</dt>
              <dd className="font-medium text-slate-100">{user.username}</dd>
            </div>
          )}
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="text-slate-400">Email</dt>
            <dd className="font-medium text-slate-100">{user?.email || '—'}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="text-slate-400">Status</dt>
            <dd className="inline-flex items-center gap-2 font-medium text-emerald-300">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-400"
              />
              Active session
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenHealth}
            className="min-h-11 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
          >
            Check Backend Health
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="min-h-11 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
          >
            Sign Out
          </button>
        </div>
      </div>
    </main>
  )
}
