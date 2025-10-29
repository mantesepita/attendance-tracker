import React from 'react';

const Navigation = ({ currentPage, setCurrentPage }) => {
  return (
    <nav className="app-nav">

         <button
        className={`nav-button ${currentPage === 'dashboard' ? 'active' : ''}`}
        onClick={() => setCurrentPage('dashboard')}
      >
        View Dashboard
      </button>
      <button
        className={`nav-button ${currentPage === 'form' ? 'active' : ''}`}
        onClick={() => setCurrentPage('form')}
      >
        Mark Attendance
      </button>
     
    </nav>
  );
};

export default Navigation;