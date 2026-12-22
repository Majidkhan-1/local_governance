import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import SuggestionForm from '../components/suggestions/SuggestionForm.jsx'

function SubmitSuggestionPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <ArrowLeft aria-hidden="true" size={16} />
        Back to home
      </Link>
      <div className="mt-8 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-700">
          Citizen feedback
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Submit a suggestion
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Share a local issue or idea with enough detail for your community to
          understand what needs attention.
        </p>
      </div>

      <div className="mt-8 flex gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
        <ShieldCheck aria-hidden="true" className="mt-0.5 shrink-0" size={19} />
        <p>
          This demo stores suggestions in this browser only. Avoid including
          sensitive personal information.
        </p>
      </div>

      <div className="mt-6">
        <SuggestionForm />
      </div>
    </section>
  )
}

export default SubmitSuggestionPage
