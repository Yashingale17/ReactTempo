import React from 'react';
import Classes from './intro.module.css';
import AboutComp from '../About/AboutComp';
import ServicesComp from '../Services/Services';
import { Link } from 'react-scroll'; // Import Link from react-scroll
import Portfolio from '../Portfolio/Portfolio';
import Team from '../Team/Team';
import Contact from '../Contact/Contact';

function Introcomp() {
  return (
    <>
      <div id="home" className={Classes.intro}>
        <div className={Classes.overlay}></div>
        <div className={Classes.introtitle}>
          <h1>Welcome to Tempo</h1>
          <p>We are a team of talented designers making websites with Bootstrap</p>
          <button className={`py-2 px-5 ${Classes.startedbtn}`}>
            <Link
              to="about"
              smooth={true}
              duration={500}
              offset={-50}
              className={Classes.textdecorationnone}
            >
              GET STARTED
            </Link>
          </button>
        </div>
      </div>

      <div id="about">
        <AboutComp />
      </div>

      <div id="services">
        <ServicesComp />
      </div>
      
      <div id="Portfolio">
        <Portfolio />
      </div>
      <div id="Team">
        <Team/>
      </div>
      <div id="Contact">
        <Contact/>
      </div>
    </>
  );
}

export default Introcomp;
