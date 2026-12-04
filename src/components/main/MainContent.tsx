import AmericanFiction from '../../assets/movies/Latest Realease/American-fiction.jpeg'
import QuietPlace from '../../assets/movies/Latest Realease/A quiet place.jpg'
import JurassicPark from '../../assets/movies/Latest Realease/jurassic-park.jpg'
import MissionImpossible from '../../assets/movies/Latest Realease/Mission_Impossible.jpg'
import Moana from '../../assets/movies/Top Trending/maona.jpg'
import Minions from '../../assets/movies/Top Trending/minoins.webp'
import PussInBoots from '../../assets/movies/Top Trending/puss-in-boots.webp'
import Scream from '../../assets/movies/Top Trending/scream.jpg'
import { SlideItems } from '../images and title props/SlideProps'
import type { SlideItem } from '../images and title props/SlideProps'

export default function MainContent() {
  const latest: SlideItem[] = [
    { id: 'latest-1', src: MissionImpossible, alt: 'Mission Impossible' },
    { id: 'latest-2', src: QuietPlace, alt: 'A Quiet Place' },
    { id: 'latest-3', src: AmericanFiction, alt: 'American Fiction' },
    { id: 'latest-4', src: JurassicPark, alt: 'Jurassic Park' },
  ]
  const trending: SlideItem[] = [
    { id: 'trend-1', src: PussInBoots, alt: 'Puss in Boots' },
    { id: 'trend-2', src: Scream, alt: 'Scream' },
    { id: 'trend-3', src: Minions, alt: 'Minions' },
    { id: 'trend-4', src: Moana, alt: 'Moana' },
  ]

  return (
    <main>
      <SlideItems title="LATEST RELEASE" Slides={latest} />
      <SlideItems title="TOP TRENDING" Slides={trending} />
    </main>
  )
}
