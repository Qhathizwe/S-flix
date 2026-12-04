import styles from './Footer.module.css'
import emailIcon from './footer assets/email-5-24.png'
import phoneIcon from './footer assets/phone-24.png'
import facebookIcon from './footer assets/facebook-3-24.png'
import instagramIcon from './footer assets/instagram-3-24.png'
import twitterIcon from './footer assets/twitter-2-24.png'
import youtubeIcon from './footer assets/youtube-3-24.png'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.brand}>
        <a className={styles.logo} href="#"><span>tri</span>lok.</a>
        <p><img src={emailIcon} alt="" /> trilok007@sample.com</p>
        <p><img src={phoneIcon} alt="" /> +001 2390 27649</p>
        <small>Best viewed on Google Chrome 80+, Microsoft Edge 91+, Mozilla Firefox 75+, Safari 5.1.5+<br />Copyright © 2023 trilok. All rights reserved.</small>
      </div>
      <div className={styles.column}><h3>Company</h3><a href="#">About Us</a><a href="#">Privacy Policy</a><a href="#">Contact Us</a></div>
      <div className={styles.column}><h3>Premium Movies</h3><a href="#">Primal</a><a href="#">Dead Evil</a><a href="#">Jiesel</a></div>
      <div className={styles.column}><h3>Quick Links</h3><a href="#">Terms of Use</a><a href="#">Error</a><a href="#">Share Feedback</a></div>
      <div className={styles.column}><h3>Follow Us</h3><div className={styles.socials}>
        <a href="#" aria-label="Facebook"><img src={facebookIcon} alt="" /></a>
        <a href="#" aria-label="Twitter"><img src={twitterIcon} alt="" /></a>
        <a href="#" aria-label="Instagram"><img src={instagramIcon} alt="" /></a>
        <a href="#" aria-label="YouTube"><img src={youtubeIcon} alt="" /></a>
      </div></div>
    </footer>
  )
}
