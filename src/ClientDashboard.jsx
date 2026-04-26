import React, { useState } from 'react';
import { Search, MapPin, Calendar, CreditCard, Sparkles, Star } from 'lucide-react';

const mockEvents = [
  { id: 1, title: 'Concert Étudiant', price: 30, location: 'Tunis', date: '15 Mai 2026', category: 'Musique', imgUrl: 'https://images.unsplash.com/photo-1540039155732-678bd6c8cbdf?auto=format&fit=crop&w=600&q=80' },
  { id: 2, title: 'Soirée Cinéma + Dîner', price: 45, location: 'Sousse', date: '20 Mai 2026', category: 'Sortie', imgUrl: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80' },
  { id: 3, title: 'Activité Sportive : Randonnée', price: 25, location: 'Zaghouan', date: '10 Juin 2026', category: 'Sport', imgUrl: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=600&q=80' },
  { id: 4, title: 'Festival de la Médina', price: 60, location: 'Tunis', date: '01 Juillet 2026', category: 'Culture', imgUrl: 'https://images.unsplash.com/photo-1531219572320-b0b1464b7324?auto=format&fit=crop&w=600&q=80' },
  { id: 5, title: 'Atelier Peinture & Café', price: 35, location: 'Sfax', date: '25 Mai 2026', category: 'Atelier', imgUrl: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=600&q=80' },
  { id: 6, title: 'Conférence Tech Innov', price: 15, location: 'Ariana', date: '12 Mai 2026', category: 'Conférence', imgUrl: '/conference_event.png' }
];

function ClientDashboard({ user }) {
  const [eventType, setEventType] = useState('');
  const [budget, setBudget] = useState('');
  const [filteredEvents, setFilteredEvents] = useState(mockEvents);
  const [aiPlan, setAiPlan] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  const generateAiPlan = (bdg, type) => {
    if (!bdg) return null;
    const total = parseFloat(bdg);

    let salle = total > 5000 ? "Palais de Rêve" : (total > 2000 ? "Espace Royal" : "Salle des Fêtes La Perle");
    let dj = total > 5000 ? "DJ Maestro" : (total > 2000 ? "DJ Sami" : "DJ Maro");
    let traiteur = total > 5000 ? "Traiteur Le Gourmet" : (total > 2000 ? "Pâtisserie La Joconde" : "Saveurs et Délices");
    let deco = total > 5000 ? "Event Design" : (total > 2000 ? "Deco Royale" : "Fleur & Charme");

    const plan = {
      type: type || 'Événement',
      total: total,
      lieu: { name: `Salle: ${salle}`, amount: (total * 0.40).toFixed(2), desc: 'Location d\'espace partenaire' },
      traiteur: { name: `Pâtisserie/Traiteur: ${traiteur}`, amount: (total * 0.30).toFixed(2), desc: 'Buffet personnalisé et gâteaux' },
      animation: { name: `Animation: ${dj}`, amount: (total * 0.20).toFixed(2), desc: 'Musique et ambiance garantie' },
      decoration: { name: `Décoration: ${deco}`, amount: (total * 0.10).toFixed(2), desc: 'Design floral et thème sur-mesure' }
    };
    return plan;
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setIsSearching(true);

    setTimeout(() => {
      let results = [...mockEvents];

      if (budget) {
        results = results.filter(ev => ev.price <= parseFloat(budget));
      }

      if (eventType) {
        results = results.filter(ev => ev.category === eventType);
      }

      results.sort((a, b) => b.price - a.price);
      setFilteredEvents(results);

      if (budget) {
        setAiPlan(generateAiPlan(budget, eventType));
      } else {
        setAiPlan(null);
      }

      setIsSearching(false);
    }, 1500); // simulate longer AI thinking time
  };

  return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>
      <div className="dashboard-header">
        <h1>Bienvenue {user.name}</h1>
        <p style={{ color: 'var(--color-text-light)', fontSize: '1.1rem' }}>
          Découvrez les meilleurs événements recommandés pour vous.
        </p>
      </div>

      <div className="search-section">
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', width: '100%', flexWrap: 'wrap', alignItems: 'flex-end' }}>

          <div className="search-field">
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
              <Star size={18} style={{ verticalAlign: 'middle', marginRight: '0.5rem', color: 'var(--color-sky-blue-dark)' }} />
              Type d'événement
            </label>
            <select
              className="input-field"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              style={{ fontSize: '1.25rem' }}
            >
              <option value="">Tous les types</option>
              <option value="Musique">Musique</option>
              <option value="Sortie">Sortie</option>
              <option value="Sport">Sport</option>
              <option value="Culture">Culture</option>
              <option value="Atelier">Atelier</option>
              <option value="Conférence">Conférence</option>
            </select>
          </div>

          <div className="search-field">
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
              <CreditCard size={18} style={{ verticalAlign: 'middle', marginRight: '0.5rem', color: 'var(--color-sky-blue-dark)' }} />
              Quel est votre budget (DT) ?
            </label>
            <input
              type="number"
              className="input-field"
              placeholder="Ex: 50"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              style={{ fontSize: '1.25rem' }}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1.1rem', height: '54px' }} disabled={isSearching}>
            {isSearching ? 'Génération IA...' : <><Search size={20} /> Organiser</>}
          </button>
        </form>
      </div>

      {isSearching && (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-sky-blue-dark)' }}>
          <Sparkles size={48} className="spin-animation" style={{ margin: '0 auto 1rem' }} />
          <h2>L'Intelligence Artificielle analyse vos critères...</h2>
          <p>Recherche des meilleurs prestataires et répartition de votre enveloppe budgétaire.</p>
        </div>
      )}

      {!isSearching && aiPlan && (
        <div className="card" style={{ marginBottom: '3rem', border: '2px solid var(--color-sky-blue-light)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', background: 'var(--color-beige-dark)', padding: '1rem', borderRadius: '8px' }}>
            <Sparkles size={28} color="#F59E0B" />
            <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Proposition d'Organisation Totale IA</h2>
          </div>

          <p style={{ color: 'var(--color-text-light)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
            Voici la répartition budgétaire optimale générée pour un(e) <strong>{aiPlan.type}</strong> avec votre budget de <strong>{aiPlan.total} DT</strong>.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ padding: '1rem', borderRadius: '8px', background: '#F0F9FF', borderLeft: '4px solid #38BDF8' }}>
              <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{aiPlan.lieu.name}</p>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{aiPlan.lieu.amount} DT</h3>
              <p style={{ fontSize: '0.8rem', color: '#64748b' }}>{aiPlan.lieu.desc}</p>
            </div>

            <div style={{ padding: '1rem', borderRadius: '8px', background: '#FFF7ED', borderLeft: '4px solid #FB923C' }}>
              <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{aiPlan.traiteur.name}</p>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{aiPlan.traiteur.amount} DT</h3>
              <p style={{ fontSize: '0.8rem', color: '#64748b' }}>{aiPlan.traiteur.desc}</p>
            </div>

            <div style={{ padding: '1rem', borderRadius: '8px', background: '#FDF4FF', borderLeft: '4px solid #E879F9' }}>
              <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{aiPlan.animation.name}</p>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{aiPlan.animation.amount} DT</h3>
              <p style={{ fontSize: '0.8rem', color: '#64748b' }}>{aiPlan.animation.desc}</p>
            </div>

            <div style={{ padding: '1rem', borderRadius: '8px', background: '#ECFDF5', borderLeft: '4px solid #34D399' }}>
              <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{aiPlan.decoration.name}</p>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{aiPlan.decoration.amount} DT</h3>
              <p style={{ fontSize: '0.8rem', color: '#64748b' }}>{aiPlan.decoration.desc}</p>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <button className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>Valider ce plan ({aiPlan.total} DT)</button>
          </div>
        </div>
      )}

      {!isSearching && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem' }}>
              {budget ? `Alternatives clés en main (Budget: ${budget} DT)` : 'Derniers Bons Plans et Recommandations'}
            </h2>
          </div>

          {filteredEvents.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--color-white)', borderRadius: 'var(--radius)' }}>
              <p style={{ color: 'var(--color-text-light)', fontSize: '1.25rem' }}>Aucun événement packagé trouvé pour ce budget. Essayez notre système d'organisation sur-mesure ci-dessus.</p>
            </div>
          ) : (
            <div className="event-grid">
              {filteredEvents.map(event => (
                <div key={event.id} className="card card-hover-blue" style={{ padding: '1rem' }}>
                  <div
                    className="event-card-img"
                    style={{ backgroundImage: `url(${event.imgUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                  >
                  </div>
                  <div className="event-card-content">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h3>{event.title}</h3>
                      <span style={{ background: 'var(--color-sky-blue-light)', color: 'var(--color-sky-blue-dark)', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                        {event.category}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column', marginTop: '1rem', color: 'var(--color-text-light)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <MapPin size={16} /> {event.location}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Calendar size={16} /> {event.date}
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', borderTop: '1px solid #E2E8F0', paddingTop: '1rem' }}>
                      <div className="event-price">{event.price} DT</div>
                      <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Réserver</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ClientDashboard;
