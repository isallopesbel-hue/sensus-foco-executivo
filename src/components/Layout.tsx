import { Outlet, Link, Navigate, useLocation } from 'react-router-dom'
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { AppSidebar } from './AppSidebar'
import { HeaderClock } from './HeaderClock'
import { ThemeToggle } from './ThemeToggle'
import { useAuth } from '@/lib/auth'

export default function Layout() {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (!user.ativo && location.pathname !== '/acesso-pendente') {
    return <Navigate to="/acesso-pendente" replace />
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background text-foreground selection:bg-accent/20">
        <AppSidebar />
        <main className="flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border/40 bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="-ml-2 hover:bg-secondary rounded-md" />
              <Link to="/dashboard" className="flex items-center gap-2">
                <span className="font-semibold text-lg tracking-tight text-foreground">
                  Sensus Foco
                </span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <HeaderClock />
              <ThemeToggle />
            </div>
          </header>

          <div className="flex-1 flex flex-col p-6 lg:p-10 animate-fade-in overflow-y-auto">
            <Outlet />
          </div>

          <footer className="mt-auto border-t border-border/40 py-6 px-6 text-center text-sm text-muted-foreground flex flex-col md:flex-row justify-between items-center gap-4 bg-muted/10">
            <p>© 2026 Sensus Foco — Excelência Estratégica</p>
            <div className="flex gap-4">
              <Link
                to="/politica-de-privacidade"
                className="hover:text-foreground transition-colors"
              >
                Política de Privacidade
              </Link>
              <Link to="/termos-de-uso" className="hover:text-foreground transition-colors">
                Termos de Uso
              </Link>
            </div>
          </footer>
        </main>
      </div>
    </SidebarProvider>
  )
}
