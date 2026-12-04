import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Layout from './components/Layout.jsx'
import './styles.css'

// Each page's entry (src/pages/*.jsx) calls this with its own content.
export default function mount(content, { top } = {}) {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Layout top={top}>{content}</Layout>
    </StrictMode>
  )
}
