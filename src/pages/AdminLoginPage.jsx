import { useState } from 'react'
import { ArrowLeft, KeyRound, ShieldAlert } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import useDemoAdminAuth from '../hooks/useDemoAdminAuth.js'
import {
  DEMO_ADMIN_EMAIL,
  DEMO_ADMIN_PASSWORD,
  DEMO_ADMIN_USERNAME,
} from '../utils/constants.js'

function AdminLoginPage() {
  const navigate = useNavigate()
  const { login, error: sessionError } = useDemoAdminAuth()
  const [credentials, setCredentials] = useState({
    identifier: '',
    password: '',
  })
  const [formError, setFormError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setCredentials((current) => ({ ...current, [name]: value }))
    setFormError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    setFormError('')

    try {
      if (login(credentials)) {
        navigate('/admin', { replace: true })
      } else {
        setFormError(
          'Sign-in failed. Use the displayed demo email or username and password.',
        )
      }
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : 'Unable to start the demo admin session.',
      )
    }
  }

  return (
    <section className="mx-auto max-w-lg px-4 py-12 sm:px-6 sm:py-16">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <ArrowLeft aria-hidden="true" size={16} />
        Back to home
      </Link>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <span className="flex size-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
          <KeyRound aria-hidden="true" size={21} />
        </span>
        <p className="mt-5 text-sm font-semibold uppercase tracking-[0.15em] text-emerald-700">
          Demo admin panel
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
          Demo sign in
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Use either demo identifier below. This frontend-only demo does not
          provide real accounts or protect data.
        </p>

        <div className="mt-5 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          <ShieldAlert
            aria-hidden="true"
            className="mt-0.5 shrink-0"
            size={18}
          />
          <p>
            Demo credentials are included in the public frontend. Anyone can
            inspect or bypass this sign-in; do not use it for sensitive data.
          </p>
        </div>

        <div className="mt-5 rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-700">
          <p>
            <span className="font-semibold">Demo email:</span>{' '}
            <code>{DEMO_ADMIN_EMAIL}</code>
          </p>
          <p className="mt-1">
            <span className="font-semibold">Or username:</span>{' '}
            <code>{DEMO_ADMIN_USERNAME}</code>
          </p>
          <p className="mt-1">
            <span className="font-semibold">Demo password:</span>{' '}
            <code>{DEMO_ADMIN_PASSWORD}</code>
          </p>
        </div>

        <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-identifier"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Email or demo username
            </label>
            <input
              id="admin-identifier"
              name="identifier"
              value={credentials.identifier}
              onChange={handleChange}
              autoComplete="username"
              placeholder="Email or demo username"
              required
              className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>
          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Password
            </label>
            <input
              id="admin-password"
              name="password"
              type="password"
              value={credentials.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
              className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>

          {(formError || sessionError) && (
            <p
              role="alert"
              className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
            >
              {formError || sessionError}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            Sign in to demo dashboard
          </button>
        </form>
      </div>
    </section>
  )
}

export default AdminLoginPage
