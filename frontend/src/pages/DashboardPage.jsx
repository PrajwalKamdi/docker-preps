import {
  DASHBOARD_STATS,
  MONTHLY_SALES,
  ORDERS_DATA,
  RECENT_ACTIVITY,
  formatINR,
} from '../data/mockData.js'

const STATUS_BADGE = {
  Delivered: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
  Shipped: 'bg-sky-500/15 text-sky-300 ring-sky-500/30',
  Processing: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
  Cancelled: 'bg-rose-500/15 text-rose-300 ring-rose-500/30',
}

export default function DashboardPage({ onNavigate }) {
  const maxRevenue = Math.max(...MONTHLY_SALES.map((item) => item.revenue))
  const recentOrders = ORDERS_DATA.slice(0, 4)

  return (
    <main className="p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              Overview
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
              Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Snapshot of revenue, orders, and user activity (dummy data).
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('orders')}
              className="min-h-10 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              View Orders
            </button>
            <button
              type="button"
              onClick={() => onNavigate('sales')}
              className="min-h-10 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              Sales Report
            </button>
          </div>
        </header>

        {/* KPI Cards */}
        <section
          aria-label="Key metrics"
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {DASHBOARD_STATS.map((stat) => (
            <article
              key={stat.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg"
            >
              <p className="text-sm font-medium text-slate-400">{stat.label}</p>
              <p className="mt-2 text-2xl font-bold tracking-tight text-white">
                {stat.value}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                <span className="font-semibold text-emerald-400">
                  {stat.change}
                </span>{' '}
                {stat.sublabel}
              </p>
            </article>
          ))}
        </section>

        {/* Chart + Recent Activity */}
        <div className="grid gap-6 xl:grid-cols-3">
          <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg xl:col-span-2">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Monthly Revenue
                </h2>
                <p className="text-xs text-slate-400">Jul – Dec 2026</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('sales')}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 rounded"
              >
                Full report →
              </button>
            </div>

            <div className="mt-6 grid h-56 grid-cols-6 items-end gap-3">
              {MONTHLY_SALES.map((item) => {
                const heightPercent = Math.round(
                  (item.revenue / maxRevenue) * 100,
                )
                return (
                  <div
                    key={item.month}
                    className="flex h-full flex-col items-center justify-end gap-2"
                  >
                    <span className="text-[11px] font-medium text-slate-300">
                      {Math.round(item.revenue / 1000)}k
                    </span>
                    <div className="flex h-36 w-full items-end rounded-lg bg-slate-950/70 p-1">
                      <div
                        role="img"
                        aria-label={`${item.month}: ${formatINR(item.revenue)}`}
                        style={{ height: `${heightPercent}%` }}
                        className="w-full rounded-md bg-gradient-to-t from-indigo-600 to-indigo-400 transition-all"
                      />
                    </div>
                    <span className="text-xs font-medium text-slate-400">
                      {item.month}
                    </span>
                  </div>
                )
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg">
            <h2 className="text-lg font-semibold text-white">
              Recent Activity
            </h2>
            <ul className="mt-5 space-y-4">
              {RECENT_ACTIVITY.map((entry) => (
                <li
                  key={entry.id}
                  className="flex items-start gap-3 border-b border-slate-800/80 pb-3 last:border-b-0 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-indigo-400"
                  />
                  <div>
                    <p className="text-sm text-slate-200">{entry.text}</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {entry.time}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Recent Orders Table */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 id="recent-orders-caption" className="text-lg font-semibold text-white">
              Recent Orders
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('orders')}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 rounded"
            >
              View all →
            </button>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="recent-orders-caption"
            className="responsive-table-wrapper rounded-xl border border-slate-800"
          >
            <table className="responsive-table w-full text-left text-sm">
              <thead className="bg-slate-950 text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th scope="col" className="px-4 py-3">Order ID</th>
                  <th scope="col" className="px-4 py-3">Customer</th>
                  <th scope="col" className="px-4 py-3">Product</th>
                  <th scope="col" className="px-4 py-3">Amount</th>
                  <th scope="col" className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-800/40">
                    <th
                      scope="row"
                      className="bg-slate-900 px-4 py-3 font-mono text-xs font-semibold text-indigo-300"
                    >
                      {order.id}
                    </th>
                    <td data-label="Customer" className="px-4 py-3 text-slate-100">
                      {order.customer}
                    </td>
                    <td data-label="Product" className="px-4 py-3 text-slate-300">
                      {order.product}
                    </td>
                    <td data-label="Amount" className="px-4 py-3 font-medium text-white">
                      {order.amount}
                    </td>
                    <td data-label="Status" className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${
                          STATUS_BADGE[order.status] || ''
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  )
}
