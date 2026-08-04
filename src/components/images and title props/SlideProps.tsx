import styles from './SlideProps.module.css'

export interface SlideItem {
  id: string | number;
  src: string;
  alt: string;
}

interface SlideProps {
  title: string;
  Slides: [SlideItem, SlideItem, SlideItem, SlideItem];
}

export function SlideItems({ title, Slides }: SlideProps) {
  return (
    <div className={styles['slider-container']}>
      <h2 className={styles['slider-title']}>{title}</h2>

      <div className={styles['slider-track']}>
        {Slides.map((Slide) => (
          <div key={Slide.id} className={styles['slide-item']}>
            <img src={Slide.src} alt={Slide.alt} className={styles['slide-img']} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default SlideItems;