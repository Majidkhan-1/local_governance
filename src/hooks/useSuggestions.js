import { useContext } from 'react'
import { SuggestionContext } from '../context/SuggestionContext.js'

function useSuggestions() {
  const context = useContext(SuggestionContext)

  if (context === undefined) {
    throw new Error('useSuggestions must be used within a SuggestionProvider.')
  }

  return context
}

export default useSuggestions
