import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import NoyzHero from '@/components/noyz-hero'

const root = document.getElementById('forge-hero')

if (root) {
  createRoot(root).render(
    <StrictMode>
      <NoyzHero />
    </StrictMode>
  )
}
