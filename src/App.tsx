import Hero from './components/Hero/Hero'
import Footer from './components/footer/Footer'
import MainContent from './components/main/MainContent'
import styles from './App.module.css'

const genres = [
  { name: 'ROMANTIC', className: 'romantic' },
  { name: 'THRILLER', className: 'thriller' },
  { name: 'COMEDY', className: 'comedy' },
  { name: 'ADVENTURE', className: 'adventure' },
]

export default function App() {
  return (
    <div className={styles.appContainer}>
      <Hero />
      <MainContent />
      <section className={styles.genreSection}>
        <div className={styles.sectionIntro}>
          <h2>SELECT<br />GENRE</h2>
          <span className={styles.dragHint}>DRAG TO NEXT <i /></span>
        </div>
        <div className={styles.genreTrack}>
          {genres.map((genre) => (
            <button key={genre.name} className={`${styles.genreCard} ${styles[genre.className]}`}>
              {genre.name}
            </button>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  )
}
