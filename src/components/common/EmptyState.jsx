import { Inbox } from 'lucide-react'

function EmptyState({
  title = 'Nothing to show yet',
  description = 'Suggestions will appear here when they are available.',
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
        <Inbox aria-hidden="true" size={22} />
      </span>
      <h3 className="mt-4 text-base font-semibold text-slate-900">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
        {description}
      </p>
    </div>
  )
}

export default EmptyState
