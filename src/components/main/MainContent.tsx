import American_fiction from '../../assets/movies/Latest Realease/American-fiction.jpeg'
import A_Quiet_place from '../../assets/movies/Latest Realease/A quiet place.jpg'
import jurassic_park from '../../assets/movies/Latest Realease/jurassic-park.jpg'
import the_creator from '../../assets/movies/Latest Realease/the-creater.jpg'

import moana from '../../assets/movies/Top Trending/maona.jpg'
import minions from '../../assets/movies/Top Trending/minoins.webp'
import pussIn_boots from '../../assets/movies/Top Trending/puss-in-boots.webp'
import scream from '../../assets/movies/Top Trending/scream.jpg'
import styles from './MainContent.module.css'

import {SlideItems} from '.././images and title props/SlideProps'
import type {SlideItem} from '../images and title props/SlideProps'


 function MainContent  () {
  const LR_Pics: [ SlideItem, SlideItem, SlideItem, SlideItem ] = [
      {id: 'LR1', src: American_fiction, alt: 'American-Fiction'},
      {id: 'LR2', src: A_Quiet_place, alt: 'A_Quiet_place'},
      {id: 'LR3', src: jurassic_park, alt: 'jurassic_park'},
      {id: 'LR4', src: the_creator, alt: 'the_creator'},

      ];
  
  const TT_Pics: [SlideItem, SlideItem, SlideItem, SlideItem] = [
    {id: 'TT1', src: moana, alt: 'moana'},
    {id: 'TT2', src: pussIn_boots, alt: 'pussIn_boots'},
    {id: 'TT3', src: scream, alt: 'scream'},
    {id: 'TT4', src: minions, alt: 'minions'}
  ]
  

  return (
    <>
    <div className={styles.MainContent}>
    <div className={styles.LR}>
    <SlideItems title='LATEST RELEASE' Slides={LR_Pics}/>
    </div>

    <div className={styles.TT}>
    <SlideItems  title='TOP TRENDING' Slides={TT_Pics}/>
    </div>


    </div>
  
   </>
  )
}

export default MainContent 

 { <div className={styles.MainSection}>
     <section className={styles.LR_Content}>
      <h1 className={styles.LR_Topic}>LATEST <br /> RELEASES</h1>

      <div className={styles.LR_pics}>
        <img src={American_fiction} style={{width: '220px'}}  />
        <img src={A_Quiet_place} style={{width: '220px'}}/>
        <img src={jurassic_park}  style={{width: '220px'}}/>
        <img src= {the_creator} style={{width: '220px'}}/>
      </div>
     </section>

     <section className={styles.TT_Content}>
        <h1 className={styles.TT_Topic}>TOP <br /> TRENDING</h1>

        <div className={styles.TT_pics}>
          <img src={moana} style={{width: '220px'}}/>
          <img src={minions} style={{width: '220px'}}/>
          <img src={pussIn_boots} style={{width: '220px'}}/>
          <img src={scream} style={{width: '220px'}}/>
        </div>
     </section>

     <section className={styles.SG_Content}>
          <h1 className={styles.SG_Topic}>SELECT <br />GENRE</h1>
    <div className={styles.SG_pics}>
        <h2 className={styles.genre}>ROMANTIC</h2>
        <h2 className={styles.genre}>Romentic <br /> Comedy</h2>
        <h2 className={styles.genre}>THRILLER</h2>
        <h2 className={styles.genre}>ADVENTURE</h2>
        </div>
     </section>
   </div> 
  }