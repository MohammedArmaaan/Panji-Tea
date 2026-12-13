import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiFeather,
  FiAward,
  FiPackage,
  FiSun,
  FiShield,
  FiGlobe,
  FiHeart,
  FiCheckCircle,
  FiArrowRight
} from 'react-icons/fi';
import About from '../components/About';
import ScrollReveal from '../components/ScrollReveal';
import './AboutPage.css';

const CRAFT_STEPS = [
  {
    step: '01',
    icon: FiSun,
    title: 'Dawn Garden Harvest',
    description:
      'Only tender top buds and young leaves are hand-plucked during peak seasonal flushes for naturally sweet aromatics.'
  },
  {
    step: '02',
    icon: FiFeather,
    title: 'Artisanal Processing',
    description:
      'Leaves are gently steamed, withered, rolled, or oxidized in small batches to lock in terroir character without bitterness.'
  },
  {
    step: '03',
    icon: FiAward,
    title: 'Sommelier Cupping',
    description:
      'Every lot is tasted and graded by our tea specialists for clarity, aroma, body, and liquor brightness before selection.'
  },
  {
    step: '04',
    icon: FiPackage,
    title: 'Aroma-Lock Packing',
    description:
      'Freshly sealed in food-grade, light-barrier pouches across 50g to 500g retail packs and bulk wholesale formats.'
  }
];

const SOURCING_REGIONS = [
  {
    region: 'Assam & Darjeeling, India',
    tag: 'Heritage Estates',
    description:
      'Malty single-estate black teas from the Brahmaputra valley and crisp floral muscatel first flushes from Himalayan slopes.',
    image:
      'https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    region: 'Uji & Kyoto, Japan',
    tag: 'Shade-Grown Greens',
    description:
      'Vibrant steamed green teas and stone-milled ceremonial matcha rich in natural L-theanine and sweet umami.',
    image:
      'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    region: 'Fujian Mountains',
    tag: 'Complex Oolongs',
    description:
      'Semi-oxidized hand-rolled tea leaves delivering layered wild orchid fragrance and lingering stone-fruit sweetness.',
    image:
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

const COMMITMENTS = [
  {
    icon: FiShield,
    title: '100% Whole-Leaf Purity',
    text: 'No artificial flavor sprays, synthetic fillers, or stale dust—only pure leaves and real spices.'
  },
  {
    icon: FiHeart,
    title: 'Direct Farmer Partnerships',
    text: 'We partner directly with family-run estates across Asia to ensure fair wages and sustainable cultivation.'
  },
  {
    icon: FiGlobe,
    title: 'Jamalpur, Ahmedabad Depot',
    text: 'Visit us at 3285, Opposite Pili Building, Near Shah Fazal Masjid, Chhipaa Wad, Ahmedabad 380001.'
  },
  {
    icon: FiCheckCircle,
    title: 'Batch-Tested Freshness',
    text: 'Every batch carries clear harvest traceability and moisture-barrier sealing for long-lasting aroma.'
  }
];

const AboutPage = () => {
  return (
    <div className="abp-page">
      {/* Editorial Hero Header */}
      <ScrollReveal distance={20}>
        <section className="abp-hero">
          <div className="abp-container">
            <span className="abp-eyebrow">Jamalpur, Ahmedabad &middot; Panji Tea Depo</span>
            <h1 className="abp-title">
              Crafting Authentic Tea Experiences{' '}
              <span className="abp-accent">From Garden to Cup</span>
            </h1>
            <p className="abp-lead">
              From our flagship depot opposite Pili Building near Shah Fazal Masjid in Jamalpur,
              Ahmedabad, Panji Tea connects tea lovers and commercial partners with rich CTC blends,
              single-origin loose leaf estates, and pure botanicals.
            </p>
            <div className="abp-hero-actions">
              <Link to="/products" className="abp-btn abp-btn-primary">
                <span>Explore Tea Collection</span>
                <FiArrowRight />
              </Link>
              <Link to="/wholesale" className="abp-btn abp-btn-outline">
                Wholesale Program
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Core Our Story & Milestones */}
      <About />

      {/* 4-Step Garden to Cup Craftsmanship */}
      <section className="abp-section abp-section--white">
        <div className="abp-container">
          <ScrollReveal distance={24}>
            <div className="abp-sec-head">
              <span className="abp-sec-eyebrow">Our Craft</span>
              <h2>From Mist-Covered Gardens to Your Teapot</h2>
              <p>Every gram of Panji Tea follows four disciplined quality stages.</p>
            </div>

            <div className="abp-craft-grid">
              {CRAFT_STEPS.map((item) => {
                const IconComp = item.icon;
                return (
                  <article key={item.step} className="abp-craft-card">
                    <div className="abp-craft-top">
                      <span className="abp-craft-step">{item.step}</span>
                      <span className="abp-craft-icon">
                        <IconComp />
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Terroir & Sourcing Regions */}
      <section className="abp-section abp-section--cream">
        <div className="abp-container">
          <ScrollReveal distance={26}>
            <div className="abp-sec-head">
              <span className="abp-sec-eyebrow">Global Terroir</span>
              <h2>Signature Tea Regions We Source From</h2>
              <p>Partnering with heritage gardens celebrated for soil, elevation, and craft.</p>
            </div>

            <div className="abp-regions-grid">
              {SOURCING_REGIONS.map((item) => (
                <article key={item.region} className="abp-region-card">
                  <div className="abp-region-media">
                    <img src={item.image} alt={item.region} loading="lazy" />
                    <span className="abp-region-tag">{item.tag}</span>
                  </div>
                  <div className="abp-region-body">
                    <h3>{item.region}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Brand Commitments & CTA */}
      <section className="abp-section abp-section--white">
        <div className="abp-container">
          <ScrollReveal distance={24}>
            <div className="abp-sec-head">
              <span className="abp-sec-eyebrow">The Panji Standard</span>
              <h2>Why Customers &amp; Partners Trust Us</h2>
            </div>

            <div className="abp-commit-grid">
              {COMMITMENTS.map((item) => {
                const IconComp = item.icon;
                return (
                  <article key={item.title} className="abp-commit-card">
                    <div className="abp-commit-icon">
                      <IconComp />
                    </div>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="abp-cta-banner">
              <div>
                <h3>Ready to Taste the Difference?</h3>
                <p>
                  Shop freshly packed 50g–500g pouches or reach out for custom wholesale supply.
                </p>
              </div>
              <div className="abp-cta-btns">
                <Link to="/products" className="abp-btn abp-btn-white">
                  Shop All Teas <FiArrowRight />
                </Link>
                <Link to="/contact" className="abp-btn abp-btn-ghost-white">
                  Contact Us
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
