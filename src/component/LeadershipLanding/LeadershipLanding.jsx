
import styles from './LeadershipLanding.module.css';
import lucas from "../../assets/Images/lucas.svg";
import scroll from "../../assets/Images/scroll.svg";
import union from "../../assets/Images/Union.svg";
import rightArrow from "../../assets/Images/rightArrow.svg";
import leftArrow from "../../assets/Images/leftArrow.svg";
import upperDot from "../../assets/Images/upperDot.svg";
import lowerDot from "../../assets/Images/lowerDot.svg";



const LeadershipLanding = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.leftSection}>
          <div className={styles.badge}>
  <img src={union} alt="Union" className={styles.image}/>
  <div className={styles.text}>The Leader Among Leaders</div>
</div>
        
  
          
          <h1 className={styles.heading}>
            Ride the <span className={styles.orangeText}><img src = {upperDot} className={styles.dot}/>Wave of<br />Leadership<img src = {lowerDot} className={styles.dot}/></span>with Luca.
          </h1>
          
          <p className={styles.subtitle}>
            A fun animated series for IT pros who want to lead with skill (and stoke).
          </p>
          
          <div className={styles.ctaSection}>
            <img 
              src={leftArrow}
              alt="left arrow" 
              className={styles.leftArrow}
            />
            
            <button className={styles.playButton}>
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  d="M8 5v14l11-7L8 5z" 
                  fill="white"
                />
              </svg>
            </button>
            
            <button className={styles.watchButton}>Watch the Series</button>
            
            {/* Right Arrow Image */}
            <img 
              src={rightArrow}
              alt="" 
              className={styles.rightArrow}
            />
          </div>
          
          <div className={styles.scrollIndicator}>
            <span className={styles.cursive}>Scroll</span>
            <div className={styles.chevrons}>
              <img src={scroll} alt="scroll"  className={styles.scroll}/>
            </div>
          </div>
        </div>
        
        <div className={styles.rightSection}>
          {/* Surfboard Boy Image */}
          <img 
             src={lucas}
            alt="Luca riding the wave of leadership" 
            className={styles.heroImage}
          />
        </div>
      </div>
    </div>
  );
};


export default LeadershipLanding;