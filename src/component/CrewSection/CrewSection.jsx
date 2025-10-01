import styles from './CrewSection.module.css';
import image2 from '../../assets/Images/image2.svg';
import image3 from '../../assets/Images/image3.svg';
import image4 from '../../assets/Images/image4.svg';
import unionSmall from "../../assets/Images/unionSmall.svg";
import upperDot from "../../assets/Images/upperDot.svg";
import lowerDot from "../../assets/Images/lowerDot.svg";
import bigArrow from "../../assets/Images/bigArrow.svg";

const CrewSection = () => {
  const crewMembers = [
    {
      name: 'Luca',
      description: 'A curious but fanatical idealist learning the ropes.',
      image: image4,
    },
    {
      name: 'Ray',
      description: 'The wise mentor showing the way forward.',
      image: image3,
    },
    {
      name: 'Vince',
      description: 'A direct and accident who calls em candidly.',
      image: image2,
    }
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.badge}>
          <img src={unionSmall} alt="Union" className={styles.image}/>
          <div className={styles.text}>Meet</div>
        </div>

        <h2 className={styles.title}>
          Luca<span className={styles.orangeText}><img src={upperDot} className={styles.dot}/>&<br /></span>
          <span className={styles.orangeText}>his Crew.<img src={lowerDot} className={styles.dot}/></span>
        </h2>
      </div>
      
      <div className={styles.arrowContainer}>
        <img src={bigArrow} alt="arrow" className={styles.bigArrow}/>
      </div>
      
      <div className={styles.crewGrid}>
        {crewMembers.map((member, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.imageContainer}>
              <img 
                src={member.image} 
                alt={member.name}
                className={styles.characterImage}
              />
            </div>
            <div className={styles.cardContent}>
              <h3 className={styles.memberName}>{member.name}</h3>
              <p className={styles.memberDescription}>{member.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CrewSection;