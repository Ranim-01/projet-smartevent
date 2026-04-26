import React from 'react';
import { Users, Star, Speaker, Cake, Map } from 'lucide-react';

function About() {
  return (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '800px', margin: '0 auto 4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--color-text-dark)' }}>À propos de SmartEvent</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--color-text-light)' }}>
          Bienvenue sur SmartEvent, la première plateforme intelligente vous permettant de concevoir, 
          gérer et découvrir des événements d'exception tout en respectant votre budget.
        </p>
      </div>

      <section style={{ marginBottom: '5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '4rem', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Nos Services</h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-light)', marginBottom: '1.5rem', lineHeight: 1.8 }}>
              Nous utilisons une intelligence artificielle avancée pour vous proposer les meilleurs 'bons plans'.
              Que vous cherchiez un mariage de luxe ou un anniversaire intime, SmartEvent vous aide à trouver
              les prestataires idéaux dont vous avez besoin sans dépasser votre budget.
            </p>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-light)', lineHeight: 1.8 }}>
              Pour les organisateurs, notre plateforme est le tremplin parfait pour gagner en visibilité, 
              vendre des billets et gérer la capacité de vos événements avec fluidité.
            </p>
          </div>
          <div style={{ background: 'var(--color-beige-dark)', padding: '3rem', borderRadius: 'var(--radius)' }}>
             <Users size={64} color="var(--color-sky-blue-dark)" style={{ marginBottom: '1rem' }} />
             <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Une Communauté Grandissante</h3>
             <p style={{ color: 'var(--color-text-light)' }}>Plus de 10,000 événements organisés avec succès et 50,000 utilisateurs satisfaits à travers le pays.</p>
          </div>
        </div>
      </section>

      <section>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Nos Partenaires</h2>
          <p style={{ color: 'var(--color-text-light)', fontSize: '1.1rem' }}>Découvrez notre réseau exclusif de professionnels de l'événementiel.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ background: '#FFF0F5', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <Map size={40} color="#FF69B4" />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Salles des Fêtes</h3>
            <p style={{ color: 'var(--color-text-light)' }}>Des espaces élégants allant des petits comités aux capacités de plus de 1000 invités.</p>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ background: 'var(--color-beige)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <Cake size={40} color="#D2B48C" />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Pâtisseries & Traiteurs</h3>
            <p style={{ color: 'var(--color-text-light)' }}>De la gastronomie fine pour ravir les papilles de tous vos convives.</p>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ background: 'var(--color-sky-blue-light)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <Speaker size={40} color="var(--color-sky-blue-dark)" />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>DJ & Animation</h3>
            <p style={{ color: 'var(--color-text-light)' }}>Mettez l'ambiance avec nos artistes, musiciens et DJs professionnels.</p>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ background: '#E0F2FE', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <Star size={40} color="#38BDF8" />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Décoration</h3>
            <p style={{ color: 'var(--color-text-light)' }}>Design floral et équipements pour faire briller vos événements.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
