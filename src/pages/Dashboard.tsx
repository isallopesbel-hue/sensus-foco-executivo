import { Link } from 'react-router-dom'
import { MessageSquare, PenTool, ArrowRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useAuth } from '@/lib/auth'

export default function Dashboard() {
  const { user } = useAuth()

  // Extract first name
  const firstName = user?.name.split(' ')[0] || 'Executiva'

  return (
    <div className="max-w-5xl mx-auto w-full space-y-10 pt-4">
      <section className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-primary">
          Olá, {firstName}.
        </h1>
        <p className="text-lg text-muted-foreground">
          Hoje é um ótimo dia para liderar com clareza.
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <Link to="/chat" className="group block">
          <Card className="h-full transition-all duration-300 hover:shadow-elevation hover:border-accent/50 cursor-pointer border-border/60 bg-gradient-to-br from-card to-card/50">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary/5 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-xl group-hover:text-accent transition-colors flex items-center justify-between">
                Nova Conversa
                <ArrowRight className="h-5 w-5 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-accent" />
              </CardTitle>
              <CardDescription className="text-base pt-2">
                Inicie uma sessão de alinhamento estratégico, desabafo corporativo ou ideação com
                seu assistente focado.
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link to="/gerador" className="group block">
          <Card className="h-full transition-all duration-300 hover:shadow-elevation hover:border-accent/50 cursor-pointer border-border/60 bg-gradient-to-br from-card to-card/50">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary/5 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                <PenTool className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-xl group-hover:text-accent transition-colors flex items-center justify-between">
                Gerar Post Estratégico
                <ArrowRight className="h-5 w-5 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-accent" />
              </CardTitle>
              <CardDescription className="text-base pt-2">
                Transforme suas ideias em conteúdos estruturados para LinkedIn e pílulas para
                WhatsApp corporativo.
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </section>

      <section className="pt-8 border-t border-border/40">
        <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-4">
          Insights Recentes
        </h3>
        <div className="rounded-lg border border-border/60 bg-card p-6 text-center text-muted-foreground">
          Nenhuma análise de tendência disponível para hoje. Inicie uma nova conversa para gerar
          insights.
        </div>
      </section>
    </div>
  )
}
