import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ThemeProvider } from '@/components/ThemeProvider'

import { AuthProvider } from '@/lib/auth'
import Layout from '@/components/Layout'

// Pages
import Login from '@/pages/auth/Login'
import Dashboard from '@/pages/Dashboard'
import Chat from '@/pages/Chat'
import Generator from '@/pages/Generator'
import Profile from '@/pages/Profile'
import PendingAccess from '@/pages/PendingAccess'
import Privacy from '@/pages/Privacy'
import Terms from '@/pages/Terms'
import NotFound from '@/pages/NotFound'

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
    <BrowserRouter future={{ v7_startTransition: false, v7_relativeSplatPath: false }}>
      <AuthProvider>
        <TooltipProvider delayDuration={300}>
          <Toaster />
          <Sonner />
          <Routes>
            {/* Public Auth Routes */}
            <Route path="/login" element={<Login />} />

            {/* Protected Routes */}
            <Route element={<Layout />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/gerador" element={<Generator />} />
              <Route path="/perfil" element={<Profile />} />
              <Route path="/acesso-pendente" element={<PendingAccess />} />
              <Route path="/politica-de-privacidade" element={<Privacy />} />
              <Route path="/termos-de-uso" element={<Terms />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </TooltipProvider>
      </AuthProvider>
    </BrowserRouter>
  </ThemeProvider>
)

export default App
