import React from 'react';
import { Link } from 'react-router-dom';
import { FaExclamationTriangle } from 'react-icons/fa';
import classes from './PageNotFound.module.css';

const NotFoundPage = () => {
  return (
    <div className={classes.notFoundContainer}>
      <div className={classes.notFoundContent}>
        <FaExclamationTriangle style={{fontSize:"80px"}} className={classes.notFoundIcon} />
        <h1 className={classes.notFoundTitle}>404</h1>
        <h2 className={classes.notFoundSubtitle}>Page Not Found</h2>
        <p className={classes.notFoundDescription}>
          Oops! The page you are looking for doesn't exist. It might have been moved or deleted.
        </p>
        <Link to="/" className={classes.notFoundButton}>
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
