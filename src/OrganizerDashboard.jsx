import React, { useState } from 'react';
import { PlusCircle, Calendar as CalendarIcon, MapPin, Users, DollarSign } from 'lucide-react';

function OrganizerDashboard({ user }) {
  const [events, setEvents] = useState([
    { id: 1, title: 'Concert Étudiant', price: 30, location: 'Tunis', date: '15 Mai 2026', capacity: 500, category: 'Musique' }
  ]);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    price: '',
    category: 'Musique',
    capacity: ''
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newEvent = {
        ...formData,
        id: Date.now(),
        price: parseFloat(formData.price),
        capacity: parseInt(formData.capacity, 10)
    };

    setEvents([newEvent, ...events]);
    setFormData({
        title: '',
        description: '',
        date: '',
        location: '',
        price: '',
        category: 'Musique',
        capacity: ''
    });

    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <div className="container" style={{ padding: '2rem 1.5rem', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2fr)', gap: '2rem', alignItems: 'start' }}>
      
      <div className="card">
        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <PlusCircle color="var(--color-sky-blue-dark)" /> Publier un Événement
        </h2>

        {isSuccess && (
          <div style={{ padding: '1rem', background: '#D1FAE5', color: '#065F46', borderRadius: '8px', marginBottom: '1.5rem' }}>
             Événement publié avec succès !
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Titre de l'événement</label>
            <input type="text" name="title" className="input-field" value={formData.title} onChange={handleChange} required />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
             <div className="form-group">
               <label>Date</label>
               <input type="date" name="date" className="input-field" value={formData.date} onChange={handleChange} required />
             </div>
             <div className="form-group">
               <label>Catégorie</label>
               <select name="category" className="input-field" value={formData.category} onChange={handleChange}>
                 <option value="Musique">Musique</option>
                 <option value="Cinéma">Cinéma</option>
                 <option value="Sport">Sport</option>
                 <option value="Culture">Culture</option>
                 <option value="Conférence">Conférence</option>
               </select>
             </div>
          </div>

          <div className="form-group">
            <label>Lieu</label>
            <input type="text" name="location" className="input-field" value={formData.location} onChange={handleChange} required />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
             <div className="form-group">
               <label>Prix (DT)</label>
               <input type="number" name="price" className="input-field" value={formData.price} onChange={handleChange} placeholder="0 pour gratuit" required />
             </div>
             <div className="form-group">
               <label>Capacité</label>
               <input type="number" name="capacity" className="input-field" value={formData.capacity} onChange={handleChange} required />
             </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" className="input-field" rows="4" value={formData.description} onChange={handleChange} required></textarea>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            Créer l'événement
          </button>
        </form>
      </div>

      <div>
        <div className="dashboard-header" style={{ marginBottom: '1.5rem' }}>
          <h1>Espace Organisateur : {user.name}</h1>
          <p style={{ color: 'var(--color-text-light)' }}>Gérez vos événements et suivez vos statistiques.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
          <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
            <CalendarIcon size={32} color="var(--color-sky-blue-dark)" style={{ margin: '0 auto 0.5rem' }} />
            <h3 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>{events.length}</h3>
            <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>Événements Actifs</p>
          </div>
          <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
            <Users size={32} color="var(--color-sky-blue-dark)" style={{ margin: '0 auto 0.5rem' }} />
            <h3 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>142</h3>
            <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>Billets Vendus</p>
          </div>
          <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
            <DollarSign size={32} color="var(--color-sky-blue-dark)" style={{ margin: '0 auto 0.5rem' }} />
            <h3 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>4,260 DT</h3>
            <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>Revenus</p>
          </div>
        </div>

        <h2 style={{ marginBottom: '1rem' }}>Vos Derniers Événements</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {events.map(event => (
            <div key={event.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem' }}>
              <div>
                <h3 style={{ marginBottom: '0.25rem' }}>{event.title}</h3>
                <div style={{ display: 'flex', gap: '1rem', color: 'var(--color-text-light)', fontSize: '0.9rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={14}/> {event.location}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><CalendarIcon size={14}/> {event.date}</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 'bold', color: 'var(--color-sky-blue-dark)' }}>{event.price} DT</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-light)' }}>{event.capacity} places</div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default OrganizerDashboard;
