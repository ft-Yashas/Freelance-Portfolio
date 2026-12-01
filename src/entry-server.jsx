import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { pageFor } from './site/router'

export function render(path) {
  return renderToString(<StrictMode>{pageFor(path)}</StrictMode>)
}
