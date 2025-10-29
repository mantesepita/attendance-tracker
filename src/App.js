import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Navigation from './components/Navigation';
import AttendanceDashboard from './components/AttendanceDashboard';
import AttendanceForm from './components/AttendanceForm';

import { getAttendance } from './services/supabaseService';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [attendanceData, setAttendanceData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchAttendance = async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await getAttendance();
      setAttendanceData(data);
    } catch (err) {
      setError('Failed to load attendance data. Please check your Supabase configuration.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (currentPage === 'dashboard') {
      fetchAttendance();
    }
  }, [currentPage]);

  const handleFormSuccess = () => {
    if (currentPage === 'form') {
      fetchAttendance();
    }
  };

  return (
    <div className="App">
      <Header />
      
      <Navigation 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
      />

      <main className="app-main">
        {error && (
          <div className="error-banner">
            {error}
          </div>
        )}
        
        {currentPage === 'form' ? (
          <AttendanceForm onSubmitSuccess={handleFormSuccess} />
        ) : (
          <>
            {isLoading ? (
              <div className="loading">Loading attendance data...</div>
            ) : (
              <AttendanceDashboard 
                attendanceData={attendanceData}
                onRefresh={fetchAttendance}
              />
            )}
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; 2025 Employee Attendance Tracker </p>
      </footer>
    </div>
  );
}

export default App;