import { useAuth } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Lock } from 'lucide-react'

export default function PendingAccess() {
  const { logout } = useAuth()

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-lg text-center animate-slide-up">
        <CardHeader className="pb-6">
          <div className="mx-auto w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-6">
            <Lock className="h-8 w-8 text-muted-foreground" />
          </div>
          <CardTitle className="text-2xl font-semibold">Acesso Restrito</CardTitle>
          <CardDescription className="text-base mt-2">
            Sua conta encontra-se inativa ou pendente de aprovação.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground">
            O Sensus Foco opera em um modelo exclusivo de acesso individual. Para regularizar seu
            status e acessar a plataforma, por favor, conclua as instruções de pagamento enviadas ao
            seu e-mail corporativo ou contate o suporte.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button variant="outline" onClick={logout} className="h-12 px-8">
              Sair
            </Button>
            <Button className="h-12 px-8 bg-accent text-accent-foreground hover:bg-accent/90">
              Contatar Suporte
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
