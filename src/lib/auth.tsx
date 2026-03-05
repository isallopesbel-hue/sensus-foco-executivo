import React, { createContext, useContext, useState, ReactNode } from 'react'

export interface User {
  id: string
  name: string
  email: string
  ativo: boolean
}

interface AuthContextType {
  user: User | null
  login: (email: string) => void
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const MOCK_USER: User = {
  id: 'usr_123',
  name: 'Diretora Executiva',
  email: 'executiva@sensusfoco.com',
  ativo: true, // Change to false to test the pending access view
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(MOCK_USER)
  const [isLoading, setIsLoading] = useState(false)

  const login = (email: string) => {
    setIsLoading(true)
    setTimeout(() => {
      setUser({ ...MOCK_USER, email })
      setIsLoading(false)
    }, 800)
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
