import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  FilePenLine,
  Lightbulb,
  MapPin,
  MoreHorizontal,
  Route,
  SearchCheck,
  ShieldCheck,
  Trash2,
  Trees,
  Waves,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import SuggestionList from '../components/suggestions/SuggestionList.jsx'
import useSuggestions from '../hooks/useSuggestions.js'
import { SUGGESTION_CATEGORIES } from '../utils/constants.js'

const categoryIcons = {
  'Roads and Transportation': Route,
  'Water Supply': Droplets,
  'Electricity and Streetlights': Lightbulb,
  'Sanitation and Garbage': Trash2,
  Drainage: Waves,
  'Public Safety': ShieldCheck,
  'Parks and Environment': Trees,
  Other: MoreHorizontal,
}

const steps = [
  {
    number: '01',
    title: 'Share what needs attention',
    description:
      'Describe a local issue, choose its category, and tell us which area is affected.',
    Icon: FilePenLine,
  },
  {
    number: '02',
    title: 'Follow its progress',
    description:
      'Browse community submissions and check the latest status of each suggestion.',
    Icon: SearchCheck,
  },
  {
    number: '03',
    title: 'Help improve your community',
    description:
      'Clear, local feedback helps make community needs easier to understand.',
    Icon: CheckCircle2,
  },
]

function HomePage() {
  const { suggestions } = useSuggestions()
  const recentSuggestions = [...suggestions]
    .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))
    .slice(0, 3)

  return (
    <>
      <section className="overflow-hidden bg-emerald-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-700 bg-emerald-900/70 px-3 py-1.5 text-xs font-semibold text-emerald-100">
              <MapPin aria-hidden="true" size={14} />
              Your voice, your neighborhood
            </span>
            <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Small local changes start with being heard.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-emerald-100 sm:text-lg sm:leading-8">
              Share concerns and ideas about local services and public spaces.
              Help make community needs visible and easy to follow.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Share a suggestion
                <ArrowRight aria-hidden="true" size={17} />
              </Link>
              <Link
                to="/suggestions"
                className="inline-flex items-center justify-center rounded-lg border border-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Browse community issues
              </Link>
            </div>
            <p className="mt-5 text-xs leading-5 text-emerald-200">
              A community feedback demo. Submissions are stored in this browser.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -right-8 -top-8 size-36 rounded-full bg-emerald-700/30 blur-2xl" />
            <div className="relative rounded-3xl border border-emerald-800 bg-emerald-900/70 p-6 shadow-2xl sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-emerald-200">
                    Community feedback
                  </p>
                  <p className="mt-2 text-3xl font-bold">
                    {suggestions.length}
                  </p>
                  <p className="mt-1 text-sm text-emerald-100">
                    suggestions shared
                  </p>
                </div>
                <span className="flex size-12 items-center justify-center rounded-2xl bg-emerald-700 text-emerald-50">
                  <Lightbulb aria-hidden="true" size={24} />
                </span>
              </div>
              <div className="mt-7 space-y-3">
                {[
                  'Road and footpath repairs',
                  'Reliable water and sanitation',
                  'Safer, greener public spaces',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-emerald-800 bg-emerald-950/50 px-4 py-3 text-sm text-emerald-50"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      size={17}
                      className="shrink-0 text-emerald-300"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-700">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Make your local feedback count
          </h2>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {steps.map(({ number, title, description, Icon }) => (
            <article
              key={number}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                  <Icon aria-hidden="true" size={21} />
                </span>
                <span className="text-sm font-semibold text-slate-400">
                  {number}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-950">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-700">
                Areas of focus
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                What would you like to improve?
              </h2>
            </div>
            <Link
              to="/submit"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950"
            >
              Share your idea <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {SUGGESTION_CATEGORIES.map((category) => {
              const Icon = categoryIcons[category]
              return (
                <Link
                  key={category}
                  to="/submit"
                  className="group flex min-h-28 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-emerald-300 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  <Icon
                    aria-hidden="true"
                    size={21}
                    className="text-emerald-800"
                  />
                  <span className="mt-4 text-sm font-semibold leading-5 text-slate-800 group-hover:text-emerald-900">
                    {category}
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-700">
              Community board
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Recent suggestions
            </h2>
          </div>
          <Link
            to="/suggestions"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950"
          >
            View all suggestions <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <div className="mt-8">
          <SuggestionList
            suggestions={recentSuggestions}
            emptyTitle="Be the first to share"
            emptyDescription="There are no suggestions yet. Your local idea can start the conversation."
          />
        </div>
      </section>

      <section className="bg-emerald-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950">
              Have an idea for your neighborhood?
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Tell the community what needs attention and help make local
              priorities visible.
            </p>
          </div>
          <Link
            to="/submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            Submit a suggestion <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </section>
    </>
  )
}

export default HomePage
