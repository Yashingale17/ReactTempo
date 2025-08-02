import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import classes from './Teamstyle.module.css';

const Teambox = ({ images, Name, Role }) => {
  return (
    <div className={classes.ContainerTeam}>
      <div className={classes.Boxes}>
        <div className={classes.image}>
          <img src={images} alt={Name} />
          <div className={classes.socialIcons}>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className={classes.icon}
            >
              <FaFacebookF />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className={classes.icon}
            >
              <FaInstagram />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className={classes.icon}
            >
              <FaTwitter />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className={classes.icon}
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>
        <div className={classes.info}>
          <h4>{Name}</h4>
          <span>{Role}</span>
        </div>
      </div>
    </div>
  );
};

export default Teambox;
