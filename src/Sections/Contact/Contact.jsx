import React from 'react'
import { Container } from 'react-bootstrap'
import { FaMapMarkerAlt } from 'react-icons/fa';
import { FaPhone } from 'react-icons/fa';
import { FaRegComment } from 'react-icons/fa';
import classes from './ContactStyle.module.css'

const Contact = () => {
  return (
    <div className={classes.MainContainer}>
      <div className={classes.TitleContainer}>
        <button>Contact</button>
        <p>Need Help?<span> Contact us</span></p>
      </div>
      <Container>
        <div className={classes.map}>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.831460647551!2d72.82318907497381!3d18.938852782237703!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1e0f0a26a81%3A0x87d6e47e04df3916!2sWankhede%20Stadium!5e0!3m2!1sen!2sin!4v1736262086279!5m2!1sen!2sin" width="100%" height="350" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>
        <div className={classes.formContainer}>
          <div  className={classes.formLeft}>
            <div className={classes.iconAdd}>
              <div className={classes.icon}>
              <FaMapMarkerAlt className={classes.ico} />
              </div>
              <div className={classes.Add}>
                <h3>Address</h3>
                <p>A108 Adam Street, New York, NY 535022</p>
              </div>
            </div>
            <div className={classes.iconAdd}>
              <div className={classes.icon}>
              <FaPhone className={classes.ico} />
              </div>
              <div className={classes.Add}>
                <h3>Call Us</h3>
                <p>+1 5589 55488 55</p>
              </div>
            </div>
            <div className={classes.iconAdd}>
              <div className={classes.icon}>
              <FaRegComment className={classes.ico} />
              </div>
              <div className={classes.Add}>
                <h3>Email Us</h3>
                <p>info@example.com</p>
              </div>
            </div>
            <div></div>
            <div></div>
          </div>
          <div className={classes.formRight}>
            <div className={classes.topTwoinp}>
              <input type="text" placeholder='Your Name' />
              <input type="text" placeholder='Your Email' />
            </div>
            <div className={classes.Secondinp}>
              <input type="text" placeholder='Subject' />
            </div>
            <div>
              <textarea name='message' placeholder='Your Message' rows={6}></textarea>
            </div>
            <div className={classes.btnform}>
              <button>Send Message</button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Contact
