
import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const AIPresenter = lazy(() => import('./components/AIPresenter'))
const GlobePreview = lazy(() => import('./components/GlobePreview'))

const params = new URLSearchParams(window.location.search)

const isPresenterPreview = params.has('presenter-preview')
const isGlobePreview = params.has('globe-preview')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isPresenterPreview ? (
      <Suspense fallback={<div>Loading AI Presenter...</div>}>
        <AIPresenter />
      </Suspense>
    ) : isGlobePreview ? (
      <Suspense fallback={<div>Loading Earth Globe...</div>}>
        <GlobePreview />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
)
