import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogIn, UserPlus } from 'lucide-react';

function Login({ onLogin, user }) {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('client'); // client, organisateur, admin
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  // If already logged in, redirect to their space
  if (user) {
    navigate(user.role === 'client' ? '/client' : '/organizer');
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const response = await fetch('http://localhost:8080/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        });

        if (response.ok) {
          const loggedInUser = await response.json();
          onLogin(loggedInUser);
          if (loggedInUser.role === 'client') navigate('/client');
          else if (loggedInUser.role === 'organisateur' || loggedInUser.role === 'organizer') navigate('/organizer');
          else navigate('/');
        } else {
          const errorText = await response.text();
          alert('Erreur: ' + errorText);
        }
      } else {
        const response = await fetch('http://localhost:8080/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name || formData.email.split('@')[0],
            email: formData.email,
            password: formData.password,
            role: role
          })
        });

        if (response.ok) {
          const newUser = await response.json();
          onLogin(newUser);
          if (role === 'client') navigate('/client');
          else if (role === 'organisateur') navigate('/organizer');
          else navigate('/');
        } else {
          const errorText = await response.text();
          alert('Erreur: ' + errorText);
        }
      }
    } catch (error) {
      console.error("Auth error:", error);
      alert("Erreur de connexion au serveur");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
             <div style={{ background: 'var(--color-beige-dark)', padding: '1rem', borderRadius: '50%' }}>
               {isLogin ? <LogIn size={32} color="var(--color-sky-blue-dark)" /> : <UserPlus size={32} color="var(--color-sky-blue-dark)" />}
             </div>
          </div>
          <h2>{isLogin ? 'Connexion' : 'Créer un compte'}</h2>
          <p style={{ color: 'var(--color-text-light)' }}>
            {isLogin ? 'Accédez à votre espace membre' : 'Rejoignez la communauté SmartEvent'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label>Je suis un :</label>
              <div className="role-selector">
                <div 
                  className={`role-option ${role === 'client' ? 'active' : ''}`}
                  onClick={() => setRole('client')}
                >
                  Client
                </div>
                <div 
                  className={`role-option ${role === 'organisateur' ? 'active' : ''}`}
                  onClick={() => setRole('organisateur')}
                >
                  Organisateur
                </div>
              </div>
            </div>
          )}

          {!isLogin && (
            <div className="form-group">
              <label>Nom complet</label>
              <input 
                type="text" 
                name="name"
                className="input-field" 
                placeholder="Votre nom" 
                value={formData.name}
                onChange={handleChange}
                required={!isLogin}
              />
            </div>
          )}

          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              name="email"
              className="input-field" 
              placeholder="votre@email.com" 
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Mot de passe</label>
            <input 
              type="password" 
              name="password"
              className="input-field" 
              placeholder="••••••••" 
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {isLogin && (
            <div className="form-group">
              <label>Connectez-vous en tant que :</label>
              <select className="input-field" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="client">Client</option>
                <option value="organisateur">Organisateur</option>
                <option value="admin">Administrateur</option>
              </select>
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>
            {isLogin ? 'Se connecter' : 'S\'inscrire'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--color-text-light)' }}>
          {isLogin ? "Vous n'avez pas de compte ?" : "Vous avez déjà un compte ?"}
          <button 
            className="btn" 
            style={{ color: 'var(--color-sky-blue-dark)', padding: '0 0.5rem', background: 'transparent' }}
            onClick={() => { setIsLogin(!isLogin); setRole('client'); }}
          >
            {isLogin ? 'S\'inscrire' : 'Se connecter'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
