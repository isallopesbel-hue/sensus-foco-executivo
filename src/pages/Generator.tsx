import { useState } from 'react'
import { Loader2, Copy, Share2, Sparkles, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from '@/hooks/use-toast'

interface SlideContent {
  slide: number
  title: string
  content: string
}

interface Variation {
  id: string
  tone: string
  slides: SlideContent[]
}

export default function Generator() {
  const [theme, setTheme] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<Variation[] | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleGenerate = () => {
    if (!theme.trim()) return
    setIsGenerating(true)

    // Mock API response
    setTimeout(() => {
      const mockVariations: Variation[] = [
        {
          id: 'v1',
          tone: 'Liderança Inspiradora',
          slides: [
            {
              slide: 1,
              title: 'Gancho',
              content: 'A maior falácia sobre liderança que enfrentei este ano.',
            },
            {
              slide: 2,
              title: 'Contexto',
              content:
                'Liderar não é ter todas as respostas, é fazer as perguntas certas em momentos de crise.',
            },
            {
              slide: 3,
              title: 'Método',
              content:
                'Implementei o "Silêncio Estratégico": 5 minutos de pausa antes de decisões irreversíveis.',
            },
            {
              slide: 4,
              title: 'Resultado',
              content: 'Redução de 40% em retrabalho na equipe diretiva.',
            },
            {
              slide: 5,
              title: 'Call to Action',
              content: 'Qual é o seu mecanismo para manter a clareza sob pressão?',
            },
          ],
        },
        {
          id: 'v2',
          tone: 'Dados e Pragmatismo',
          slides: [
            {
              slide: 1,
              title: 'Gancho',
              content: 'Decisões baseadas em intuição custam caro. Aqui está o dado.',
            },
            {
              slide: 2,
              title: 'Contexto',
              content:
                'Análises mostram que equipes desalinhadas perdem 30% da produtividade semanal.',
            },
            {
              slide: 3,
              title: 'Método',
              content:
                'Estabelecemos KPIs invisíveis: métricas de bem-estar atreladas à performance de entrega.',
            },
            {
              slide: 4,
              title: 'Resultado',
              content: 'Alta performance sustentável, sem burnout executivo.',
            },
            {
              slide: 5,
              title: 'Call to Action',
              content: 'Como você mede o alinhamento invisível da sua equipe?',
            },
          ],
        },
      ]
      setResults(mockVariations)
      setIsGenerating(false)
    }, 2500)
  }

  const copyToClipboard = (variation: Variation) => {
    const text = variation.slides
      .map((s) => `[Slide ${s.slide}] ${s.title}\n${s.content}`)
      .join('\n\n')
    navigator.clipboard.writeText(text)
    setCopiedId(variation.id)
    toast({
      title: 'Copiado para a área de transferência',
      description: 'O conteúdo está pronto para ser colado.',
    })
    setTimeout(() => setCopiedId(null), 2000)
  }

  const shareToWhatsApp = (variation: Variation) => {
    const text = `*Resumo Estratégico: ${variation.tone}*\n\n${variation.slides.map((s) => `*${s.title}:* ${s.content}`).join('\n\n')}`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <div className="max-w-5xl mx-auto w-full space-y-8 animate-fade-in pb-12">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Gerador de Conteúdo</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Transforme diretrizes complexas em narrativas claras para o LinkedIn e WhatsApp.
        </p>
      </div>

      <Card className="border-border shadow-sm">
        <CardContent className="pt-6">
          <label className="text-sm font-medium mb-3 block">
            Qual é o tema central ou insight que deseja estruturar?
          </label>
          <Textarea
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            placeholder="Ex: A importância de delegar decisões críticas e não apenas tarefas operacionais..."
            className="min-h-[120px] text-base resize-y"
          />
          <div className="mt-4 flex justify-end">
            <Button
              onClick={handleGenerate}
              disabled={!theme.trim() || isGenerating}
              className="h-11 px-8"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processando
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" /> Gerar Variações
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {results && (
        <div className="space-y-6 animate-slide-up">
          <h2 className="text-xl font-medium pt-4">Variações Estratégicas</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {results.map((variation) => (
              <Card key={variation.id} className="flex flex-col border-border/60 shadow-sm">
                <CardHeader className="pb-4 border-b border-border/40 bg-muted/30">
                  <CardTitle className="text-lg flex justify-between items-center text-primary">
                    {variation.tone}
                    <span className="text-xs font-normal text-muted-foreground bg-background px-2 py-1 rounded-md border">
                      Formato: Carrossel (5 slides)
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 flex-1 text-sm space-y-5">
                  {variation.slides.map((slide) => (
                    <div key={slide.slide} className="relative pl-4 border-l-2 border-accent/30">
                      <span className="font-semibold text-foreground block mb-1">
                        Slide {slide.slide}: {slide.title}
                      </span>
                      <p className="text-muted-foreground leading-relaxed">{slide.content}</p>
                    </div>
                  ))}
                </CardContent>
                <div className="p-4 border-t border-border/40 bg-muted/10 flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => copyToClipboard(variation)}
                  >
                    {copiedId === variation.id ? (
                      <>
                        <Check className="mr-2 h-4 w-4 text-green-600" /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="mr-2 h-4 w-4" /> Copiar Texto
                      </>
                    )}
                  </Button>
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => shareToWhatsApp(variation)}
                  >
                    <Share2 className="mr-2 h-4 w-4" /> Adaptar WhatsApp
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
