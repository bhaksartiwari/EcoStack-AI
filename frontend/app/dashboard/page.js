import {
  Package,
  IndianRupee,
  AlertTriangle,
  CalendarClock,
  BrainCircuit,
  Recycle,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import { transactions, weeklySales, topProducts, demandForecast, recyclingStats } from "@/lib/data";

const maxSale = Math.max(...weeklySales.map((d) => d.amount));

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy-900">Dashboard</h1>
        <p className="text-sm text-stone-500 mt-1">
          Welcome back, Jayendra — here&apos;s what&apos;s happening at Sharma General Store today.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard title="Total Products" value="248" description="in catalog" icon={Package} />
        <StatCard title="Total Sales" value="₹1.24L" description="this week" icon={IndianRupee} trend={{ direction: "up", label: "+8%" }} />
        <StatCard title="Low Stock" value="12" description="need restock" icon={AlertTriangle} />
        <StatCard title="Near Expiry" value="5" description="next 7 days" icon={CalendarClock} />
        <StatCard title="AI Predictions" value="3" description="items to reorder" icon={BrainCircuit} />
        <StatCard title="Recycling" value={`${recyclingStats.totalKg} kg`} description="this month" icon={Recycle} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Sales chart */}
        <div className="lg:col-span-2 rounded-xl border border-stone-200 bg-white p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold text-navy-900">Sales Overview</h2>
              <p className="text-xs text-stone-500">Last 7 days · ₹{(weeklySales.reduce((a, b) => a + b.amount, 0) / 1000).toFixed(1)}k total</p>
            </div>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">This week</span>
          </div>
          <div className="flex items-end gap-3 h-48">
            {weeklySales.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-[10px] text-stone-500 font-medium">
                  ₹{(d.amount / 1000).toFixed(1)}k
                </span>
                <div
                  className="w-full rounded-t-md bg-brand-600 hover:bg-brand-700 transition-colors"
                  style={{ height: `${(d.amount / maxSale) * 100}%`, minHeight: "4px" }}
                  title={`${d.day}: ₹${d.amount.toLocaleString("en-IN")}`}
                />
                <span className="text-xs text-stone-500">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI demand preview */}
        <div className="rounded-xl border border-stone-200 bg-white p-6">
          <div className="flex items-center gap-2 mb-5">
            <BrainCircuit size={18} className="text-brand-600" />
            <h2 className="font-semibold text-navy-900">AI Demand Preview</h2>
          </div>
          <p className="text-xs text-stone-500 mb-4">
            Predicted stock needed for next week (prototype estimate).
          </p>
          <ul className="space-y-4">
            {demandForecast.map((f) => (
              <li key={f.name} className="rounded-lg bg-stone-50 p-3">
                <p className="text-sm font-medium text-navy-900">{f.name}</p>
                <div className="mt-2 flex items-center justify-between text-xs text-stone-500">
                  <span>Stock: {f.current}</span>
                  <span className="font-semibold text-brand-700">Need: ~{f.predicted} {f.unit}</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-stone-200">
                  <div
                    className="h-1.5 rounded-full bg-brand-600"
                    style={{ width: `${Math.min(100, (f.current / f.predicted) * 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Recent transactions */}
        <div className="rounded-xl border border-stone-200 bg-white p-6">
          <h2 className="font-semibold text-navy-900 mb-4">Recent Transactions</h2>
          <ul className="divide-y divide-stone-100">
            {transactions.map((t) => (
              <li key={t.id} className="py-3 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-navy-900">{t.id}</p>
                  <p className="text-xs text-stone-500 truncate">{t.items}</p>
                  <p className="text-[11px] text-stone-400 mt-0.5">{t.time}</p>
                </div>
                <span className="text-sm font-semibold text-navy-900 whitespace-nowrap">
                  ₹{t.total.toLocaleString("en-IN")}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Top selling */}
        <div className="rounded-xl border border-stone-200 bg-white p-6">
          <h2 className="font-semibold text-navy-900 mb-4">Top-Selling Products</h2>
          <ul className="divide-y divide-stone-100">
            {topProducts.map((p, i) => (
              <li key={p.name} className="py-3 flex items-center gap-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-brand-700 text-sm font-bold">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-navy-900 truncate">{p.name}</p>
                  <p className="text-xs text-stone-500">{p.sold} units sold</p>
                </div>
                <span className="text-sm font-semibold text-navy-900">
                  ₹{p.revenue.toLocaleString("en-IN")}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
