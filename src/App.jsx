import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import CreateSession from './pages/CreateSession'
import WaitingRoom from './pages/WaitingRoom'
import ColoringEditor from './pages/ColoringEditor'
import Reveal from './pages/Reveal'
import { SessionProvider } from './context/SessionContext'

export default function App() {
  return (
    <SessionProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/create" element={<CreateSession />} />
          <Route path="/waiting/:sessionId" element={<WaitingRoom />} />
          <Route path="/color/:sessionId" element={<ColoringEditor />} />
          <Route path="/reveal/:sessionId" element={<Reveal />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </SessionProvider>
  )
}
