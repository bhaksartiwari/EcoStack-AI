import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatCard({ title, value, description, icon: Icon, trend }) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-stone-500">{title}</p>
          <p className="mt-1 text-2xl font-bold text-navy-900">{value}</p>
          {description && (
            <p className="mt-1 text-xs text-stone-500">{description}</p>
          )}
        </div>
        {Icon && (
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
            <Icon size={20} />
          </span>
        )}
      </div>
      {trend && (
        <div
          className={`mt-3 inline-flex items-center gap-1 text-xs font-medium ${
            trend.direction === "up"
              ? "text-brand-700"
              : trend.direction === "down"
              ? "text-red-600"
              : "text-stone-500"
          }`}
        >
          {trend.direction === "up" ? (
            <TrendingUp size={14} />
          ) : trend.direction === "down" ? (
            <TrendingDown size={14} />
          ) : null}
          {trend.label}
        </div>
      )}
    </div>
  );
}
