
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Agents from './pages/Agents';
import Upload from './pages/Upload';
import { getToken, removeToken } from './api';
import './App.css'

function Nav({ isNavOpen, setIsNavOpen }) {
  const navigate = useNavigate();
  const isLoggedIn = !!getToken();

  const handleLogout = () => {
    removeToken();
    setIsNavOpen(false);
    navigate('/');
  };

  if (!isLoggedIn) {
    return null; // Don't show nav when not logged in
  }

  return (
    <nav>
      <button 
        className="nav-toggle" 
        onClick={() => setIsNavOpen(!isNavOpen)}
        aria-label="Toggle navigation"
      >
        ☰
      </button>
      <div className={`nav-menu ${isNavOpen ? 'active' : ''}`}>
        <Link to='/dashboard' onClick={() => setIsNavOpen(false)}>Dashboard</Link>
        <Link to='/agents' onClick={() => setIsNavOpen(false)}>Agents</Link>
        <Link to='/upload' onClick={() => setIsNavOpen(false)}>Upload</Link>
        <button 
          onClick={handleLogout}
          className="logout-button"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default function App(){
  const [isNavOpen, setIsNavOpen] = useState(false);
  
  return (
    <BrowserRouter>
      <Nav isNavOpen={isNavOpen} setIsNavOpen={setIsNavOpen} />
      <Routes>
        <Route path='/' element={<Login/>} />
        <Route path='/dashboard' element={<Dashboard/>} />
        <Route path='/agents' element={<Agents/>} />
        <Route path='/upload' element={<Upload/>} />
      </Routes>
    </BrowserRouter>
  );
}