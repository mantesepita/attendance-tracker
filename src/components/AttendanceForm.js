import React, { useState } from 'react';
import { addAttendance } from '../services/supabaseService';

const AttendanceForm = ({ onSubmitSuccess }) => {
  const [formData, setFormData] = useState({
    employee_name: '',
    employee_id: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Present'
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.employee_name.trim()) {
      newErrors.employee_name = 'Employee name is required';
    }
    
    if (!formData.employee_id.trim()) {
      newErrors.employee_id = 'Employee ID is required';
    }
    
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    setSubmitMessage('');
    
    try {
      await addAttendance(formData);
      setSubmitMessage('Attendance recorded successfully!');
      setFormData({
        employee_name: '',
        employee_id: '',
        date: new Date().toISOString().split('T')[0],
        status: 'Present'
      });
      
      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
      
      setTimeout(() => setSubmitMessage(''), 3000);
    } catch (error) {
      setSubmitMessage('Error: Failed to record attendance. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Mark Attendance</h2>
      
      <div className="attendance-form">
        <div className="form-group">
          <label htmlFor="employee_name">Employee Name</label>
          <input
            type="text"
            id="employee_name"
            name="employee_name"
            value={formData.employee_name}
            onChange={handleChange}
            placeholder="Enter employee name"
            className={errors.employee_name ? 'error' : ''}
          />
          {errors.employee_name && (
            <span className="error-message">{errors.employee_name}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="employee_id">Employee ID</label>
          <input
            type="text"
            id="employee_id"
            name="employee_id"
            value={formData.employee_id}
            onChange={handleChange}
            placeholder="Enter employee ID"
            className={errors.employee_id ? 'error' : ''}
          />
          {errors.employee_id && (
            <span className="error-message">{errors.employee_id}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className={errors.date ? 'error' : ''}
          />
          {errors.date && (
            <span className="error-message">{errors.date}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="status">Attendance Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>
        </div>

        <button 
          onClick={handleSubmit}
          className="btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Recording...' : 'Record Attendance'}
        </button>
        
        {submitMessage && (
          <div className={`message ${submitMessage.includes('Error') ? 'error-msg' : 'success-msg'}`}>
            {submitMessage}
          </div>
        )}
      </div>
    </div>
  );
};

export default AttendanceForm;