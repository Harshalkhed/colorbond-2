import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useSession } from '../context/SessionContext'
import styles from './WaitingRoom.module.css'

const MOCK_PLAYERS = [
  { name: 'You (Host)', isYou: true, avatar: '👩' },
  { name: 'Alex', isYou: false, avatar: '👨' },
]

export default function WaitingRoom() {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const { session, updateSession } = useSession()
  const maxPlayers = session.participants || 4
  const [joined, setJoined] = useState(MOCK_PLAYERS)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const names = ['Sam', 'Jordan']
    const avatars = ['🧑', '👩']
    let i = 0
    const interval = setInterval(() => {
      setJoined(prev => {
        if (i < names.length && prev.length < maxPlayers) {
          const next = [...prev, { name: names[i], isYou: false, avatar: avatars[i] }]
          i++
          return next
        }
        clearInterval(interval)
        return prev
      })
    }, 2500)
    return () => clearInterval(interval)
  }, [maxPlayers])

  function handleStart() {
    // split the artwork into N vertical sections and store in session
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      const W = 520, H = 700
      canvas.width = W; canvas.height = H
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, W, H)
      const total = joined.length || 1
      const sectionWidth = Math.round(W / total)
      const sections = []
      for (let i = 0; i < total; i++) {
        const srcX = i * sectionWidth
        const sub = document.createElement('canvas')
        sub.width = sectionWidth; sub.height = H
        const sctx = sub.getContext('2d')
        // extract only this section from the full image
        sctx.drawImage(canvas, srcX, 0, sectionWidth, H, 0, 0, sectionWidth, H)
        sections.push({ index: i, data: sub.toDataURL() })
      }
      updateSession({ joinedPlayers: joined, sections, totalSections: total, assignedSection: 0 })
      navigate('/color/' + sessionId)
    }
    img.onerror = () => {
      // fallback: update without pre-split sections
      updateSession({ joinedPlayers: joined })
      navigate('/color/' + sessionId)
    }
    img.src = '/pirate.jpg'
  }

  function handleCopy() {
    navigator.clipboard?.writeText('https://colorbond.io/s/' + sessionId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const progress = (joined.length / maxPlayers) * 100

  return (
    <div className={styles.page}>
      <Navbar showSession sessionId={sessionId} />
      <div className={styles.blob1} /><div className={styles.blob2} />
      <div className={styles.container}>
        <div className={styles.roomTag}>WAITING ROOM: STARRY BLOOMS</div>
        <h1>Waiting for everyone<br/>to join…</h1>
        <p className={styles.sub}>Each of you will receive one random section.</p>

        <div className={styles.playerGrid}>
          {Array.from({ length: maxPlayers }).map((_, i) => {
            const player = joined[i]
            return (
              <div key={i} className={`${styles.playerSlot} ${player ? styles.playerFilled : styles.playerEmpty}`}>
                {player ? (
                  <>
                    <div className={`${styles.playerAvatar} ${player.isYou ? styles.avatarHost : ''}`}>{player.avatar}</div>
                    <span className={styles.playerName}>{player.name}</span>
                    {player.isYou && <span className={styles.hostBadge}>Host</span>}
                  </>
                ) : (
                  <>
                    <div className={styles.playerAvatarEmpty}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="8" r="4" stroke="#bbb" strokeWidth="1.5"/>
                        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#bbb" strokeWidth="1.5" strokeLinecap="round"/>
                        <line x1="12" y1="13" x2="12" y2="17" stroke="#bbb" strokeWidth="1.5"/>
                        <line x1="10" y1="15" x2="14" y2="15" stroke="#bbb" strokeWidth="1.5"/>
                      </svg>
                    </div>
                    <span className={styles.waitingLabel}>WAITING…</span>
                  </>
                )}
              </div>
            )
          })}
        </div>

        <div className={styles.progressCard}>
          <div className={styles.progressHeader}>
            <span>Connection Progress</span>
            <span className={styles.progressCount}>{joined.length} / {maxPlayers} Joined</span>
          </div>
          <div className={styles.progressBar}><div className={styles.progressFill} style={{width: progress + '%'}} /></div>
          <p className={styles.progressSub}>
            {joined.length < maxPlayers
              ? `The canvas will unlock once ${maxPlayers - joined.length} more creative soul${maxPlayers - joined.length !== 1 ? 's' : ''} arrive.`
              : 'Everyone is here! Ready to start.'}
          </p>
        </div>

        <div className={styles.actions}>
          <button className={styles.inviteBtn} onClick={handleCopy}>⤴ {copied ? 'Link Copied!' : 'Invite Friends'}</button>
          <button className={`${styles.startBtn} ${joined.length < 2 ? styles.startDisabled : ''}`} onClick={handleStart} disabled={joined.length < 2}>
            {joined.length < 2 ? '🔒' : '▶'} Start Coloring
          </button>
        </div>
      </div>

      <div className={styles.footerBar}>
        <div style={{display:'flex',gap:'-4px'}}>
          {joined.slice(0,2).map((p,i) => <span key={i} style={{marginRight:'2px'}}>{p.avatar}</span>)}
        </div>
        <span className={styles.footerSession}>Shared session: <strong>Starry Blooms Collaborative</strong></span>
        <span className={styles.roomCode}>ROOM CODE: <strong>{sessionId}</strong></span>
      </div>
    </div>
  )
}
