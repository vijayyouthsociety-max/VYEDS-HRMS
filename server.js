const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'HRMS Server Running ✅', timestamp: new Date() });
});

app.get('/api/employees', (req, res) => {
  res.json({
    message: 'Employee List API',
    employees: [
      { id: 1, name: 'Rajesh Kumar', position: 'Manager', department: 'HR' },
      { id: 2, name: 'Priya Singh', position: 'Developer', department: 'IT' },
      { id: 3, name: 'Amit Patel', position: 'Designer', department: 'Design' }
    ]
  });
});

app.post('/api/login', (req, res) => {
  res.json({
    message: 'Login successful',
    token: 'sample_jwt_token_12345',
    user: { id: 1, name: 'Admin', email: 'admin@vyeds.com' }
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 VYEDS HRMS Server running on http://localhost:${PORT}`);
  console.log(`📊 Check health: http://localhost:${PORT}/api/health`);
  console.log(`👥 View employees: http://localhost:${PORT}/api/employees\n`);
});
