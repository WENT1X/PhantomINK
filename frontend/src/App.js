import React, { useState, useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import MessengerApp from "./components/MessengerApp";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is authenticated (mock authentication)
    const authStatus = localStorage.getItem('phantom_auth');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    localStorage.setItem('phantom_auth', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('phantom_auth');
    setIsAuthenticated(false);
  };

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route 
            path="/" 
            element={
              isAuthenticated ? 
                <MessengerApp onLogout={handleLogout} /> : 
                <LandingPage onLogin={handleLogin} />
            } 
          />
          <Route 
            path="/messenger" 
            element={
              isAuthenticated ? 
                <MessengerApp onLogout={handleLogout} /> : 
                <LandingPage onLogin={handleLogin} />
            } 
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;