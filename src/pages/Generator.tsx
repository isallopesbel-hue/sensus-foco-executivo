import { useState } from 'react'
import { Loader2, Copy, Share2, Sparkles, Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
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

const DEFAULT_TEMPLATES: Variation[] = [
  {
    id: 't1',
    tone: 'Visão Sistêmica',
    slides: [
      { slide: 1, title: 'Foco', content: 'A ilusão do controle total em sistemas complexos.' },
      {
        slide: 2,
        title: 'Realidade',
        content: 'Microgestão pune a eficiência e desmotiva os melhores talentos.',
      },
      {
        slide: 3,
        title: 'Pivot',
        content: 'Transite de supervisor para arquiteto de contexto de forma gradual.',
      },
      {
        slide: 4,
        title: 'Impacto',
        content: 'Decisões descentralizadas geram 3x mais velocidade na base.',
      },
      { slide: 5, title: 'Ação', content: 'Qual gargalo organizacional você criou hoje?' },
    ],
  },
  {
    id: 't2',
    tone: 'Posicionamento Executivo',
    slides: [
      {
        slide: 1,
        title: 'Presença',
        content: 'Estar na sala de reunião não significa estar na mesa de decisões.',
      },
      {
        slide: 2,
        title: 'Voz',
        content: 'Opiniões desprovidas de dados financeiros são apenas ruído.',
      },
      {
        slide: 3,
        title: 'Estratégia',
        content: 'Ancore permanentemente suas falas nos KPIs centrais do negócio.',
      },
      {
        slide: 4,
        title: 'Resultado',
        content: 'A autoridade percebida cresce proporcionalmente ao impacto gerado.',
      },
      { slide: 5, title: 'Ação', content: 'Sua última contribuição foi tática ou estratégica?' },
    ],
  },
  {
    id: 't3',
    tone: 'Gestão de Crise',
    slides: [
      {
        slide: 1,
        title: 'Caos',
        content: 'Onde a equipe vê pânico, a liderança precisa enxergar variáveis.',
      },
      {
        slide: 2,
        title: 'Filtro',
        content: 'Isole imediatamente o problema real da emoção coletiva gerada.',
      },
      {
        slide: 3,
        title: 'Decisão',
        content: 'Escolha a opção menos danosa e execute com convicção absoluta.',
      },
      {
        slide: 4,
        title: 'Efeito',
        content: 'A equipe se estabiliza e se alinha pela sua previsibilidade.',
      },
      {
        slide: 5,
        title: 'Ação',
        content: 'Qual é a sua âncora emocional nos momentos de caos agudo?',
      },
    ],
  },
  {
    id: 't4',
    tone: 'Arte da Delegação',
    slides: [
      {
        slide: 1,
        title: 'Erro Comum',
        content: 'A armadilha de delegar tarefas, mas continuar retendo as decisões.',
      },
      {
        slide: 2,
        title: 'Consequência',
        content: 'Sua mesa se torna o principal funil de aprovação da empresa.',
      },
      {
        slide: 3,
        title: 'Mudança',
        content: 'Transfira o problema a ser resolvido, não apenas a execução rotineira.',
      },
      {
        slide: 4,
        title: 'Métrica',
        content: 'Mensure sucesso pelo número de perguntas operacionais que não chegam a você.',
      },
      {
        slide: 5,
        title: 'Ação',
        content: 'O que você está decidindo hoje que um gerente deveria decidir?',
      },
    ],
  },
]

export default function Generator() {
  const [theme, setTheme] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<Variation[]>(DEFAULT_TEMPLATES)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [hasGenerated, setHasGenerated] = useState(false)

  const handleGenerate = () => {
    if (!theme.trim()) return
    setIsGenerating(true)

    // Simulate AI Generation
    setTimeout(() => {
      const newVariations: Variation[] = [
        {
          id: 'v1',
          tone: 'Liderança Inspiradora',
          slides: [
            { slide: 1, title: 'Desafio', content: `Reflexões sobre: ${theme.slice(0, 30)}...` },
            {
              slide: 2,
              title: 'Contexto',
              content: 'Liderar exige coragem para questionar o status quo estabelecido.',
            },
            {
              slide: 3,
              title: 'Método',
              content: 'A pausa estratégica previne decisões irreversíveis baseadas no impulso.',
            },
            {
              slide: 4,
              title: 'Resultado',
              content: 'Redução drástica de retrabalho e ganho de confiança na equipe.',
            },
            {
              slide: 5,
              title: 'Call to Action',
              content: 'Como você mantém a clareza sob extrema pressão?',
            },
          ],
        },
        {
          id: 'v2',
          tone: 'Dados e Pragmatismo',
          slides: [
            {
              slide: 1,
              title: 'A Premissa',
              content: `Uma análise crua sobre: ${theme.slice(0, 30)}...`,
            },
            {
              slide: 2,
              title: 'O Custo',
              content: 'Equipes desalinhadas perdem até 30% da produtividade semanal útil.',
            },
            {
              slide: 3,
              title: 'A Solução',
              content: 'Estabelecemos KPIs invisíveis de alinhamento e cultura corporativa.',
            },
            {
              slide: 4,
              title: 'Alta Performance',
              content: 'Sustentabilidade executiva garantida sem sinais de burnout.',
            },
            {
              slide: 5,
              title: 'Reflexão',
              content: 'Você mede o custo do desalinhamento invisível na sua área?',
            },
          ],
        },
      ]
      setResults(newVariations)
      setHasGenerated(true)
      setIsGenerating(false)
    }, 2500)
  }

  const copyToClipboard = (variation: Variation) => {
    const text = variation.slides
      .map((s) => `[Slide ${s.slide}] ${s.title}\n${s.content}`)
      .join('\n\n')
    navigator.clipboard.writeText(text)
    setCopiedId(variation.id)
    toast({ title: 'Copiado', description: 'Conteúdo copiado para a área de transferência.' })
    setTimeout(() => setCopiedId(null), 2000)
  }

  const shareToWhatsApp = (variation: Variation) => {
    const text = `*Resumo Estratégico: ${variation.tone}*\n\n${variation.slides.map((s) => `*${s.title}:* ${s.content}`).join('\n\n')}`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-8 animate-fade-in pb-12">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-primary">
          Gerador de Narrativas
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Transforme diretrizes complexas em carrosséis claros e estruturados.
        </p>
      </div>

      <Card className="border-border/60 shadow-subtle bg-card/50 backdrop-blur-sm">
        <CardContent className="pt-6">
          <label className="text-sm font-medium mb-3 block text-foreground">
            Qual insight ou tese você deseja estruturar hoje?
          </label>
          <Textarea
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            placeholder="Ex: A diferença entre delegar a execução operacional e delegar a tomada de decisão em projetos de alto risco..."
            className="min-h-[100px] text-base resize-y bg-background"
          />
          <div className="mt-4 flex justify-end">
            <Button
              onClick={handleGenerate}
              disabled={!theme.trim() || isGenerating}
              className="h-11 px-8 shadow-subtle transition-all"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processando com IA
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" /> Gerar Narrativas
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6 pt-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-medium text-foreground">
            {hasGenerated ? 'Variações Estratégicas Geradas' : 'Templates de Inspiração'}
          </h2>
          {!hasGenerated && (
            <span className="text-xs text-muted-foreground uppercase tracking-widest">
              Exemplos
            </span>
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {results.map((variation) => (
            <Card
              key={variation.id}
              className="flex flex-col border-border/60 shadow-sm overflow-hidden bg-card"
            >
              <CardHeader className="pb-4 border-b border-border/40 bg-muted/20">
                <CardTitle className="text-lg flex justify-between items-center text-primary font-medium">
                  {variation.tone}
                  <span className="text-[11px] font-normal text-muted-foreground bg-background px-2 py-1 rounded border border-border/50">
                    Carrossel (5 slides)
                  </span>
                </CardTitle>
              </CardHeader>

              <CardContent className="p-0 bg-muted/5">
                <Carousel opts={{ align: 'start' }} className="w-full">
                  <CarouselContent className="-ml-0">
                    {variation.slides.map((slide) => (
                      <CarouselItem
                        key={slide.slide}
                        className="pl-0 basis-full sm:basis-1/2 md:basis-1/2 p-4"
                      >
                        <div className="h-full border border-border/50 rounded-xl p-5 bg-background shadow-sm flex flex-col hover:border-accent/30 transition-colors">
                          <span className="text-xs font-semibold text-accent uppercase tracking-wider mb-2 block">
                            Slide {slide.slide}
                          </span>
                          <h4 className="font-medium text-foreground mb-3">{slide.title}</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                            {slide.content}
                          </p>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <div className="flex justify-center gap-3 py-4 border-t border-border/30 bg-background/50">
                    <CarouselPrevious className="static transform-none h-9 w-9 bg-secondary hover:bg-secondary/80 border-0" />
                    <CarouselNext className="static transform-none h-9 w-9 bg-secondary hover:bg-secondary/80 border-0" />
                  </div>
                </Carousel>
              </CardContent>

              <div className="p-4 border-t border-border/40 bg-background flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1 border-border/60 hover:bg-muted/50"
                  onClick={() => copyToClipboard(variation)}
                >
                  {copiedId === variation.id ? (
                    <>
                      <Check className="mr-2 h-4 w-4 text-green-600 dark:text-green-400" /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2 h-4 w-4" /> Copiar Texto
                    </>
                  )}
                </Button>
                <Button
                  variant="secondary"
                  className="flex-1 bg-primary/5 hover:bg-primary/10 text-primary border border-primary/10"
                  onClick={() => shareToWhatsApp(variation)}
                >
                  <Share2 className="mr-2 h-4 w-4" /> Formato WhatsApp
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
