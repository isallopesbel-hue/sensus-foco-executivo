import { useAuth } from '@/lib/auth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function Profile() {
  const { user, logout } = useAuth()

  return (
    <div className="max-w-2xl mx-auto w-full space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Meu Perfil</h1>
        <p className="text-muted-foreground mt-2">
          Gerencie suas informações e preferências de acesso.
        </p>
      </div>

      <Card className="border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl">Informações Pessoais</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Nome Completo</Label>
            <Input id="name" defaultValue={user?.name} readOnly className="bg-muted/50" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">E-mail Corporativo</Label>
            <Input id="email" defaultValue={user?.email} readOnly className="bg-muted/50" />
          </div>
          <div className="space-y-2">
            <Label>Status de Acesso</Label>
            <div className="flex items-center gap-2 mt-1">
              <div
                className={`h-2.5 w-2.5 rounded-full ${user?.ativo ? 'bg-green-500' : 'bg-red-500'}`}
              />
              <span className="text-sm font-medium">
                {user?.ativo ? 'Ativo e Premium' : 'Acesso Pendente'}
              </span>
            </div>
          </div>

          <div className="pt-6 border-t border-border/40 flex justify-between items-center">
            <Button
              variant="outline"
              className="text-destructive hover:bg-destructive/10 hover:text-destructive border-transparent"
            >
              Solicitar Exclusão de Conta
            </Button>
            <Button variant="secondary" onClick={logout}>
              Encerrar Sessão
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
