const toneStyles = {
  slate: 'bg-slate-100 text-slate-700',
  amber: 'bg-amber-50 text-amber-800',
  blue: 'bg-blue-50 text-blue-800',
  violet: 'bg-violet-50 text-violet-800',
  emerald: 'bg-emerald-50 text-emerald-800',
}

function AdminStatsCard({ label, value, description, Icon, tone = 'slate' }) {
  const iconClassName = toneStyles[tone] ?? toneStyles.slate

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-600">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            {value}
          </p>
        </div>
        <span
          className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${iconClassName}`}
        >
          <Icon aria-hidden="true" size={19} />
        </span>
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-500">{description}</p>
    </article>
  )
}

export default AdminStatsCard
