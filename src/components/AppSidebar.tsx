import { Link, useLocation } from 'react-router-dom'
import { Home, MessageSquare, PenTool, User, History, LogOut } from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar'
import { useAuth } from '@/lib/auth'

const navigation = [
  { name: 'Início', href: '/dashboard', icon: Home },
  { name: 'Nova Conversa', href: '/chat', icon: MessageSquare },
  { name: 'Gerador de Conteúdo', href: '/gerador', icon: PenTool },
  { name: 'Meu Perfil', href: '/perfil', icon: User },
]

const historyMock = [
  { id: 1, title: 'Estratégia Trimestral', date: '03 Mar' },
  { id: 2, title: 'Preparação Reunião Conselho', date: '01 Mar' },
  { id: 3, title: 'Alinhamento de Equipe', date: '28 Fev' },
]

export function AppSidebar() {
  const location = useLocation()
  const { logout } = useAuth()

  return (
    <Sidebar variant="inset">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider mt-4 mb-2">
            Navegação
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigation.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.href}
                    tooltip={item.name}
                  >
                    <Link to={item.href}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-6">
          <SidebarGroupLabel className="text-xs uppercase tracking-wider mb-2 flex items-center gap-2">
            <History className="h-3 w-3" />
            Histórico
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {historyMock.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton asChild variant="ghost" className="text-muted-foreground">
                    <Link to={`/chat?id=${item.id}`}>
                      <span className="truncate">{item.title}</span>
                      <span className="ml-auto text-[10px] opacity-60">{item.date}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={logout}
              className="text-muted-foreground hover:text-foreground"
            >
              <LogOut className="h-4 w-4" />
              <span>Sair da conta</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
