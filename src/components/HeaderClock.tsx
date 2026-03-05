import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export function HeaderClock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="text-sm font-medium text-muted-foreground tracking-wide">
      {format(time, "dd MMM yyyy '•' HH:mm", { locale: ptBR })}
    </div>
  )
}
