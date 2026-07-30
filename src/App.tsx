
import Hero  from './components/Hero/Hero'
import  './App.module.css'
import Footer from './components/footer/Footer'
import   MainContent  from './components/main/MainContent'
import styles from './components/main/MainContent.module.css'



export default function App() {
  return (
    <>
    <div className="app-container">
    <Hero />
    <MainContent  />

    <section className={styles.SG_Content}>
    <h1 className={styles.SG_Topic}>SELECT GENRE</h1>
    <div className={styles.SG_pics}>
        <h2 className={styles.genre} style={{backgroundColor: 'red', width:'220px', transition: 'transform 0.3s ease-in-out', boxShadow: '0.3s ease-in-out', borderRadius:'8px', textAlign:'center'}}>ROMANTIC</h2>
        <h2 className={styles.genre} style={{backgroundColor: 'purple', width:'220px', transitionDuration: '0.4s', borderRadius:'8px', textAlign:'center'}}>Romentic <br /> Comedy</h2>
        <h2 className={styles.genre} style={{backgroundColor: 'darkcyan', width:'220px', transitionDuration: '0.4s', borderRadius:'8px', textAlign:'center'}}>THRILLER</h2>
        <h2 className={styles.genre} style={{backgroundColor: ' rgb(255, 193, 38)', width:'220px', transitionDuration: '0.4s', transition: 'all 0.4s', borderRadius:'8px', textAlign:'center'}}>ADVENTURE</h2>
        </div>
     </section>

    <Footer />
    </div>
    </> 
    )
}
