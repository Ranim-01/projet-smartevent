import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Search, Star } from 'lucide-react';

function Home() {
  return (
    <div>
      <section className="hero">
        <img 
          src="/smartevent_bg.png" 
          alt="People enjoying an event" 
          className="hero-bg" 
        />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Trouvez et Organisez les Meilleurs Événements</h1>
          <p>La plateforme intelligente pour découvrir des bons plans adaptés à votre budget ou propulser vos propres événements.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/login" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
              <Search size={20} /> Trouver un Événement
            </Link>
            <Link to="/login" className="btn btn-outline" style={{ fontSize: '1.1rem', padding: '1rem 2rem', borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}>
              <Calendar size={20} /> Organiser un Événement
            </Link>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', color: 'var(--color-text-dark)' }}>Pourquoi SmartEvent ?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div className="card">
            <div style={{ background: 'var(--color-sky-blue-light)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <Search size={32} color="var(--color-sky-blue-dark)" />
            </div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Recherche Intelligente</h3>
            <p style={{ color: 'var(--color-text-light)' }}>Entrez votre budget, la localisation et le type d'événement. Notre IA vous trouvera les meilleures offres adaptées.</p>
          </div>
          
          <div className="card">
            <div style={{ background: 'var(--color-beige)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <Calendar size={32} color="#D2B48C" />
            </div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Gestion Facile</h3>
            <p style={{ color: 'var(--color-text-light)' }}>Pour les organisateurs, un espace dédié pour publier vos événements, définir la capacité et les prix simplement.</p>
          </div>
          
          <div className="card">
            <div style={{ background: '#FFF0F5', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <Star size={32} color="#FF69B4" />
            </div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Recommandations</h3>
            <p style={{ color: 'var(--color-text-light)' }}>Le système apprend de vos préférences pour vous suggérer les événements les plus populaires et les meilleurs bons plans de la semaine.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
