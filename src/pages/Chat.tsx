import { useState, useRef, useEffect } from 'react'
import { Send, Loader2, Volume2, ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { useAuth } from '@/lib/auth'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export default function Chat() {
  const { user } = useAuth()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Bem-vinda, ${user?.name.split(' ')[0]}. Estou pronto para auxiliar na organização das suas prioridades hoje. Sobre o que deseja refletir ou estruturar?`,
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return

    window.speechSynthesis.cancel() // Stop ongoing speech

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'pt-BR'
    utterance.rate = 1.05
    utterance.pitch = 0.95 // Slightly deeper for maturity

    const voices = window.speechSynthesis.getVoices()
    const ptVoices = voices.filter((v) => v.lang.includes('pt'))

    // Attempt to find a female sounding voice by heuristics
    const femaleVoice = ptVoices.find(
      (v) =>
        v.name.toLowerCase().includes('female') ||
        v.name.toLowerCase().includes('luciana') ||
        v.name.toLowerCase().includes('maria') ||
        v.name.toLowerCase().includes('vitoria'),
    )

    if (femaleVoice) {
      utterance.voice = femaleVoice
    } else if (ptVoices.length > 0) {
      utterance.voice = ptVoices[0]
    }

    window.speechSynthesis.speak(utterance)
  }

  const handleSend = () => {
    if (!input.trim() || isLoading) return

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input.trim() }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsLoading(true)

    // Simulate AI thinking and response
    setTimeout(() => {
      const responseText =
        'Compreendo a complexidade desse cenário. Uma abordagem estruturada seria focar primeiramente no alinhamento das expectativas antes de executar a mudança. Gostaria que eu elaborasse um plano de ação em três etapas para isso?'
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
      }
      setMessages((prev) => [...prev, aiMsg])
      setIsLoading(false)
      speak(responseText)
    }, 2000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto w-full relative">
      <div className="flex-1 overflow-y-auto pb-32 pr-4 space-y-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              'flex w-full animate-slide-up',
              msg.role === 'user' ? 'justify-end' : 'justify-start',
            )}
          >
            <div
              className={cn(
                'max-w-[85%] rounded-2xl px-6 py-4 text-[15px] leading-relaxed shadow-sm',
                msg.role === 'user'
                  ? 'bg-primary text-primary-foreground rounded-br-sm'
                  : 'bg-card border border-border rounded-bl-sm text-card-foreground',
              )}
            >
              <div className="flex items-center gap-2 mb-1 opacity-70">
                <span className="text-xs font-medium tracking-wider uppercase">
                  {msg.role === 'user' ? 'Você' : 'Sensus'}
                </span>
                {msg.role === 'assistant' && (
                  <Volume2
                    className="h-3 w-3 cursor-pointer hover:text-accent transition-colors"
                    onClick={() => speak(msg.content)}
                  />
                )}
              </div>
              <div className="whitespace-pre-wrap">{msg.content}</div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-6 py-5 shadow-sm flex items-center gap-3">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Processando com clareza...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background via-background to-transparent pt-10 pb-2">
        <div className="relative shadow-elevation rounded-xl bg-background border border-border/50 focus-within:border-accent/50 transition-colors">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Descreva a situação, decisão ou conflito..."
            className="min-h-[80px] w-full resize-none border-0 bg-transparent p-4 focus-visible:ring-0 text-base shadow-none"
            rows={2}
          />
          <div className="absolute bottom-3 right-3">
            <Button
              size="icon"
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="h-10 w-10 rounded-lg bg-primary hover:bg-primary/90 transition-all"
            >
              <Send className="h-4 w-4 text-primary-foreground ml-0.5" />
            </Button>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 text-[11px] text-muted-foreground justify-center px-4 text-center">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0 mt-0.5 opacity-70" />
          <p className="max-w-2xl">
            Aviso Legal: O Sensus Foco é uma ferramenta de suporte à clareza cognitiva e
            estratégica, baseada em inteligência artificial. Não substitui aconselhamento jurídico,
            financeiro ou psicológico profissional.
          </p>
        </div>
      </div>
    </div>
  )
}
