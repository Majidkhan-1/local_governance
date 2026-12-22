const statusStyles = {
  Submitted: 'bg-slate-100 text-slate-700 ring-slate-600/10',
  'Under Review': 'bg-amber-50 text-amber-800 ring-amber-700/20',
  'In Progress': 'bg-blue-50 text-blue-800 ring-blue-700/20',
  Resolved: 'bg-emerald-50 text-emerald-800 ring-emerald-700/20',
  Rejected: 'bg-rose-50 text-rose-800 ring-rose-700/20',
}

function StatusBadge({ status }) {
  const className =
    statusStyles[status] ?? 'bg-slate-100 text-slate-700 ring-slate-600/10'

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${className}`}
    >
      {status}
    </span>
  )
}

export default StatusBadge
