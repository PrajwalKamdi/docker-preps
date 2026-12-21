import { useState } from 'react'
import { USERS_DATA } from '../data/mockData.js'

const STATUS_BADGE = {
  Active: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
  Pending: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
  Inactive: 'bg-slate-500/15 text-slate-300 ring-slate-500/30',
}

const STATUS_FILTERS = ['All', 'Active', 'Pending', 'Inactive']

export default function UsersPage() {
  const [statusFilter, setStatusFilter] = useState('All')
  const [query, setQuery] = useState('')

  const filteredUsers = USERS_DATA.filter((user) => {
    const matchesStatus = statusFilter === 'All' || user.status === statusFilter
    const needle = query.trim().toLowerCase()
    const matchesQuery =
      !needle ||
      user.name.toLowerCase().includes(needle) ||
      user.email.toLowerCase().includes(needle) ||
      user.id.toLowerCase().includes(needle)
    return matchesStatus && matchesQuery
  })

  const activeCount = USERS_DATA.filter((u) => u.status === 'Active').length
  const pendingCount = USERS_DATA.filter((u) => u.status === 'Pending').length

  return (
    <main className="p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
            Directory
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
            Users
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage registered accounts and roles (dummy data).
          </p>
        </header>

        <section
          aria-label="User summary"
          className="grid gap-4 sm:grid-cols-3"
        >
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <p className="text-sm text-slate-400">Total Users</p>
            <p className="mt-1 text-2xl font-bold text-white">
              {USERS_DATA.length}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <p className="text-sm text-slate-400">Active</p>
            <p className="mt-1 text-2xl font-bold text-emerald-300">
              {activeCount}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <p className="text-sm text-slate-400">Pending Approval</p>
            <p className="mt-1 text-2xl font-bold text-amber-300">
              {pendingCount}
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter users by status"
              className="flex flex-wrap gap-2"
            >
              {STATUS_FILTERS.map((status) => (
                <button
                  key={status}
                  type="button"
                  aria-pressed={statusFilter === status}
                  onClick={() => setStatusFilter(status)}
                  className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 ${
                    statusFilter === status
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <div>
              <label htmlFor="user-search" className="sr-only">
                Search users
              </label>
              <input
                id="user-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, email, or ID…"
                className="w-64 max-w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
              />
            </div>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="users-table-caption"
            className="responsive-table-wrapper rounded-xl border border-slate-800"
          >
            <table className="responsive-table w-full text-left text-sm">
              <caption
                id="users-table-caption"
                className="sr-only"
              >
                Registered users directory
              </caption>
              <thead className="bg-slate-950 text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th scope="col" className="px-4 py-3">Name</th>
                  <th scope="col" className="px-4 py-3">Email</th>
                  <th scope="col" className="px-4 py-3">Role</th>
                  <th scope="col" className="px-4 py-3">Orders</th>
                  <th scope="col" className="px-4 py-3">Joined</th>
                  <th scope="col" className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-800/40">
                    <th
                      scope="row"
                      className="bg-slate-900 px-4 py-3 font-medium text-white"
                    >
                      <span>{user.name}</span>
                      <span className="block font-mono text-[11px] font-normal text-slate-400">
                        {user.id}
                      </span>
                    </th>
                    <td data-label="Email" className="px-4 py-3 text-slate-300">
                      {user.email}
                    </td>
                    <td data-label="Role" className="px-4 py-3 text-slate-200">
                      {user.role}
                    </td>
                    <td data-label="Orders" className="px-4 py-3 text-slate-200">
                      {user.orders}
                    </td>
                    <td data-label="Joined" className="px-4 py-3 text-slate-400">
                      {user.joined}
                    </td>
                    <td data-label="Status" className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${
                          STATUS_BADGE[user.status] || ''
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredUsers.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-8 text-center text-sm text-slate-400"
                    >
                      No users match your filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  )
}
