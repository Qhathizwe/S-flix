import React from 'react'
import styles from './SlideProps.module.css'

export interface SlideItem {
    id: string | number;
    src: string;
    alt: string;
}

  interface SlideProps {
  title: string;
  Slides: [SlideItem, SlideItem, SlideItem, SlideItem]
  
}

export function SlideItems ({title, Slides}:SlideProps) {
  return (
     <div className="slider-container" style={{display:'inline-flex', 
                                              backgroundColor: 'black', width:'100vw', 
                                              paddingBottom: '40px', paddingTop: '20px', flexWrap:'wrap' }}>
      <h2 style={{ fontSize: '40px',  color:'red',
                  fontFamily: 'Bebas Neue, sans-serif',
                  fontWeight: '400',fontStyle: 'normal',
                  width: '20%', textAlign: 'center' }}
                  >{title}</h2>
      
      <div 
        className="slider-grid" 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr)', 
          width:'80%' 
        }}
      >
        {Slides.map((Slide) => (
          <div key={Slide.id} className={styles['slide-item']} style={{ overflow: 'hidden', borderRadius: '8px' }}>
            <img
              src={Slide.src} 
              alt={Slide.alt} 
              style={{ width: '220px', height: '300px',  }} 
            />
          </div>
        ))}
      </div>
    </div>
  )
}               
export default SlideItems

