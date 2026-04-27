import React, { useState } from 'react';

const AddStudentForm = ({ onAddStudent }) => {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name.trim()) {
      alert('✨ Please enter a student name');
      return;
    }
    
    const scoreNum = Number(score);
    if (isNaN(scoreNum) || scoreNum < 0 || scoreNum > 100) {
      alert('📊 Please enter a valid score between 0 and 100');
      return;
    }
    
    setIsSubmitting(true);
    setTimeout(() => {
      onAddStudent(name.trim(), scoreNum);
      setName('');
      setScore('');
      setIsSubmitting(false);
    }, 300);
  };

  return (
    <div className="form-section">
      <div className="form-header">
        <i className="fas fa-graduation-cap"></i>
        <h2>Add New Student</h2>
        <i className="fas fa-user-plus"></i>
      </div>
      
      <form onSubmit={handleSubmit} className="add-student-form">
        <div className="form-group">
          <label>
            <i className="fas fa-user"></i>
            Student Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter full name..."
            required
          />
        </div>
        
        <div className="form-group">
          <label>
            <i className="fas fa-chart-simple"></i>
            Initial Score (0-100)
          </label>
          <input
            type="number"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            placeholder="Enter score..."
            min="0"
            max="100"
            required
          />
        </div>
        
        <button type="submit" className="btn-submit" disabled={isSubmitting}>
          <i className={`fas ${isSubmitting ? 'fa-spinner fa-spin' : 'fa-plus-circle'}`}></i>
          {isSubmitting ? ' Adding Student...' : ' Add Student'}
        </button>
      </form>
    </div>
  );
};

export default AddStudentForm;