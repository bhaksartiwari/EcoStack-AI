import { Target, Eye, HeartHandshake, GraduationCap } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-navy-900">About EcoStock AI</h1>
      <p className="mt-4 text-stone-600 leading-relaxed">
        EcoStock AI is an AI-assisted inventory and sustainable retail management
        web application designed for small grocery stores and general stores.
        It helps shop owners manage products, daily sales and billing, low-stock
        and near-expiry alerts, sales analytics, AI-based demand prediction, and
        recyclable waste management — all in one simple dashboard.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-white p-6">
          <Target className="text-brand-600 mb-3" size={24} />
          <h2 className="font-semibold text-navy-900">Our Mission</h2>
          <p className="mt-2 text-sm text-stone-600 leading-relaxed">
            To make inventory management affordable and effortless for small
            retailers while encouraging sustainable waste practices.
          </p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-6">
          <Eye className="text-brand-600 mb-3" size={24} />
          <h2 className="font-semibold text-navy-900">Vision</h2>
          <p className="mt-2 text-sm text-stone-600 leading-relaxed">
            Every neighbourhood kirana store running smarter — less waste, better
            stock decisions, and a cleaner community.
          </p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-6">
          <HeartHandshake className="text-brand-600 mb-3" size={24} />
          <h2 className="font-semibold text-navy-900">Who It&apos;s For</h2>
          <p className="mt-2 text-sm text-stone-600 leading-relaxed">
            Small grocery shop owners, general store owners and their employees
            who want simple tools without technical complexity.
          </p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-6">
          <GraduationCap className="text-brand-600 mb-3" size={24} />
          <h2 className="font-semibold text-navy-900">Built As Part Of</h2>
          <p className="mt-2 text-sm text-stone-600 leading-relaxed">
            TBI-GEU Winter Internship Program 2026 · Graphic Era Deemed to be
            University · Developed by Jayendra Bhaskar (TBI-26200578).
          </p>
        </div>
      </div>
    </div>
  );
}
