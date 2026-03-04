import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useSession } from '../context/SessionContext'
import styles from './Reveal.module.css'

export default function Reveal() {
  const { sessionId } = useParams()
  const { session } = useSession()
  const [revealed, setRevealed] = useState(false)
  const [confetti, setConfetti] = useState([])

  useEffect(() => {
    setTimeout(() => {
      setRevealed(true)
      setTimeout(spawnConfetti, 900)
    }, 400)
  }, [])

  function spawnConfetti() {
    const pieces = Array.from({length:40},(_,i)=>({
      id:i, x:Math.random()*100, delay:Math.random()*2,
      color:['#E8490F','#c9952a','#8b6fa0','#3a7d6e','#5b8db8','#e8b89a'][Math.floor(Math.random()*6)],
      size:6+Math.random()*8, rotation:Math.random()*360
    }))
    setConfetti(pieces)
    setTimeout(()=>setConfetti([]), 4000)
  }

  function handleDownload() {
    const data = session.sections?.[0]?.data
    if (data) { const a=document.createElement('a'); a.href=data; a.download='colorbond-masterpiece.png'; a.click() }
    else alert('Your artwork will be downloadable in the full version!')
  }

  return (
    <div className={styles.page}>
      <Navbar />
      {confetti.map(c=>(
        <div key={c.id} className={styles.confetti} style={{left:c.x+'%',background:c.color,width:c.size,height:c.size,animationDelay:c.delay+'s',transform:`rotate(${c.rotation}deg)`}}/>
      ))}
      <div className={styles.container}>
        <div className={styles.badge}>🎉 MASTERPIECE REVEALED</div>
        <h1 className={`${styles.h1} ${revealed?styles.visible:''}`}>Together, you created this.</h1>
        <p className={`${styles.sub} ${revealed?styles.visible:''}`}>A perfect harmony of colors and creativity.</p>

        <div className={`${styles.artwork} ${revealed?styles.artworkIn:''}`}>
          <div className={styles.merged}>
            <div className={`${styles.panel} ${styles.panelLeft} ${revealed?styles.panelReveal:''}`}>
              <div className={styles.playerTag}>
                <span>👨</span> Alex's Part
              </div>
              {session.sections?.[0]?.data
                ? <img src={session.sections[0].data} alt="coloring" className={styles.panelImg}/>
                : <div className={styles.panelBg} style={{background:'rgba(230,200,180,0.3)'}}><span>Alex's coloring</span></div>
              }
            </div>
            <div className={`${styles.panel} ${styles.panelRight} ${revealed?styles.panelReveal:''}`} style={{transitionDelay:'0.2s'}}>
              <div className={styles.playerTagBr}>
                <span>👩</span> Sam's Part
              </div>
              <div className={styles.panelBg} style={{background:'linear-gradient(135deg,#fdf2d0,#d4eae5,rgba(201,149,42,0.25))'}}><span>Sam's coloring</span></div>
            </div>
          </div>
        </div>

        <div className={`${styles.actions} ${revealed?styles.visible:''}`}>
          <button className={styles.downloadBtn} onClick={handleDownload}>↓ Download</button>
          <button className={styles.shareBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            Instagram
          </button>
          <button className={styles.shareBtn}>▷ TikTok</button>
          <Link to="/create" className={styles.newBtn}>↺ Create Another Session</Link>
        </div>
      </div>

      <footer className={styles.footer}>
        <div className={styles.footerLogo}>
          <svg width="18" height="18" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="14" fill="#E8490F"/><circle cx="14" cy="14" r="7" fill="none" stroke="white" strokeWidth="2"/><circle cx="14" cy="14" r="3" fill="white"/></svg>
          ColorBond © 2026
        </div>
        <div className={styles.footerLinks}>
          <a href="#">Privacy Policy</a><a href="#">Terms of Service</a><a href="#">Community Guidelines</a><a href="#">Support</a>
        </div>
        <p className={styles.footerNote}>Your privacy matters. Sessions are encrypted and only accessible to invited collaborators.</p>
      </footer>
    </div>
  )
}
