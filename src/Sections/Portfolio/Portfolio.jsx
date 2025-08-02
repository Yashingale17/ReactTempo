  import React from 'react';
  import { Container } from 'react-bootstrap';
  import { FiLink } from "react-icons/fi";
  import { FaSearchPlus } from "react-icons/fa";
  import classes from './port.module.css';
  import SectionTitle from '../../Components/SectionTitle/SectionTitle';


  const Portfolio = () => {
    return (
      <div className={classes.MainContainer}>
        <SectionTitle Title={"Portfolio"} Text={"Portfolio"}/>
        <ul>
          <li>ALL</li>
          <li>App</li>
          <li>Card</li>
          <li>Web</li>
        </ul>
        <Container>
          <div className={classes.gridContainer}>
            <div className={`${classes.gridItem} ${classes.item1}`}>
              <div className={classes.overlay}>
                <div className={classes.overlaybox1}>
                <h4>App1</h4>
                <p>Lorem ipsum, dolor sit</p>
                </div>
                <div className={classes.overlaybox2}>
                  <FaSearchPlus className={classes.Icons}/>
                  < FiLink className={classes.Icons}/>
                </div>
              </div>
            </div>
            <div className={`${classes.gridItem} ${classes.item2}`}>
               <div className={classes.overlay}>
                <div className={classes.overlaybox1}>
                <h4>App1</h4>
                <p>Lorem ipsum, dolor sit</p>
                </div>
                <div className={classes.overlaybox2}>
                  <FaSearchPlus className={classes.Icons}/>
                  < FiLink className={classes.Icons}/>
                </div>
              </div>
            </div>
            <div className={`${classes.gridItem} ${classes.item3}`}>
               <div className={classes.overlay}>
                <div className={classes.overlaybox1}>
                <h4>App1</h4>
                <p>Lorem ipsum, dolor sit</p>
                </div>
                <div className={classes.overlaybox2}>
                  <FaSearchPlus className={classes.Icons}/>
                  < FiLink className={classes.Icons}/>
                </div>
              </div>
            </div>
            <div className={`${classes.gridItem} ${classes.item5}`}>
               <div className={classes.overlay}>
                <div className={classes.overlaybox1}>
                <h4>App1</h4>
                <p>Lorem ipsum, dolor sit</p>
                </div>
                <div className={classes.overlaybox2}>
                  <FaSearchPlus className={classes.Icons}/>
                  < FiLink className={classes.Icons}/>
                </div>
              </div>
            </div>
            <div className={`${classes.gridItem} ${classes.item4}`}>
               <div className={classes.overlay}>
                <div className={classes.overlaybox1}>
                <h4>App1</h4>
                <p>Lorem ipsum, dolor sit</p>
                </div>
                <div className={classes.overlaybox2}>
                  <FaSearchPlus className={classes.Icons}/>
                  < FiLink className={classes.Icons}/>
                </div>
              </div>
            </div>
            <div className={`${classes.gridItem} ${classes.item6}`}>
               <div className={classes.overlay}>
                <div className={classes.overlaybox1}>
                <h4>App1</h4>
                <p>Lorem ipsum, dolor sit</p>
                </div>
                <div className={classes.overlaybox2}>
                  <FaSearchPlus className={classes.Icons}/>
                  < FiLink className={classes.Icons}/>
                </div>
              </div>
            </div>
            <div className={`${classes.gridItem} ${classes.item7}`}>
               <div className={classes.overlay}>
                <div className={classes.overlaybox1}>
                <h4>App1</h4>
                <p>Lorem ipsum, dolor sit</p>
                </div>
                <div className={classes.overlaybox2}>
                  <FaSearchPlus className={classes.Icons}/>
                  < FiLink className={classes.Icons}/>
                </div>
              </div>
            </div>
            <div className={`${classes.gridItem} ${classes.item9}`}>
               <div className={classes.overlay}>
                <div className={classes.overlaybox1}>
                <h4>App1</h4>
                <p>Lorem ipsum, dolor sit</p>
                </div>
                <div className={classes.overlaybox2}>
                  <FaSearchPlus className={classes.Icons}/>
                  < FiLink className={classes.Icons}/>
                </div>
              </div>
            </div>
            <div className={`${classes.gridItem} ${classes.item8}`}>
               <div className={classes.overlay}>
                <div className={classes.overlaybox1}>
                <h4>App1</h4>
                <p>Lorem ipsum, dolor sit</p>
                </div>
                <div className={classes.overlaybox2}>
                  <FaSearchPlus className={classes.Icons}/>
                  < FiLink className={classes.Icons}/>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    );
  };

  export default Portfolio;
