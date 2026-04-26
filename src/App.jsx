import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom';
import Home from './Home';
import Login from './Login';
import Register from './Register';
import About from './About';
import PastEvents from './PastEvents';
import ClientDashboard from './ClientDashboard';
import OrganizerDashboard from './OrganizerDashboard';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Simple mock auth persistence
    const savedUser = localStorage.getItem('smartevent_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('smartevent_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('smartevent_user');
  };

  return (
    <Router>
      <div className="page-wrapper">
        <nav className="navbar">
          <Link to="/" className="navbar-brand">SmartEvent</Link>
          <div className="navbar-links">
            {user ? (
              <>
                <span style={{ fontWeight: 500 }}>Bonjour, {user.name} ({user.role})</span>
                {user.role === 'client' && <Link to="/client" className="btn btn-outline">Mon Espace</Link>}
                {user.role === 'organisateur' && <Link to="/organizer" className="btn btn-outline">Espace Orga</Link>}
                <button onClick={logout} className="btn" style={{ color: 'var(--color-text-light)' }}>Déconnexion</button>
              </>
            ) : (
              <>
                <Link to="/past-events" className="btn btn-outline" style={{ border: 'none' }}>Nos Réalisations</Link>
                <Link to="/about" className="btn btn-outline" style={{ border: 'none' }}>À propos</Link>
                <Link to="/login" className="btn btn-outline">Connexion</Link>
                <Link to="/register" className="btn btn-primary">S'inscrire</Link>
              </>
            )}
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/past-events" element={<PastEvents />} />
            <Route path="/login" element={<Login onLogin={login} user={user} />} />
            <Route path="/register" element={<Register onLogin={login} />} />
            <Route path="/client" element={user && user.role === 'client' ? <ClientDashboard user={user} /> : <Navigate to="/login" />} />
            <Route path="/organizer" element={user && user.role === 'organisateur' ? <OrganizerDashboard user={user} /> : <Navigate to="/login" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
