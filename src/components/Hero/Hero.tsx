
import styles from './Hero.module.css'
import heroImage from './Hero-assets/the_polygamist.png'
import searchIcon from './Hero-assets/search-icon.png'
import HeroContent from './HeroContent'

export default function Hero() {
  return (
    <header className={styles.hero}>
      <div
        className={styles.backdrop}
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      <div className={styles.shade} />

      <nav className={styles.nav}>
        <button className={styles.menuButton} aria-label="Open menu">
          <span />
          <span />
        </button>

        <a className={styles.logo} href="#">
          <span>S-</span>flix.
        </a>

        <div className={styles.actions}>
          <button className={styles.searchButton} aria-label="Search">
            <img src={searchIcon} alt="" />
          </button>

          <button className={styles.subscribe}>
            SUBSCRIBE
          </button>
        </div>
      </nav>

      <HeroContent />
    </header>
  )
}
