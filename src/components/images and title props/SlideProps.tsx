
import styles from './SlideProps.module.css'

export interface SlideItem {
  id: string | number
  src: string
  alt: string
}

interface SlideProps {
  title: string
  Slides: SlideItem[]
}

export function SlideItems({ title, Slides }: SlideProps) {
  return (
    <section className={styles.sliderContainer}>
      <div className={styles.sectionIntro}>
        <h2>{title}</h2>

        <span className={styles.dragHint}>
          DRAG TO NEXT <i />
        </span>
      </div>

      <div className={styles.sliderTrack}>
        {Slides.map((slide, index) => (
          <div key={slide.id} className={styles.slideItem}>
            <img
              src={slide.src}
              alt={slide.alt}
              className={styles.slideImage}
            />

            {title === 'TOP TRENDING' && (
              <span className={styles.rank}>
                {index + 1}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default SlideItems
