import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import CustomerForm from './pages/CustomerForm';

function App() {
  //const isAuth = !!localStorage.getItem('token');
const isAuth = true; // Assuming user is authenticated for this example
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={isAuth ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/add" element={isAuth ? <CustomerForm /> : <Navigate to="/login" />} />
        <Route path="/edit/:id" element={isAuth ? <CustomerForm /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;