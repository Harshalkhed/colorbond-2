import { createContext, useContext, useState } from 'react'

const SessionContext = createContext(null)

export function SessionProvider({ children }) {
  const [session, setSession] = useState({
    id: null,
    artwork: null,
    participants: 4,
    timer: 5,
    assignedSection: null,
    totalSections: 4,
    playerName: 'You',
    isHost: false,
    joinedPlayers: [],
    sections: [], // colored sections from all players
  })

  const updateSession = (updates) =>
    setSession(prev => ({ ...prev, ...updates }))

  return (
    <SessionContext.Provider value={{ session, updateSession }}>
      {children}
    </SessionContext.Provider>
  )
}

export function useSession() {
  return useContext(SessionContext)
}
