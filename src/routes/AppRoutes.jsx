import { Link, Navigate, Route, Routes } from 'react-router-dom'
import HomePage from '../pages/HomePage.jsx'
import SubmitSuggestionPage from '../pages/SubmitSuggestionPage.jsx'
import SuggestionsPage from '../pages/SuggestionsPage.jsx'
import SuggestionDetailsPage from '../pages/SuggestionDetailsPage.jsx'
import AdminDashboardPage from '../pages/AdminDashboardPage.jsx'
import AdminLoginPage from '../pages/AdminLoginPage.jsx'
import useDemoAdminAuth from '../hooks/useDemoAdminAuth.js'

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">
        Page not found
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">
        We couldn’t find that page.
      </h1>
      <p className="mt-4 text-slate-600">
        The address may be incorrect, or the page may have moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        Return home
      </Link>
    </section>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/submit" element={<SubmitSuggestionPage />} />
      <Route path="/suggestions" element={<SuggestionsPage />} />
      <Route path="/suggestions/:id" element={<SuggestionDetailsPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin" element={<ProtectedAdminRoute />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

function ProtectedAdminRoute() {
  const { isAuthenticated } = useDemoAdminAuth()

  return isAuthenticated ? (
    <AdminDashboardPage />
  ) : (
    <Navigate to="/admin/login" replace />
  )
}

export default AppRoutes
