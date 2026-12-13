import React from 'react';
import ScrollReveal from './ScrollReveal';
import './About.css';

const About = () => {
  const stats = [
    { number: '4.8★', label: 'Justdial Rating' },
    { number: '50+', label: 'Tea & CTC Varieties' },
    { number: '10+', label: 'Years Experience' },
    { number: '500+', label: 'Retail & Bulk Buyers' }
  ];

  const storyImages = [
    {
      src: '/images/panji-tea-frontside.png',
      alt: 'Panji Savera Tea Premium Blend Front Pack',
      featured: true,
      fit: 'contain'
    },
    {
      src: '/images/panji-tea-middle.jpg',
      alt: 'Panji Savera Tea Emblem',
      fit: 'cover'
    },
    {
      src: '/images/panji-tea-backside.png',
      alt: 'Panji Savera Tea Pack Information Back View',
      fit: 'contain'
    }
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
              <div className="pa-story-gallery">
                {storyImages.map((img, idx) => (
                  <div
                    key={idx}
                    className={`pa-story-frame ${
                      img.featured ? 'pa-story-frame--featured' : ''
                    } ${img.fit === 'contain' ? 'pa-story-frame--pack' : ''}`}
                  >
                    <img src={img.src} alt={img.alt} loading="lazy" />
                  </div>
                ))}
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
