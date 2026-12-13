import React from 'react';
import ScrollReveal from './ScrollReveal';
import './About.css';

const About = () => {
  const stats = [
    { number: '4.8★', label: 'Justdial Rating' },
    { number: '50+', label: 'Tea & CTC Varieties' },
    { number: '380001', label: 'Jamalpur, Ahmedabad' },
    { number: '500+', label: 'Retail & Bulk Buyers' }
  ];

  return (
    <section id="about" className="pa-about">
      <div className="pa-container">
        {/* Top Editorial Story Grid */}
        <ScrollReveal distance={28}>
          <div className="pa-story-grid">
            <div className="pa-story-copy">
              <div className="pa-heading-rule" aria-hidden="true" />
              <h2>Our Story</h2>
              <p>
                Rooted in the historic tea trading lanes of Jamalpur, Ahmedabad (Opposite Pili
                Building, Near Shah Fazal Masjid), Panji Tea has built a trusted reputation as both
                a specialty tea merchant and reliable wholesale supplier.
              </p>
              <p>
                Our journey began with a straightforward commitment: ensuring households, chai
                cafés, and hospitality businesses receive fresh, full-bodied tea every single time.
                From strong Assam CTC tea powder and loose-leaf selections to fragrant masala
                infusions, we curate each batch directly from proven estates and trusted graders.
              </p>
              <p>
                Led from our flagship depot at Chhipaa Wad in Jamalpur and trusted with a 4.8-star
                rating on Justdial, we pack every blend fresh in 50g to 500g pouches alongside
                bulk commercial supply across Gujarat and beyond.
              </p>
            </div>

            <div className="pa-story-media">
              <div className="pa-story-frame">
                <img
                  src="https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Tea plantation"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Full-Width Brand Milestones Bar */}
        <ScrollReveal delay={80} distance={24}>
          <div className="pa-stats-bar">
            {stats.map((stat, index) => (
              <div key={index} className="pa-stat-item">
                <div className="pa-stat-number">{stat.number}</div>
                <div className="pa-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default About;
