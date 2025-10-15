import React from "react";
import Logo from "../../assets/Logo.jpg";
import classes from "./HomeNavbar.module.css";

const HomeNavbar = () => {
  return (
    <nav className={classes.navbar}>
      <div className={classes.logoContainer}>
        <img src={Logo} alt="Logo" className={classes.logo} />
      </div>

      <ul className={classes.navLinks}>
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#features">Features</a>
        </li>
        <li>
          <a href="#pricing">Pricing</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  );
};

export default HomeNavbar;
