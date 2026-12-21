import {
  MONTHLY_SALES,
  TOP_PRODUCTS,
  formatINR,
} from '../data/mockData.js'

export default function SalesPage() {
  const totalRevenue = MONTHLY_SALES.reduce((sum, item) => sum + item.revenue, 0)
  const totalOrders = MONTHLY_SALES.reduce((sum, item) => sum + item.orders, 0)
  const averageOrder = Math.round(totalRevenue / totalOrders)
  const maxRevenue = Math.max(...MONTHLY_SALES.map((item) => item.revenue))

  return (
    <main className="p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
            Analytics
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
            Sales
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Monthly revenue performance and top-selling products (dummy data).
          </p>
        </header>

        <section
          aria-label="Sales summary"
          className="grid gap-4 sm:grid-cols-3"
        >
          <article className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <p className="text-sm text-slate-400">6-Month Revenue</p>
            <p className="mt-1 text-2xl font-bold text-white">
              {formatINR(totalRevenue)}
            </p>
          </article>
          <article className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <p className="text-sm text-slate-400">Total Units Sold</p>
            <p className="mt-1 text-2xl font-bold text-indigo-300">
              {totalOrders.toLocaleString('en-IN')}
            </p>
          </article>
          <article className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <p className="text-sm text-slate-400">Avg. Order Value</p>
            <p className="mt-1 text-2xl font-bold text-emerald-300">
              {formatINR(averageOrder)}
            </p>
          </article>
        </section>

        <div className="grid gap-6 xl:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg">
            <h2 className="text-lg font-semibold text-white">
              Revenue Trend
            </h2>
            <p className="text-xs text-slate-400">Last 6 months (INR)</p>

            <div className="mt-6 grid h-52 grid-cols-6 items-end gap-3">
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
                        className="w-full rounded-md bg-gradient-to-t from-emerald-600 to-emerald-400"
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
            <h2 className="text-lg font-semibold text-white">Top Products</h2>
            <p className="text-xs text-slate-400">By gross revenue</p>

            <ul className="mt-5 space-y-4">
              {TOP_PRODUCTS.map((product) => (
                <li key={product.id}>
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-medium text-slate-100">
                      {product.name}
                    </span>
                    <span className="font-semibold text-white">
                      {product.revenue}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-950">
                      <div
                        style={{ width: `${product.share}%` }}
                        className="h-full rounded-full bg-indigo-500"
                      />
                    </div>
                    <span className="text-xs text-slate-400">
                      {product.units} sold
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg">
          <h2 id="sales-table-caption" className="mb-4 text-lg font-semibold text-white">
            Monthly Breakdown
          </h2>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="sales-table-caption"
            className="responsive-table-wrapper rounded-xl border border-slate-800"
          >
            <table className="responsive-table w-full text-left text-sm">
              <thead className="bg-slate-950 text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th scope="col" className="px-4 py-3">Month</th>
                  <th scope="col" className="px-4 py-3">Gross Sales</th>
                  <th scope="col" className="px-4 py-3">Orders</th>
                  <th scope="col" className="px-4 py-3">Avg. Order</th>
                  <th scope="col" className="px-4 py-3">Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {MONTHLY_SALES.map((row) => (
                  <tr key={row.month} className="hover:bg-slate-800/40">
                    <th
                      scope="row"
                      className="bg-slate-900 px-4 py-3 font-medium text-white"
                    >
                      {row.month} 2026
                    </th>
                    <td data-label="Gross Sales" className="px-4 py-3 font-medium text-white">
                      {formatINR(row.revenue)}
                    </td>
                    <td data-label="Orders" className="px-4 py-3 text-slate-200">
                      {row.orders}
                    </td>
                    <td data-label="Avg. Order" className="px-4 py-3 text-slate-300">
                      {formatINR(row.avgOrder)}
                    </td>
                    <td
                      data-label="Growth"
                      className={`px-4 py-3 font-semibold ${
                        row.growth.startsWith('-')
                          ? 'text-rose-300'
                          : 'text-emerald-300'
                      }`}
                    >
                      {row.growth}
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
