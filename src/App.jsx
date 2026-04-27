import React, { useState, useEffect } from 'react';
import StudentRow from './components/StudentRow';
import AddStudentForm from './components/AddStudentForm';
import './Scoreboard.css';

const App = () => {
  const [students, setStudents] = useState([
    { id: 1, name: 'John Doe', score: 85 },
    { id: 2, name: 'Jane Smith', score: 42 },
    { id: 3, name: 'Mike Johnson', score: 38 },
    { id: 4, name: 'Sarah Williams', score: 67 },
    { id: 5, name: 'Emma Brown', score: 91 },
    { id: 6, name: 'Chris Lee', score: 29 },
  ]);

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Simulate loading for animation
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 500);
  }, [students]);

  const updateScore = (id, newScore) => {
    setStudents(students.map(student =>
      student.id === id ? { ...student, score: newScore } : student
    ));
  };

  const addStudent = (name, score) => {
    const newStudent = {
      id: Date.now(),
      name: name,
      score: score,
    };
    setStudents([...students, newStudent]);
  };

  // Calculate statistics
  const totalStudents = students.length;
  const passingStudents = students.filter(s => s.score >= 40).length;
  const failingStudents = totalStudents - passingStudents;
  const averageScore = totalStudents > 0 
    ? (students.reduce((sum, s) => sum + s.score, 0) / totalStudents).toFixed(1)
    : 0;
  const passRate = totalStudents > 0 
    ? ((passingStudents / totalStudents) * 100).toFixed(0)
    : 0;

  return (
    <div className="app-container">
      <h1 className="title">
        <span className="title-icon">🎯</span>
        <span className="title-text">Student Scoreboard</span>
        <span className="title-icon">🏆</span>
      </h1>
      
      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-users"></i>
          </div>
          <div className="stat-label">Total Students</div>
          <div className="stat-value">{totalStudents}</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          <div className="stat-label">Passing</div>
          <div className="stat-value" style={{color: '#4cd137'}}>{passingStudents}</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-times-circle"></i>
          </div>
          <div className="stat-label">Failing</div>
          <div className="stat-value" style={{color: '#ff4757'}}>{failingStudents}</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-chart-line"></i>
          </div>
          <div className="stat-label">Average Score</div>
          <div className="stat-value">{averageScore}</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-trophy"></i>
          </div>
          <div className="stat-label">Pass Rate</div>
          <div className="stat-value">{passRate}%</div>
        </div>
      </div>

      <div className="table-section">
        <table className="score-table">
          <thead>
            <tr>
              <th><i className="fas fa-user-graduate"></i> Student</th>
              <th><i className="fas fa-star"></i> Score</th>
              <th><i className="fas fa-flag-checkered"></i> Status</th>
              <th><i className="fas fa-sliders-h"></i> Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty-state">
                  <i className="fas fa-user-friends"></i>
                  <p>No students yet. Add your first student!</p>
                </td>
              </tr>
            ) : (
              students.map(student => (
                <StudentRow
                  key={student.id}
                  student={student}
                  onUpdateScore={updateScore}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
      
      <AddStudentForm onAddStudent={addStudent} />
    </div>
  );
};

export default App;