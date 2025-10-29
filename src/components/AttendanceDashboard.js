import React, { useState } from 'react';
import { deleteAttendance } from '../services/supabaseService';

const AttendanceDashboard = ({ attendanceData, onRefresh }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState('');

  const filteredData = attendanceData.filter(record => {
    const matchesSearch = 
      record.employee_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.employee_id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDate = !filterDate || record.date === filterDate;
    
    return matchesSearch && matchesDate;
  });

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this attendance record?')) {
      try {
        await deleteAttendance(id);
        onRefresh();
      } catch (error) {
        alert('Failed to delete record. Please try again.');
      }
    }
  };

  return (
    <div className="dashboard-container">
      <h2>Attendance Dashboard</h2>
      
      <div className="filters">
        <div className="filter-group">
          <label htmlFor="search">Search Employee</label>
          <input
            type="text"
            id="search"
            placeholder="Search by name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-group">
          <label htmlFor="filterDate">Filter by Date</label>
          <input
            type="date"
            id="filterDate"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="date-filter"
          />
          {filterDate && (
            <button 
              onClick={() => setFilterDate('')}
              className="btn-clear"
            >
              Clear Filter
            </button>
          )}
        </div>
      </div>

      <div className="stats-summary">
        <div className="stat-card">
          <div className="stat-label">Total Records</div>
          <div className="stat-value">{filteredData.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Present Today</div>
          <div className="stat-value">
            {filteredData.filter(r => 
              r.status === 'Present' && 
              r.date === new Date().toISOString().split('T')[0]
            ).length}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Absent Today</div>
          <div className="stat-value">
            {filteredData.filter(r => 
              r.status === 'Absent' && 
              r.date === new Date().toISOString().split('T')[0]
            ).length}
          </div>
        </div>
      </div>

      {filteredData.length === 0 ? (
        <div className="no-records">
          <p>No attendance records found.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Employee ID</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((record) => (
                <tr key={record.id}>
                  <td>{record.employee_name}</td>
                  <td>{record.employee_id}</td>
                  <td>{new Date(record.date).toLocaleDateString()}</td>
                  <td>
                    <span className={`status-badge ${record.status.toLowerCase()}`}>
                      {record.status}
                    </span>
                  </td>
                  <td>
                    <button 
                      onClick={() => handleDelete(record.id)}
                      className="btn-delete"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AttendanceDashboard;