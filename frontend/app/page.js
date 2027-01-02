import Link from "next/link";
import {
  Package,
  IndianRupee,
  AlertTriangle,
  CalendarClock,
  BrainCircuit,
  Recycle,
  ArrowRight,
  ShoppingCart,
  BarChart3,
  Leaf,
} from "lucide-react";
import Hero from "@/components/Hero";
import StatCard from "@/components/StatCard";

const features = [
  {
    icon: Package,
    title: "Inventory Management",
    text: "Track stock levels, prices and expiry dates for every product in one place — no more register books.",
  },
  {
    icon: ShoppingCart,
    title: "Billing & Sales",
    text: "Record daily sales quickly and keep a clean history of every transaction your shop makes.",
  },
  {
    icon: BrainCircuit,
    title: "AI Demand Prediction",
    text: "Get simple forecasts that tell you which products to restock before they run out.",
  },
  {
    icon: CalendarClock,
    title: "Expiry Alerts",
    text: "Know which items are near expiry so you can sell them first and cut down on waste.",
  },
  {
    icon: Recycle,
    title: "Recycling Records",
    text: "Log plastic, cardboard and paper waste your shop collects or sells for recycling.",
  },
  {
    icon: BarChart3,
    title: "Sales Analytics",
    text: "See weekly trends and top-selling products to make better purchasing decisions.",
  },
];

const steps = [
  {
    step: "01",
    title: "Add your products",
    text: "Enter product names, categories, prices and stock quantities once — EcoStock keeps them organised.",
  },
  {
    step: "02",
    title: "Record daily sales",
    text: "Log each sale as it happens. Stock levels and sales totals update automatically.",
  },
  {
    step: "03",
    title: "Get smart insights",
    text: "Review low-stock alerts, expiry warnings, demand forecasts and recycling stats from one dashboard.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold text-navy-900">Why EcoStock AI?</h2>
          <p className="mt-4 text-stone-600 leading-relaxed">
            Running a small shop means juggling stock, prices, expiry dates and
            waste all at once. EcoStock AI brings everything into one simple
            dashboard built for shop owners — not software engineers. It helps
            you know what is selling, what is running low, what is about to
            expire, and how much recyclable waste your shop is handling.
          </p>
        </div>

        {/* Reusable stat cards — at least two on homepage */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Products"
            value="248"
            description="items in catalog"
            icon={Package}
            trend={{ direction: "up", label: "+12 this month" }}
          />
          <StatCard
            title="Total Sales"
            value="₹1.24L"
            description="this week"
            icon={IndianRupee}
            trend={{ direction: "up", label: "+8% vs last week" }}
          />
          <StatCard
            title="Low Stock"
            value="12"
            description="items need restock"
            icon={AlertTriangle}
            trend={{ direction: "down", label: "-3 since yesterday" }}
          />
          <StatCard
            title="Recycling"
            value="86 kg"
            description="plastic + cardboard + paper"
            icon={Recycle}
            trend={{ direction: "up", label: "+14 kg this week" }}
          />
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-y border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-navy-900">Everything your shop needs</h2>
          <p className="mt-3 text-stone-600 max-w-2xl">
            One app for inventory, billing, expiry tracking, recycling and
            AI-powered insights.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-stone-200 bg-stone-50 p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-100 text-brand-700 mb-4">
                  <f.icon size={22} />
                </span>
                <h3 className="font-semibold text-navy-900">{f.title}</h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-navy-900">How it works</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="relative">
              <span className="text-4xl font-bold text-brand-100">{s.step}</span>
              <h3 className="mt-2 text-lg font-semibold text-navy-900">{s.title}</h3>
              <p className="mt-2 text-sm text-stone-600 leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI insights + sustainability */}
      <section className="bg-navy-900 text-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-navy-700 px-3 py-1 text-xs font-semibold text-brand-500 mb-4">
                <BrainCircuit size={14} /> AI-powered insights
              </span>
              <h2 className="text-3xl font-bold text-white">
                Smarter decisions, less guesswork
              </h2>
              <p className="mt-4 text-stone-300 leading-relaxed">
                EcoStock AI analyses your sales history to predict demand for the
                coming weeks. It tells you which products to reorder, which are
                overstocked, and flags items close to expiry — so you spend less
                on waste and more on what actually sells.
              </p>
              <Link
                href="/ai-assistant"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors"
              >
                Try AI Assistant <ArrowRight size={16} />
              </Link>
            </div>
            <div className="rounded-2xl bg-navy-800 border border-navy-700 p-6">
              <div className="flex items-center gap-2 mb-5">
                <Leaf className="text-brand-500" size={20} />
                <h3 className="font-semibold text-white">Sustainability built in</h3>
              </div>
              <ul className="space-y-4 text-sm text-stone-300">
                <li className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-500 shrink-0" />
                  Track plastic, cardboard and paper recycling in one place.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-500 shrink-0" />
                  Expiry alerts help sell older stock before it becomes waste.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-500 shrink-0" />
                  Demand forecasts reduce over-ordering and spoilage.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-500 shrink-0" />
                  See your shop&apos;s recycling impact at a glance.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-2xl bg-brand-600 px-8 py-12 text-center">
          <h2 className="text-3xl font-bold text-white">Ready to simplify your store?</h2>
          <p className="mt-3 text-brand-50 max-w-xl mx-auto">
            Join small shops already moving to smarter, greener inventory
            management.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-block rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50 transition-colors"
          >
            Get Started Free
          </Link>
        </div>
      </section>
    </>
  );
}
