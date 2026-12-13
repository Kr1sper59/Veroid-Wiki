import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import MarkdownPage from './components/MarkdownPage'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './main.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<MarkdownPage />} />
          <Route path="guides/kernel" element={<MarkdownPage />} />
          <Route path="guides/version" element={<MarkdownPage />} />
          <Route path="guides/plugins" element={<MarkdownPage />} />
          <Route path="guides/sftp" element={<MarkdownPage />} />
          <Route path="guides/domain" element={<MarkdownPage />} />
          <Route path="guides/spark" element={<MarkdownPage />} />
          <Route path="guides/server.properties" element={<MarkdownPage />} />
          <Route path="guides/proxy" element={<MarkdownPage />} />
          <Route path="community" element={<MarkdownPage />} />
          <Route path="community/discord" element={<MarkdownPage />} />
          <Route path="community/gradient" element={<MarkdownPage />} />
          <Route path="community/plasmo-voice" element={<MarkdownPage />} />
          <Route path="community/optimization" element={<MarkdownPage />} />
          <Route path="community/zapret" element={<MarkdownPage />} />
          <Route path="guides/voicechat" element={<MarkdownPage />} />
          <Route path="guides/mods" element={<MarkdownPage />} />
          <Route path="guides/terms" element={<MarkdownPage />} />
          <Route path="guides/panel" element={<MarkdownPage />} />
          <Route path="guides/backups" element={<MarkdownPage />} />
          <Route path="guides/worlds" element={<MarkdownPage />} />
          <Route path="guides/permissions" element={<MarkdownPage />} />
          <Route path="guides/resourcepack" element={<MarkdownPage />} />
          <Route path="guides/faq" element={<MarkdownPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
