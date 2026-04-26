import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';

function Register({ onLogin }) {
  const [role, setRole] = useState('client'); 
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ VITE environment variable
    const apiUrl = import.meta.env.VITE_API_URL;

    try {
      const response = await fetch(`${apiUrl}/api/auth/register`, {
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
        if (onLogin) onLogin(newUser);

        if (role === 'client') navigate('/client');
        else if (role === 'organisateur') navigate('/organizer');
        else navigate('/');
      } else {
        const errorText = await response.text();
        alert('Erreur: ' + errorText);
      }
    } catch (error) {
      console.error("Failed to register:", error);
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
              <UserPlus size={32} color="var(--color-sky-blue-dark)" />
            </div>
          </div>
          <h2>Créer un compte</h2>
          <p style={{ color: 'var(--color-text-light)' }}>
            Rejoignez la communauté SmartEvent
          </p>
        </div>

        <form onSubmit={handleSubmit}>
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

          <div className="form-group">
            <label>Nom complet</label>
            <input 
              type="text" 
              name="name"
              className="input-field" 
              placeholder="Votre nom" 
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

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

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>
            S'inscrire
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--color-text-light)' }}>
          Vous avez déjà un compte ?{' '}
          <Link to="/login" style={{ color: 'var(--color-sky-blue-dark)', fontWeight: 500 }}>
            Se connecter
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;