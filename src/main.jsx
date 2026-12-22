import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { DemoAdminAuthProvider } from './context/DemoAdminAuthProvider.jsx'
import { SuggestionProvider } from './context/SuggestionContext.jsx'
import './index.css'
import App from './App.jsx'

const routerBasename =
  import.meta.env.BASE_URL === '/'
    ? '/'
    : import.meta.env.BASE_URL.replace(/\/$/, '')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={routerBasename}>
      <DemoAdminAuthProvider>
        <SuggestionProvider>
          <App />
        </SuggestionProvider>
      </DemoAdminAuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
