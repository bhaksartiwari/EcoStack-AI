import Link from "next/link";
import { Package, TrendingUp, Leaf, AlertTriangle } from "lucide-react";

const previewStats = [
  { label: "Total Products", value: "248", icon: Package },
  { label: "This Week Sales", value: "₹1,24,500", icon: TrendingUp },
  { label: "Low Stock Items", value: "12", icon: AlertTriangle },
  { label: "Recycled (kg)", value: "86", icon: Leaf },
];

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-brand-50 to-stone-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700 mb-4">
              Built for small grocery & general stores
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-navy-900 leading-tight">
              Manage Smarter.
              <br />
              Waste Less.
              <br />
              <span className="text-brand-600">Grow More.</span>
            </h1>
            <p className="mt-5 text-lg text-stone-600 max-w-xl">
              An intelligent inventory management solution helping small
              businesses manage products, track sales and reduce waste.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/login"
                className="rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700 transition-colors"
              >
                Get Started
              </Link>
              <Link
                href="/dashboard"
                className="rounded-lg border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-navy-800 hover:bg-stone-100 transition-colors"
              >
                Explore Dashboard
              </Link>
            </div>
          </div>

          {/* Product preview card */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-sm font-semibold text-navy-900">Store Overview</p>
                <p className="text-xs text-stone-500">Sharma General Store · Today</p>
              </div>
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                Live preview
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {previewStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-stone-100 bg-stone-50 p-4"
                >
                  <stat.icon size={18} className="text-brand-600 mb-2" />
                  <p className="text-xl font-bold text-navy-900">{stat.value}</p>
                  <p className="text-xs text-stone-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <div className="flex justify-between text-xs text-stone-500 mb-2">
                <span>Weekly sales goal</span>
                <span>68%</span>
              </div>
              <div className="h-2.5 rounded-full bg-stone-200">
                <div className="h-2.5 w-[68%] rounded-full bg-brand-600" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
