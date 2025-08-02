import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import { Link } from 'react-scroll';
import classes from './Navbar.module.css';

const Navigation = () => {
  const [scrolling, setScrolling] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === '/' || location.pathname === '/Home';

  const handleScroll = () => {
    if (window.scrollY > 50) {
      setScrolling(true);
    } else {
      setScrolling(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className={`py-2 ${
        scrolling || !isHomePage
          ? classes.bgTransparentBlack
          : classes.bgTransparent
      }`}
      style={{ transition: 'background-color 0.3s ease' }}
    >
      <Container>
        <Navbar.Brand href="#home" className={classes.logo}>TEMPO</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className={`ms-auto ${classes.navbar}`}>
            <Link
              to="home"
              smooth={true}
              duration={150}
              offset={-50}
              className={classes.navLink}
              activeClass="active"
              style={{ color: !isHomePage ? 'white' : '' }}
            >
              Home
            </Link>
            <Link
              to="about"
              smooth={true}
              duration={150}
              offset={-50}
              className={classes.navLink}
              activeClass="active"
              style={{ color: !isHomePage ? 'white' : '' }}
            >
              About
            </Link>
            <Link
              to="services"
              smooth={true}
              duration={150}
              offset={-50}
              className={classes.navLink}
              activeClass="active"
              style={{ color: !isHomePage ? 'white' : '' }}
            >
              Services
            </Link>
            <Link
              to="Portfolio"
              smooth={true}
              duration={150}
              offset={-50}
              className={classes.navLink}
              activeClass="active"
              style={{ color: !isHomePage ? 'white' : '' }}
            >
              Portfolio
            </Link>
            <Link
              to="Team"
              smooth={true}
              duration={150}
              offset={-50}
              className={classes.navLink}
              activeClass="active"
              style={{ color: !isHomePage ? 'white' : '' }}
            >
              Team
            </Link>
            <Link
              to="contact"
              smooth={true}
              duration={150}
              offset={-50}
              className={classes.navLink}
              activeClass="active"
              style={{ color: !isHomePage ? 'white' : '' }}
            >
              Contact
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
