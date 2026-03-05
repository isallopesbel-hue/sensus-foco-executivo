import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ThemeToggle } from '@/components/ThemeToggle'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login, isLoading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || '/dashboard'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    login(email)
    setTimeout(() => navigate(from, { replace: true }), 800)
  }

  return (
    <div className="min-h-screen w-full flex bg-background">
      {/* Form Side */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 sm:px-12 lg:w-1/2 relative">
        <div className="absolute top-6 right-6 lg:left-6 lg:right-auto flex items-center gap-4 z-20">
          <div className="hidden lg:flex items-center gap-2">
            <div className="bg-primary w-8 h-8 rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">S</span>
            </div>
            <span className="font-semibold text-foreground tracking-tight">Sensus Foco</span>
          </div>
          <div className="lg:hidden">
            <div className="bg-primary w-8 h-8 rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">S</span>
            </div>
          </div>
        </div>

        <div className="absolute top-6 right-6 z-20">
          <ThemeToggle />
        </div>

        <div className="w-full max-w-sm space-y-8 animate-slide-up z-10">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Acesse sua conta
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Sua plataforma executiva de clareza cognitiva e organização estratégica.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail Profissional</Label>
              <Input
                id="email"
                type="email"
                placeholder="executiva@empresa.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 bg-background/50 focus-visible:ring-accent"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Senha</Label>
                <a
                  href="#"
                  className="text-sm font-medium text-accent hover:underline transition-all"
                >
                  Esqueceu a senha?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 bg-background/50 focus-visible:ring-accent"
              />
            </div>
            <Button
              type="submit"
              className="w-full h-12 text-base font-medium shadow-subtle hover:shadow-elevation transition-all"
              disabled={isLoading}
            >
              {isLoading ? 'Autenticando...' : 'Acessar Plataforma'}
            </Button>
          </form>
        </div>
      </div>

      {/* Hero Image Side */}
      <div className="hidden lg:block lg:w-1/2 relative bg-muted overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 mix-blend-multiply z-10 transition-colors" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent z-10" />

        <img
          src="https://img.usecurling.com/p/800/1200?q=confident%20executive%20woman"
          alt="Executive Professional"
          className="absolute inset-0 h-full w-full object-cover filter contrast-110 saturate-50"
        />

        <div className="absolute bottom-16 left-16 right-16 z-20 text-foreground dark:text-white animate-fade-in">
          <div className="border-l-2 border-accent pl-6 py-1">
            <h2 className="text-3xl font-medium tracking-tight mb-4 leading-tight">
              Liderança exige clareza.
              <br />
              Estratégia exige foco.
            </h2>
            <p className="text-lg opacity-80 font-light max-w-lg">
              Sensus Foco atua como seu parceiro silencioso para organizar pensamentos e maximizar o
              impacto das suas decisões diárias.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
