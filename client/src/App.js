import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/employees');
      if (response.data.employees) {
        setEmployees(response.data.employees);
      }
    } catch (error) {
      console.error('Error fetching employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/login', { email, password });
      localStorage.setItem('token', response.data.token);
      setIsLoggedIn(true);
      setEmail('');
      setPassword('');
    } catch (error) {
      alert('Login failed. Please try again.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <div className="login-box">
          <h2>🏢 VYEDS HRMS</h2>
          <h3 style={{textAlign: 'center', color: '#666', marginBottom: '30px', fontSize: '16px'}}>Human Resources Management System</h3>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@vyeds.com"
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </div>
            <button type="submit" className="btn" style={{width: '100%', marginTop: '20px'}}>Login</button>
          </form>
          <p style={{textAlign: 'center', marginTop: '20px', color: '#999', fontSize: '12px'}}>Demo credentials: any email/password works</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="navbar">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <h1>🏢 VYEDS HRMS Dashboard</h1>
          <button className="btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="dashboard">
        <h2>Welcome to HR Management System</h2>
        <p style={{color: '#666', marginTop: '10px'}}>Manage your employees, attendance, leaves, and payroll efficiently</p>

        <div className="stats-grid">
          <div className="stat-card">
            <p>Total Employees</p>
            <h3>{employees.length}</h3>
          </div>
          <div className="stat-card">
            <p>Active Today</p>
            <h3>5</h3>
          </div>
          <div className="stat-card">
            <p>On Leave</p>
            <h3>2</h3>
          </div>
          <div className="stat-card">
            <p>Departments</p>
            <h3>3</h3>
          </div>
        </div>

        <h3 style={{marginTop: '30px', marginBottom: '15px'}}>👥 Employee Directory</h3>
        {loading ? (
          <p>Loading employees...</p>
        ) : (
          <table className="employees-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Position</th>
                <th>Department</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.name}</td>
                  <td>{emp.position}</td>
                  <td>{emp.department}</td>
                  <td><button className="btn">View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;
