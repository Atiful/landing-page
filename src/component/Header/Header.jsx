import { useState } from 'react';
import headerStyles from "./Header.module.css";
import arrow from "../../assets/Images/arrow.svg";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={headerStyles.header}>
      <div className={headerStyles.logo}>
        Luca<span className={headerStyles.span}>.com</span>
      </div>

      {/* Hamburger Menu Button */}
      <button 
        className={headerStyles.hamburger}
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <span className={`${headerStyles.bar} ${isMenuOpen ? headerStyles.active : ''}`}></span>
        <span className={`${headerStyles.bar} ${isMenuOpen ? headerStyles.active : ''}`}></span>
        <span className={`${headerStyles.bar} ${isMenuOpen ? headerStyles.active : ''}`}></span>
      </button>

      <nav className={`${headerStyles.nav} ${isMenuOpen ? headerStyles.navOpen : ''}`}>
        <div className={headerStyles.dropdown}>
          <a href="#" className={headerStyles.navLink}>
            Series <img src={arrow} className={headerStyles.arrowImage} alt="" />
          </a>
        </div>
        <div>
          <a href="#" className={headerStyles.navLink}>Author's Website</a>
        </div>
        <div>
          <a href="#" className={headerStyles.navLink}>Contact Us</a>
        </div>
      </nav>
    </header>
  );
};