import React, { useState } from 'react';

const StudentRow = ({ student, onUpdateScore }) => {
  const [newScore, setNewScore] = useState(student.score);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdate = () => {
    if (newScore >= 0 && newScore <= 100) {
      setIsUpdating(true);
      setTimeout(() => {
        onUpdateScore(student.id, newScore);
        setIsUpdating(false);
      }, 300);
    } else {
      alert('Please enter a score between 0 and 100');
    }
  };

  const isPassing = student.score >= 40;
  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <tr className="student-row" style={{ opacity: isUpdating ? 0.7 : 1 }}>
      <td>
        <div className="student-info">
          <div className="student-avatar">
            {getInitials(student.name)}
          </div>
          <span className="student-name">{student.name}</span>
        </div>
      </td>
      <td>
        <span className="score-value">{student.score}</span>
      </td>
      <td>
        <div className={`badge ${isPassing ? 'badge-pass' : 'badge-fail'}`}>
          <i className={`fas ${isPassing ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
          {isPassing ? 'Pass' : 'Fail'}
        </div>
      </td>
      <td>
        <div className="update-controls">
          <div className="score-input-wrapper">
            <input
              type="number"
              className="score-input"
              value={newScore}
              onChange={(e) => setNewScore(Number(e.target.value))}
              min="0"
              max="100"
              step="1"
            />
          </div>
          <button className="btn-update" onClick={handleUpdate}>
            <i className="fas fa-sync-alt"></i> Update
          </button>
        </div>
      </td>
    </tr>
  );
};

export default StudentRow;