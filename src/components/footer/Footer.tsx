import styles from './Footer.module.css'
import email_icon from '../../components/footer/footer assets/email-5-24.png'
import phone_icon from '../../components/footer/footer assets/phone-24.png'
import facebook_icon from '../../components/footer/footer assets/facebook-3-24.png'
import instagram_icon from '../../components/footer/footer assets/instagram-3-24.png'
import twitter_icon from '../../components/footer/footer assets/twitter-2-24.png'
import youtube_icon from '../../components/footer/footer assets/youtube-3-24.png'

const Footer = () => {
  return (
    <div className={styles.footer}>
      <div className={styles.brand}>
        <h2 className={styles.logo}><span className={styles.s_logo}>S-</span>flix</h2>
        <div className={styles.contacts}>
          <span className={styles.email}><img src={email_icon} alt="Email" /> <h3>sphoswa2@gmail.com</h3></span>
          <span className={styles.phone}><img src={phone_icon} alt="Phone" /> <h3>0699342225</h3></span>
        </div>
      </div>

      <div className={styles.company}>
        <h2>Company</h2>
        <a href="#">About Us</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Contact Us</a>
      </div>

      <div className={styles.PremiumMovies}>
        <h2>Premium Movies</h2>
        <a href="#">The Wife</a>
        <a href="#">Premal</a>
        <a href="#">Dead Evil</a>
      </div>

      <div className={styles.Quick_links}>
        <h2>Quick Links</h2>
        <a href="#">Terms of Use</a>
        <a href="#">Error</a>
        <a href="#">Share of Feedback</a>
      </div>

      <div className={styles.FollowUs}>
        <h2>Follow Us</h2>
        <span className={styles.Socials}>
          <img src={facebook_icon} alt="Facebook" className={styles.socialIcon} />
          <img src={twitter_icon} alt="Twitter" className={styles.socialIcon} />
          <img src={instagram_icon} alt="Instagram" className={styles.socialIcon} />
          <img src={youtube_icon} alt="YouTube" className={styles.socialIcon} />
        </span>
      </div>
    </div>
  )
}

export default Footer