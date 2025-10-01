
import styles from './EpisodeSection.module.css';
import cameraBox from "../../assets/Images/cameraBox.svg";
import lucaEpisode from "../../assets/Images/lucaEpisode.svg";
import upperDot from "../../assets/Images/upperDot.svg";


const EpisodeSection = () => {

  return (
    <div className={styles.container}>
      <div className={styles.cameraIcon}>
        <img 
          src={cameraBox}
          alt="Camera"
          className={styles.cameraImage}
        />
      </div>
      <div className={styles.header}>

        <div
          className={styles.aboutButton}
        >
          About the Series
        </div>
        
        <h1 className={styles.title}>
          Luca's 
          <span className={styles.orangeText}><img src = {upperDot} className={styles.dot}/> &rarr; Leadership Minutes.</span>
        </h1>
      </div>
      <div className={styles.episodeCard}>
        <div className={styles.videoContainer}>
          {/* Background Beach Scene */}
          <img 
            src={lucaEpisode}
            alt="Beach scene"
            className={styles.backgroundImage}
          />
          
         
          
          
          
          <div className={styles.episodeLabel}>
            Episode 01
          </div>
          
       
         
          <button 
            className={styles.watchButton}
          >
            Watch Episode → 01 Now
          </button>
        </div>
      </div>
    </div>
  );
};




export default EpisodeSection;