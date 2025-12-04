import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
import Dashboard from './pages/Dashboard';
import Logout from './pages/logout';

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-centre bg-light">
        <div className="container">
          <Link className="navbar-brand" to="/">MyApp</Link>
          <div>
            <Link className="btn btn-outline-primary mx-1" to="/signup">Sign Up</Link>
            <Link className="btn btn-outline-success mx-1" to="/signin">Sign In</Link>
            <Link className="btn btn-outline-info mx-1" to="/dashboard">Dashboard</Link>
            
          </div>
        </div>
      </nav>
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/logout" element={<Logout />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;