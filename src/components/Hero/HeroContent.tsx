
import styles from './HeroContent.module.css'

import NextArrow from './Hero-assets/next-button.png'
import PrevArrow from './Hero-assets/back.png'
import PlayButton from './Hero-assets/playIcon.png'

export default function HeroContent() {
  return (
    <div className={styles.content}>
      <div className={styles.copy}>
        <h2 className={styles.presented}>
          NETFLIX ENTERTAINMENTS STUDIO'S PRESENTS
        </h2>

        <h3 className={styles.author}>Sue Nyathi</h3>

        <h1 className={styles.title}>THE POLYGAMIST</h1>

        <h3 className={styles.meta}>
          2026 <b>•</b> 1 Season 22 Episodes <b>•</b>
          Multi Language <b>•</b> Drama
        </h3>

        <p className={styles.description}>
          The Polygamist is a South African drama series with strong
          elements of a telenovela, melodrama, and romantic thriller.
          Adapted from Sue Nyathi's acclaimed novel, the TV-MA show
          explores themes of betrayal, patriarchal power, and consequence
          by following the tangled, secretive love life of a wealthy
          Johannesburg businessman.
        </p>
      </div>

      <div className={styles.playArea}>
        <button
          className={styles.playButton}
          aria-label="Play The Polygamist"
          type="button"
        >
          <img src={PlayButton} alt="" />
        </button>

        <span>STREAMING NOW</span>
      </div>

      <div className={styles.navigation}>
        <button type="button" aria-label="Previous">
          <img src={PrevArrow} alt="" />
        </button>

        <button type="button" aria-label="Next">
          <img src={NextArrow} alt="" />
        </button>
      </div>
    </div>
  )
}
