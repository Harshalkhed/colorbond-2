import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import styles from './Landing.module.css'

const artworks = [
  { id: 'pirate', name: 'Pirate Adventure', tag: 'Adventure' },
  { id: 'forest', name: 'Whispering Forest', tag: 'Nature' },
  { id: 'hearts', name: 'Starry Blooms', tag: 'Romance' },
  { id: 'mandala', name: 'Sacred Mandala', tag: 'Zen' },
]

export default function Landing() {
  return (
    <div className={styles.page}>
      <Navbar />

      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>💗 For Friends &amp; Couples</span>
          <h1>Color Your Part.<br /><em>Create Something Together.</em></h1>
          <p>Each of you colors one section. Together, it becomes one memory.</p>
          <div className={styles.heroActions}>
            <Link to="/create" className={styles.btnPrimary}>Start a Session</Link>
            <a href="#how" className={styles.btnGhost}>See How It Works</a>
          </div>
          <p className={styles.heroNote}>✦ No signup · No account · Sessions auto-delete</p>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.visualCard}>
            <div className={styles.syncLabel}>
              <div className={styles.avatarSm} />
              <span>Syncing brush strokes…</span>
            </div>
            <div className={styles.splitPanels}>
              <div className={styles.panel}>
                <span className={styles.panelTag}>You</span>
                <svg viewBox="0 0 120 180" width="100%" fill="none">
                  <path d="M60 20 C40 20 25 40 25 60 C25 80 40 95 60 100 C80 95 95 80 95 60 C95 40 80 20 60 20Z" fill="rgba(232,73,15,0.2)" stroke="#E8490F" strokeWidth="2"/>
                  <path d="M40 100 C40 130 55 155 60 160 C65 155 80 130 80 100" fill="rgba(232,73,15,0.1)" stroke="#E8490F" strokeWidth="2"/>
                  <path d="M25 90 C15 100 15 115 25 120" stroke="#E8490F" strokeWidth="2" fill="none"/>
                  <path d="M95 90 C105 100 105 115 95 120" stroke="#E8490F" strokeWidth="2" fill="none"/>
                </svg>
              </div>
              <div className={styles.panelBlurred}>
                <span className={styles.panelTagGray}>Partner</span>
                <svg viewBox="0 0 120 180" width="100%" fill="none">
                  <path d="M60 20 C40 20 25 40 25 60 C25 80 40 95 60 100 C80 95 95 80 95 60 C95 40 80 20 60 20Z" fill="rgba(200,150,100,0.15)" stroke="#ccc" strokeWidth="2"/>
                  <path d="M40 100 C40 130 55 155 60 160 C65 155 80 130 80 100" fill="none" stroke="#ccc" strokeWidth="2"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.features} id="how">
        <div className={styles.feature}>
          <div className={styles.featureIcon} style={{background:'#ede8f5'}}>🎨</div>
          <h3>Individual Canvas</h3>
          <p>Each person gets their own dedicated section of the master artwork to color in their unique style.</p>
        </div>
        <div className={styles.feature}>
          <div className={styles.featureIcon} style={{background:'#e5f5f0'}}>👥</div>
          <h3>Real-time Connection</h3>
          <p>Watch as your partner colors in real-time. It's like sitting side-by-side, no matter the distance.</p>
        </div>
        <div className={styles.feature}>
          <div className={styles.featureIcon} style={{background:'#fde8d8'}}>🎉</div>
          <h3>The Grand Reveal</h3>
          <p>Once all sides are finished, watch the pieces merge into a singular, beautiful masterpiece of your bond.</p>
        </div>
      </section>

      <section className={styles.artworks}>
        <span className={styles.sectionTag}>Art Collection</span>
        <h2>Choose Your <em>Canvas</em></h2>
        <p className={styles.sectionSub}>Hand-picked line art designed for collaborative coloring.</p>
        <div className={styles.artGrid}>
          {artworks.map(a => (
            <Link to="/create" key={a.id} className={styles.artCard}>
              <div className={styles.artThumb}>
                {a.id === 'pirate'
                  ? <img src="/pirate.jpg" alt="Pirate" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                  : <div className={styles.artPlaceholder}><span>{a.tag}</span></div>
                }
              </div>
              <div className={styles.artInfo}>
                <span className={styles.artTag}>{a.tag}</span>
                <p className={styles.artName}>{a.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <h2>Ready to create <em>together?</em></h2>
        <p>No signup needed. Share a link and start coloring in seconds.</p>
        <Link to="/create" className={styles.btnPrimary}>Create a Session →</Link>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerLogo}>
          <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="14" fill="#E8490F"/>
            <circle cx="14" cy="14" r="7" fill="none" stroke="white" strokeWidth="2"/>
            <circle cx="14" cy="14" r="3" fill="white"/>
          </svg>
          ColorBond © 2026
        </div>
        <div className={styles.footerLinks}>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Art</a>
          <a href="#">Contact Support</a>
        </div>
        <p className={styles.footerSub}>Designed for memories that color your world.</p>
      </footer>
    </div>
  )
}
