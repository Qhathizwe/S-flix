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

