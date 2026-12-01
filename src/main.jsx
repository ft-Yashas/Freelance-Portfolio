import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { pageFor } from './site/router'

const root = document.getElementById('root')
const app = <StrictMode>{pageFor(window.location.pathname)}</StrictMode>

// Prerendered pages already contain the markup, so attach to it; otherwise (dev server) render from scratch.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
