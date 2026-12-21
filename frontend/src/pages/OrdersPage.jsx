import { useState } from 'react'
import { ORDERS_DATA } from '../data/mockData.js'

const STATUS_BADGE = {
  Delivered: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
  Shipped: 'bg-sky-500/15 text-sky-300 ring-sky-500/30',
  Processing: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
  Cancelled: 'bg-rose-500/15 text-rose-300 ring-rose-500/30',
}

const PAYMENT_BADGE = {
  Paid: 'text-emerald-300',
  Pending: 'text-amber-300',
  Refunded: 'text-rose-300',
}

const STATUS_FILTERS = ['All', 'Delivered', 'Shipped', 'Processing', 'Cancelled']

export default function OrdersPage() {
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredOrders = ORDERS_DATA.filter(
    (order) => statusFilter === 'All' || order.status === statusFilter,
  )

  const deliveredCount = ORDERS_DATA.filter(
    (o) => o.status === 'Delivered',
  ).length
  const processingCount = ORDERS_DATA.filter(
    (o) => o.status === 'Processing',
  ).length

  return (
    <main className="p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
            Fulfillment
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
            Orders
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Track customer orders, payments, and delivery status (dummy data).
          </p>
        </header>

        <section
          aria-label="Order summary"
          className="grid gap-4 sm:grid-cols-3"
        >
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <p className="text-sm text-slate-400">Total Orders</p>
            <p className="mt-1 text-2xl font-bold text-white">
              {ORDERS_DATA.length}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <p className="text-sm text-slate-400">Delivered</p>
            <p className="mt-1 text-2xl font-bold text-emerald-300">
              {deliveredCount}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <p className="text-sm text-slate-400">Processing</p>
            <p className="mt-1 text-2xl font-bold text-amber-300">
              {processingCount}
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg">
          <div
            role="group"
            aria-label="Filter orders by status"
            className="mb-5 flex flex-wrap gap-2"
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

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="orders-table-caption"
            className="responsive-table-wrapper rounded-xl border border-slate-800"
          >
            <table className="responsive-table w-full text-left text-sm">
              <caption id="orders-table-caption" className="sr-only">
                Customer orders list
              </caption>
              <thead className="bg-slate-950 text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th scope="col" className="px-4 py-3">Order ID</th>
                  <th scope="col" className="px-4 py-3">Customer</th>
                  <th scope="col" className="px-4 py-3">Product</th>
                  <th scope="col" className="px-4 py-3">Amount</th>
                  <th scope="col" className="px-4 py-3">Payment</th>
                  <th scope="col" className="px-4 py-3">Date</th>
                  <th scope="col" className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredOrders.map((order) => (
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
                    <td
                      data-label="Payment"
                      className={`px-4 py-3 font-medium ${
                        PAYMENT_BADGE[order.payment] || 'text-slate-300'
                      }`}
                    >
                      {order.payment}
                    </td>
                    <td data-label="Date" className="px-4 py-3 text-slate-400">
                      {order.date}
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
