export const Loader = ({ label = "Loading..." }) => (
  <div className="flex items-center justify-center py-16 text-dusk-400 gap-2">
    <span className="h-4 w-4 rounded-full border-2 border-clinical-500 border-t-transparent animate-spin" />
    {label}
  </div>
);

export const EmptyState = ({ title, subtitle, action }) => (
  <div className="text-center py-16">
    <p className="font-display text-lg font-semibold text-ink">{title}</p>
    {subtitle && <p className="text-sm text-dusk-500 mt-1">{subtitle}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);
