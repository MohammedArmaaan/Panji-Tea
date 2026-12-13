import React, { useState, useRef } from 'react';
import {
  FiPercent,
  FiTruck,
  FiPackage,
  FiHeadphones,
  FiBarChart2,
  FiAward,
  FiCheck,
  FiCheckCircle,
  FiArrowRight
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import ScrollReveal from './ScrollReveal';
import { WHATSAPP_NUMBER } from '../data/products';
import './Wholesale.css';

const BUSINESS_TYPE_LABELS = {
  cafe: 'Café / Restaurant',
  hotel: 'Hotel / Resort',
  office: 'Office / Corporate',
  retail: 'Retail Store',
  distributor: 'Distributor'
};

const VOLUME_LABELS = {
  '5-10': '5–10 packets/month',
  '10-20': '10–20 packets/month',
  '20-40': '20–40 packets/month',
  '50-100': '50–100 packets/month'
};

const Wholesale = () => {
  const formSectionRef = useRef(null);

  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    businessType: '',
    businessTypeOther: '',
    monthlyVolume: '',
    monthlyVolumeCustom: '',
    message: ''
  });

  const [selectedTier, setSelectedTier] = useState('Professional');
  const [submitState, setSubmitState] = useState({ type: '', text: '', whatsappUrl: '' });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSelectTier = (tier) => {
    setSelectedTier(tier.tier);
    setFormData((prev) => ({
      ...prev,
      monthlyVolume: tier.volumeValue,
      monthlyVolumeCustom: tier.customVolume || prev.monthlyVolumeCustom,
      message:
        !prev.message.trim() || prev.message.startsWith('Interested in the ')
          ? `Interested in the ${tier.tier} wholesale tier (${tier.discount}, ${tier.volume}).`
          : prev.message
    }));
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const businessLabel =
      formData.businessType === 'other'
        ? formData.businessTypeOther.trim() || 'Other'
        : BUSINESS_TYPE_LABELS[formData.businessType] || formData.businessType;

    const volumeLabel =
      formData.monthlyVolume === 'more'
        ? `${formData.monthlyVolumeCustom || '100+'} packets/month`
        : VOLUME_LABELS[formData.monthlyVolume] || 'Not specified';

    const whatsappLines = [
      'Hello Panji Tea Wholesale Team!',
      'I would like to inquire about a Wholesale Partnership:',
      '',
      `*Selected Tier:* ${selectedTier}`,
      `*Company Name:* ${formData.companyName.trim()}`,
      `*Contact Name:* ${formData.contactName.trim()}`,
      `*Email:* ${formData.email.trim()}`,
      `*Phone:* ${formData.phone.trim()}`,
      `*Business Type:* ${businessLabel}`,
      `*Estimated Monthly Volume:* ${volumeLabel}`
    ];

    if (formData.message.trim()) {
      whatsappLines.push(`*Additional Information:* ${formData.message.trim()}`);
    }

    whatsappLines.push('', 'Please share bulk pricing and catalog details. Thank you!');

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappLines.join('\n')
    )}`;

    const formPayload = {
      access_key: '1e6d8509-6b4d-4dc7-bf46-efa9b42714d3',
      subject: `Wholesale Inquiry (${selectedTier} Tier) - Panji Tea`,
      ...formData
    };

    // Keep email copy non-blocking so WhatsApp opens immediately as a direct user gesture
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(formPayload),
      keepalive: true
    }).catch(() => {});

    setSubmitState({
      type: 'success',
      text: 'Opening WhatsApp with your structured wholesale inquiry.',
      whatsappUrl
    });

    const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!popup) {
      window.location.assign(whatsappUrl);
    }

    setFormData({
      companyName: '',
      contactName: '',
      email: '',
      phone: '',
      businessType: '',
      businessTypeOther: '',
      monthlyVolume: '',
      monthlyVolumeCustom: '',
      message: ''
    });
  };

  const benefits = [
    {
      icon: FiPercent,
      title: 'Competitive Pricing',
      description: 'Bulk discounts starting from 25% off retail prices for qualified buyers.'
    },
    {
      icon: FiTruck,
      title: 'Flexible Shipping',
      description: 'Customized delivery schedules and shipping options to fit your business needs.'
    },
    {
      icon: FiPackage,
      title: 'Custom Packaging',
      description: 'Branded packaging solutions with your logo and custom messaging.'
    },
    {
      icon: FiHeadphones,
      title: 'Dedicated Support',
      description: 'Personal account manager and priority customer service for all wholesale clients.'
    },
    {
      icon: FiBarChart2,
      title: 'Volume Discounts',
      description: 'Tiered pricing structure that rewards larger orders with better rates.'
    },
    {
      icon: FiAward,
      title: 'Quality Guarantee',
      description: 'Rigorous quality control ensures consistent premium products every time.'
    }
  ];

  const pricing = [
    {
      tier: 'Starter',
      volume: '100–500 packets/month',
      volumeValue: '50-100',
      discount: '15% Off',
      featured: false,
      features: ['Dedicated support desk', 'Standard dispatch shipping', 'Quarterly blend reviews']
    },
    {
      tier: 'Professional',
      volume: '501–2,000 packets/month',
      volumeValue: 'more',
      customVolume: '500',
      discount: '25% Off',
      featured: true,
      features: [
        'Priority account support',
        'Complimentary shipping',
        'Monthly tasting reviews',
        'Custom blend formulation'
      ]
    },
    {
      tier: 'Enterprise',
      volume: '2,000+ packets/month',
      volumeValue: 'more',
      customVolume: '2000',
      discount: '35% Off',
      featured: false,
      features: [
        'Dedicated account manager',
        'Express global shipping',
        'Weekly stock planning',
        'Private labeling & marketing kit'
      ]
    }
  ];

  const wholesaleWhatsAppUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Panji Tea! I am interested in your Wholesale Partnership Program and bulk pricing.'
  )}`;

  return (
    <section id="wholesale" className="pw-wholesale">
      <div className="pw-container">
        {/* Section Header */}
        <ScrollReveal distance={22}>
          <div className="pw-header">
            <span className="pw-eyebrow">B2B &amp; Bulk Supply</span>
            <h2 className="pw-title">
              Wholesale <span className="pw-accent">Partnership Program</span>
            </h2>
            {/* <p className="pw-subtitle">
              Direct-sourced loose leaf teas and retail-ready packs built for cafés, hotels,
              restaurants, offices, and specialty stores.
            </p> */}
          </div>
        </ScrollReveal>

        {/* Overview Split */}
        <ScrollReveal delay={60} distance={28}>
          <div className="pw-overview-grid">
            <div className="pw-overview-copy">
              <h3>Why Choose Panji Tea Wholesale?</h3>
              <p>
                Whether you&apos;re a café, restaurant, hotel, office, or retail store, our wholesale
                program provides everything you need to offer premium tea to your customers. With over
                50 tea varieties available in convenient packet formats, we make it easy to stock and
                serve exceptional tea products.
              </p>

              <div className="pw-stats-row">
                <div className="pw-stat">
                  <span className="pw-stat-num">50+</span>
                  <span className="pw-stat-label">Tea Varieties</span>
                </div>
                <div className="pw-stat">
                  <span className="pw-stat-num">25+</span>
                  <span className="pw-stat-label">Countries Served</span>
                </div>
                <div className="pw-stat">
                  <span className="pw-stat-num">99.5%</span>
                  <span className="pw-stat-label">On-Time Delivery</span>
                </div>
              </div>
            </div>

            <div className="pw-overview-media">
              <img
                src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80"
                alt="Bulk tea packaging"
                loading="lazy"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Benefits Grid */}
        <ScrollReveal distance={28}>
          <div className="pw-subblock">
            <div className="pw-subhead">
              <h3>Wholesale Benefits</h3>
              <p>End-to-end support from estate sourcing to custom branded delivery.</p>
            </div>

            <div className="pw-benefits-grid">
              {benefits.map((benefit) => {
                const IconComponent = benefit.icon;
                return (
                  <article key={benefit.title} className="pw-benefit-card">
                    <div className="pw-benefit-icon">
                      <IconComponent />
                    </div>
                    <h4>{benefit.title}</h4>
                    <p>{benefit.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Mobile Quick Wholesale CTA (Hidden on Desktop; Pricing Tiers & Form hidden on Mobile) */}
        <div className="pw-mobile-cta-wrap">
          <a
            href={wholesaleWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pw-btn pw-btn-primary pw-mobile-cta-btn"
          >
            <FaWhatsapp />
            <span>Inquire Wholesale on WhatsApp</span>
          </a>
        </div>

        {/* Pricing Tiers (Desktop / Tablet View Only) */}
        <ScrollReveal distance={28} className="pw-desktop-only">
          <div className="pw-subblock">
            <div className="pw-subhead">
              <h3>Pricing Tiers</h3>
              <p>Transparent volume discounts scaled for growing hospitality and retail brands.</p>
            </div>

            <div className="pw-pricing-grid">
              {pricing.map((tier) => (
                <article
                  key={tier.tier}
                  className={`pw-pricing-card ${tier.featured ? 'is-featured' : ''} ${
                    selectedTier === tier.tier ? 'is-selected' : ''
                  }`}
                >
                  {tier.featured && <span className="pw-tier-badge">Most Popular</span>}

                  <div className="pw-pricing-top">
                    <h4>{tier.tier}</h4>
                    <div className="pw-tier-discount">{tier.discount}</div>
                    <div className="pw-tier-volume">{tier.volume}</div>
                  </div>

                  <ul className="pw-tier-features">
                    {tier.features.map((feature) => (
                      <li key={feature}>
                        <FiCheck />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className={`pw-btn ${tier.featured ? 'pw-btn-primary' : 'pw-btn-outline'}`}
                    onClick={() => handleSelectTier(tier)}
                  >
                    <span>Select {tier.tier}</span>
                    <FiArrowRight />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Structured B2B Inquiry Panel (Desktop / Tablet View Only) */}
        <ScrollReveal distance={28} className="pw-desktop-only">
          <div ref={formSectionRef} className="pw-inquiry-panel">
          <aside className="pw-inquiry-aside">
            <span className="pw-aside-eyebrow">Direct B2B Desk</span>
            <h3>Start Your Wholesale Partnership</h3>
            <p>
              Fill out the form and our wholesale specialists will send tailored bulk pricing within
              24 hours.
            </p>

            <ul className="pw-aside-list">
              <li>
                <FiCheckCircle />
                <span>24-hour custom quote turnaround</span>
              </li>
              <li>
                <FiCheckCircle />
                <span>Sample tasting kits available</span>
              </li>
              <li>
                <FiCheckCircle />
                <span>Private label &amp; custom pouch sizes</span>
              </li>
              <li>
                <FiCheckCircle />
                <span>Consistent year-round estate supply</span>
              </li>
            </ul>

            <a
              href={wholesaleWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pw-aside-whatsapp"
            >
              <FaWhatsapp />
              <span>Chat on WhatsApp</span>
            </a>
          </aside>

          <form onSubmit={handleSubmit} className="pw-form">
            <div className="pw-form-mobile-head">
              <h3>Start Your Wholesale Partnership</h3>
              <p>Fill out the form below to send your inquiry directly on WhatsApp.</p>
            </div>

            {submitState.text && (
              <div
                className={`pw-form-alert ${
                  submitState.type === 'success' ? 'is-success' : 'is-error'
                }`}
              >
                <span>{submitState.text}</span>
                {submitState.whatsappUrl && (
                  <a
                    href={submitState.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pw-alert-wa-link"
                  >
                    Open WhatsApp
                  </a>
                )}
              </div>
            )}

            <div className="pw-form-row">
              <div className="pw-field">
                <label htmlFor="companyName">Company Name *</label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="e.g. Aroma Café Group"
                  required
                />
              </div>

              <div className="pw-field">
                <label htmlFor="contactName">Contact Name *</label>
                <input
                  type="text"
                  id="contactName"
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                />
              </div>
            </div>

            <div className="pw-form-row">
              <div className="pw-field">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="business@company.com"
                  required
                />
              </div>

              <div className="pw-field">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98XXX XXXXX"
                  required
                />
              </div>
            </div>

            <div className="pw-form-row">
              <div className="pw-field">
                <label htmlFor="businessType">Business Type *</label>
                <select
                  id="businessType"
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Business Type</option>
                  <option value="cafe">Café / Restaurant</option>
                  <option value="hotel">Hotel / Resort</option>
                  <option value="office">Office / Corporate</option>
                  <option value="retail">Retail Store</option>
                  <option value="distributor">Distributor</option>
                  <option value="other">Other</option>
                </select>

                {formData.businessType === 'other' && (
                  <input
                    type="text"
                    id="businessTypeOther"
                    name="businessTypeOther"
                    value={formData.businessTypeOther}
                    onChange={handleChange}
                    placeholder="Please specify your business type"
                    className="pw-conditional-input"
                    required
                  />
                )}
              </div>

              <div className="pw-field">
                <label htmlFor="monthlyVolume">Estimated Monthly Volume</label>
                <select
                  id="monthlyVolume"
                  name="monthlyVolume"
                  value={formData.monthlyVolume}
                  onChange={handleChange}
                >
                  <option value="">Select Volume</option>
                  <option value="5-10">5–10 packets</option>
                  <option value="10-20">10–20 packets</option>
                  <option value="20-40">20–40 packets</option>
                  <option value="50-100">50–100 packets</option>
                  <option value="more">More than 100 packets</option>
                </select>

                {formData.monthlyVolume === 'more' && (
                  <input
                    type="number"
                    id="monthlyVolumeCustom"
                    name="monthlyVolumeCustom"
                    value={formData.monthlyVolumeCustom}
                    onChange={handleChange}
                    placeholder="Enter estimated packets/month"
                    className="pw-conditional-input"
                    min="101"
                    required
                  />
                )}
              </div>
            </div>

            <div className="pw-field">
              <label htmlFor="message">Additional Information</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                placeholder="Tell us about your preferred tea varieties, gram sizes, or custom packaging goals..."
              />
            </div>

            <button type="submit" className="pw-btn pw-btn-primary pw-submit-btn">
              <FaWhatsapp />
              <span>Send Inquiry on WhatsApp</span>
            </button>
          </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Wholesale;
