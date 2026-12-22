import Navbar from './components/common/Navbar.jsx'
import useSuggestions from './hooks/useSuggestions.js'
import AppRoutes from './routes/AppRoutes.jsx'

function App() {
  const { error } = useSuggestions()

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      {error && (
        <div
          role="alert"
          className="border-b border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm text-amber-950"
        >
          Suggestion data could not be loaded or saved: {error}
        </div>
      )}
      <main className="flex-1">
        <AppRoutes />
      </main>
    </div>
  )
}

export default App
