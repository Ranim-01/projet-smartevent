import React, { useState } from 'react';
import { Calendar, MapPin, DollarSign, Users, X } from 'lucide-react';

const pastEventsData = [
  {
    id: 1,
    title: 'Mariage Prestigieux de Sarah & Ahmed',
    budget: '25 000 DT',
    date: '12 Septembre 2025',
    partners: ['Salle des Fêtes L\'Émeraude', 'Traiteur Layali', 'Décoration Prestige Flowers', 'DJ K-Moo'],
    location: 'Hammamet',
    image: '/wedding_event.png'
  },
  {
    id: 2,
    title: 'Conférence Tech Innova 2025',
    budget: '15 000 DT',
    date: '03 Novembre 2025',
    partners: ['Palais des Congrès', 'Traiteur La Fourchette', 'Agence Audio-Visuelle ProSound'],
    location: 'Tunis',
    image: '/conference_event.png'
  },
  {
    id: 3,
    title: 'Anniversaire VIP 30 ans',
    budget: '4 500 DT',
    date: '28 Juin 2025',
    partners: ['Villa Privée', 'Pâtisserie Amandine', 'DJ Sam'],
    location: 'La Marsa',
    image: 'https://images.unsplash.com/photo-1530103862676-de88d184ebc8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    title: 'Soirée de Gala Entreprise XYZ',
    budget: '12 000 DT',
    date: '15 Décembre 2025',
    partners: ['Hôtel Mövenpick', 'Orchestre Symphonique', 'Décoration EventMaster'],
    location: 'Sousse',
    image: 'https://images.unsplash.com/photo-1561489396-880026e7a275?auto=format&fit=crop&w=800&q=80'
  }
];

function PastEvents() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-text-dark)' }}>Nos Réalisations</h1>
        <p style={{ color: 'var(--color-text-light)', fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto' }}>
          Découvrez quelques-uns des événements mémorables que nous avons organisés avec succès grâce à nos partenaires de confiance.
        </p>
      </div>

      <div className="event-grid">
        {pastEventsData.map(event => (
          <div key={event.id} className="card card-hover-blue" style={{ display: 'flex', flexDirection: 'column' }}>
            <div 
              className="event-card-img" 
              style={{ backgroundImage: `url(${event.image})`, height: '220px', backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '8px', marginBottom: '1.5rem' }}
            />
            <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem', flex: 1 }}>{event.title}</h3>
            <button 
              className="btn btn-outline" 
              style={{ width: '100%', marginTop: 'auto' }}
              onClick={() => setSelectedEvent(event)}
            >
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* Modal for Event Details */}
      {selectedEvent && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1.5rem'
        }}>
          <div className="card" style={{ maxWidth: '800px', width: '100%', padding: 0, overflow: 'hidden', position: 'relative' }}>
            <button 
              onClick={() => setSelectedEvent(null)}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%', padding: '0.5rem', cursor: 'pointer', zIndex: 10 }}
            >
              <X size={24} color="var(--color-text-dark)" />
            </button>
            
            <div style={{ position: 'relative', height: '300px' }}>
              <img src={selectedEvent.image} alt={selectedEvent.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', padding: '2rem 1.5rem' }}>
                <h2 style={{ color: 'white', fontSize: '2rem', marginBottom: 0 }}>{selectedEvent.title}</h2>
              </div>
            </div>

            <div style={{ padding: '2rem 1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ background: 'var(--color-sky-blue-light)', padding: '0.75rem', borderRadius: '8px' }}>
                    <DollarSign size={24} color="var(--color-sky-blue-dark)" />
                  </div>
                  <div>
                    <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>Budget</p>
                    <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{selectedEvent.budget}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ background: 'var(--color-beige)', padding: '0.75rem', borderRadius: '8px' }}>
                    <Calendar size={24} color="#D2B48C" />
                  </div>
                  <div>
                    <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>Date</p>
                    <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{selectedEvent.date}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ background: '#FFF0F5', padding: '0.75rem', borderRadius: '8px' }}>
                    <MapPin size={24} color="#FF69B4" />
                  </div>
                  <div>
                    <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>Lieu</p>
                    <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{selectedEvent.location}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Users size={20} color="var(--color-sky-blue-dark)" /> Partenaires impliqués
                </h3>
                <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {selectedEvent.partners.map((partner, idx) => (
                    <li key={idx} style={{ background: '#F1F5F9', color: 'var(--color-text-dark)', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.95rem' }}>
                      {partner}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
}

export default PastEvents;
