import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useSession } from '../context/SessionContext'
import styles from './CreateSession.module.css'

const ARTWORKS = [
  { id: 'pirate', name: 'Pirate Adventure', tag: 'Adventure', color: '#fde8d8' },
  { id: 'mandala', name: 'Sacred Mandala', tag: 'Zen', color: '#ede8f5' },
  { id: 'deer', name: 'Forest Spirit', tag: 'Nature', color: '#e5f5f0' },
  { id: 'landscape', name: 'Rolling Hills', tag: 'Landscape', color: '#e8f0fb' },
]

function generateId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  return 'COLOR-' + Array.from({length:4}, () => chars[Math.floor(Math.random()*chars.length)]).join('')
}

export default function CreateSession() {
  const navigate = useNavigate()
  const { updateSession } = useSession()
  const [selectedArt, setSelectedArt] = useState('pirate')
  const [participants, setParticipants] = useState(4)
  const [timer, setTimer] = useState(5)
  const [copied, setCopied] = useState(false)

  const sessionUrl = 'colorbond.io/s/paint-party-442'
  const sectionColors = ['#fde8d8','#d4eae5','#e8d8f0','#d8e8f5','#fdf2d0','#f5d8d8']
  const cols = participants <= 2 ? 2 : 2

  function handleCreate() {
    const id = generateId()
    updateSession({ id, artwork: selectedArt, participants, timer, isHost: true, assignedSection: 0, totalSections: participants, joinedPlayers: [{ name: 'You (Host)', isYou: true }] })
    navigate('/waiting/' + id)
  }

  function handleCopy() {
    navigator.clipboard?.writeText('https://' + sessionUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Create Your Session</h1>
          <p>Collaborate on a masterpiece in real-time.</p>
        </div>
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardIcon}>⊞</span>
              <h2>Choose Your Canvas</h2>
              <button className={styles.seeLibrary}>See Library</button>
            </div>
            <div className={styles.artGrid}>
              {ARTWORKS.map(a => (
                <button key={a.id} className={`${styles.artItem} ${selectedArt === a.id ? styles.artSelected : ''}`} onClick={() => setSelectedArt(a.id)}>
                  <div className={styles.artThumb} style={{background: a.color}}>
                    {a.id === 'pirate' ? <img src="/pirate.jpg" alt="Pirate" style={{width:'100%',height:'100%',objectFit:'cover'}}/> : <span className={styles.artInitial}>{a.tag}</span>}
                  </div>
                  {selectedArt === a.id && <div className={styles.artCheck}>✓</div>}
                </button>
              ))}
            </div>
            <div className={styles.controls}>
              <div className={styles.controlGroup}>
                <div className={styles.controlLabel}><span>👥</span> PARTICIPANTS</div>
                <div className={styles.counter}>
                  <button className={styles.counterBtn} onClick={() => setParticipants(p => Math.max(2, p-1))}>−</button>
                  <div className={styles.counterVal}><strong>{participants}</strong><span>ARTISTS</span></div>
                  <button className={styles.counterBtn} onClick={() => setParticipants(p => Math.min(6, p+1))}>+</button>
                </div>
              </div>
              <div className={styles.controlGroup}>
                <div className={styles.controlLabel}><span>⏱</span> TIMER</div>
                <div className={styles.timerGroup}>
                  {[5, 10].map(t => (
                    <button key={t} className={`${styles.timerBtn} ${timer === t ? styles.timerSelected : ''}`} onClick={() => setTimer(t)}>{t} MIN</button>
                  ))}
                </div>
              </div>
            </div>
            <button className={styles.createBtn} onClick={handleCreate}>Create Session 🚀</button>
          </div>

          <div className={styles.rightPanels}>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardIcon}>⊟</span>
                <h2>Artwork Layout</h2>
              </div>
              <div className={styles.layoutGrid} style={{gridTemplateColumns: `repeat(${cols}, 1fr)`}}>
                {Array.from({length: participants}).map((_, i) => (
                  <div key={i} className={styles.layoutSection} style={{background: sectionColors[i % sectionColors.length]}}>Section {i+1}</div>
                ))}
              </div>
              <p className={styles.layoutNote}>ℹ️ Each person will receive one random section to color.</p>
            </div>

            <div className={styles.card} style={{display:'flex',alignItems:'center',gap:'1rem',flexWrap:'wrap'}}>
              <div style={{width:48,height:48,borderRadius:12,background:'linear-gradient(135deg,#fde8d8,#E8490F)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.4rem',flexShrink:0}}>🎨</div>
              <div style={{flex:1,minWidth:0}}>
                <p className={styles.inviteTitle}>INVITE ARTISTS</p>
                <p className={styles.inviteUrl}>{sessionUrl}</p>
              </div>
              <div style={{display:'flex',gap:'0.5rem'}}>
                <button className={styles.copyBtn} onClick={handleCopy}>🔗 {copied ? 'Copied!' : 'Copy Link'}</button>
                <button className={styles.shareBtn}>⤴</button>
              </div>
            </div>

            <div className={styles.trustBadges}>
              <span>🔒 NO SIGNUPS</span>
              <span style={{opacity:0.3}}>·</span>
              <span>✕ NO SAVED DATA</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
