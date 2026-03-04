import { Link } from 'react-router-dom'
import styles from './Navbar.module.css'

export default function Navbar({ sessionId, showSession = false }) {
  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="14" fill="#E8490F"/>
          <circle cx="14" cy="14" r="7" fill="none" stroke="white" strokeWidth="2"/>
          <circle cx="14" cy="14" r="3" fill="white"/>
        </svg>
        ColorBond
      </Link>
      <ul className={styles.links}>
        <li><Link to="/">Gallery</Link></li>
        <li><Link to="/">Explore</Link></li>
        {showSession ? (
          <li><Link to="/">Challenges</Link></li>
        ) : (
          <li><Link to="/">Community</Link></li>
        )}
      </ul>
      <div className={styles.right}>
        {showSession && sessionId ? (
          <span className={styles.sessionBadge}>
            <span className={styles.sessionDot} />
            ACTIVE SESSION&nbsp;&nbsp;
            <strong>{sessionId}</strong>
          </span>
        ) : (
          <>
            <Link to="/" className={styles.loginBtn}>Login</Link>
            <Link to="/create" className={styles.signupBtn}>Start Coloring</Link>
          </>
        )}
        <div className={styles.avatar} />
      </div>
    </nav>
  )
}
