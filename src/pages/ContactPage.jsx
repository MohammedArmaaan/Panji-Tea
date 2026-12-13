import React, { useState } from 'react';
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiArrowUpRight,
  FiStar,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import ScrollReveal from '../components/ScrollReveal';
import { BUSINESS_INFO } from '../data/business';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');
    setSubmitStatus('');

    const formPayload = {
      access_key: '1e6d8509-6b4d-4dc7-bf46-efa9b42714d3',
      subject: formData.subject || 'Contact Form Submission',
      ...formData
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(formPayload)
      });
      const result = await response.json();

      if (result.success) {
        setSubmitMessage('Thank you for your message! We will get back to you soon.');
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitMessage('There was an error submitting your form. Please try again.');
        setSubmitStatus('error');
      }
    } catch {
      setSubmitMessage('There was an error submitting your form. Please try again.');
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Panji Tea! I would like to inquire about tea orders or wholesale pricing.'
  )}`;

  return (
    <div className="panji-theme-page">
      <div className="panji-container">
        
        {/* Title Section (Matches 'Our Story' Heading) */}
        <ScrollReveal initialVisible distance={20}>
          <section className="page-header">
            <h1 className="theme-heading">Contact {BUSINESS_INFO.legalName}</h1>
            <p className="theme-subtitle">
              Visit our flagship depot in Jamalpur, Ahmedabad or message us directly on WhatsApp for retail packs, CTC varieties, and wholesale supply.
            </p>
            <hr className="theme-divider" />
          </section>
        </ScrollReveal>

        <ScrollReveal delay={60} distance={26}>
          <div className="content-grid">
          
          {/* Left Column: Contact Details */}
          <div className="contact-info-section">
            <div>
              <h2 className="section-title">Get In Touch</h2>
              <p className="section-desc">
                Whether you are picking up fresh tea packs for your home or sourcing bulk CTC and loose leaf tea for your business in Ahmedabad or pan-India, our team is ready to assist.
              </p>
            </div>

            <div className="info-cards">
              <div className="info-card">
                <span className="contact-icon-badge">
                  <FiMapPin />
                </span>
                <div>
                  <h3>Visit Our Depot</h3>
                  <p>
                    {BUSINESS_INFO.addressLine1}
                    <br />
                    {BUSINESS_INFO.addressLine2}
                    <br />
                    {BUSINESS_INFO.cityStatePin}
                  </p>
                  <a
                    href={BUSINESS_INFO.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="info-inline-link"
                  >
                    <span>Open in Google Maps</span>
                    <FiArrowUpRight />
                  </a>
                </div>
              </div>

              <div className="info-card">
                <span className="contact-icon-badge">
                  <FiPhone />
                </span>
                <div>
                  <h3>WhatsApp &amp; Inquiries</h3>
                  <p>
                    <a href={`tel:+${BUSINESS_INFO.whatsappNumber}`} className="info-phone-link">
                      {BUSINESS_INFO.whatsappDisplay}
                    </a>
                    <br />
                    {BUSINESS_INFO.hoursDetailed[0]}
                    <br />
                    {BUSINESS_INFO.hoursDetailed[1]}
                  </p>
                </div>
              </div>

              <div className="info-card">
                <span className="contact-icon-badge">
                  <FiMail />
                </span>
                <div>
                  <h3>Email &amp; Trade Desk</h3>
                  <p>
                    {BUSINESS_INFO.email}
                    <br />
                    {BUSINESS_INFO.wholesaleEmail}
                  </p>
                  <a
                    href={BUSINESS_INFO.justdialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="info-inline-link"
                  >
                    <FiStar />
                    <span>
                      Rated {BUSINESS_INFO.justdialRating} / 5 ({BUSINESS_INFO.justdialReviewCount}{' '}
                      Reviews) on Justdial
                    </span>
                    <FiArrowUpRight />
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-quick-actions">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-wa-cta"
              >
                <FaWhatsapp />
                <span>Chat on WhatsApp ({BUSINESS_INFO.whatsappDisplay})</span>
              </a>
            </div>

            {/* Stats Row */}
            <div className="mini-stats">
              <div className="stat-item">
                <span className="stat-number">{BUSINESS_INFO.justdialRating}★</span>
                <span className="stat-label">Justdial Rating</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">380001</span>
                <span className="stat-label">Jamalpur, Ahmedabad</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">
                  <FiClock style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                  Daily
                </span>
                <span className="stat-label">Open All Week</span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Form */}
          <div className="form-section">
            <div className="form-card">
              <h3 className="form-title">Send a Message</h3>
              
              <form onSubmit={handleSubmit}>
                {submitMessage && (
                  <div className={`status-message ${submitStatus}`}>
                    {submitMessage}
                  </div>
                )}
                
                <div className="input-group">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your Name"
                  />
                </div>
                
                <div className="input-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                  />
                </div>
                
                <div className="input-group">
                  <label>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Inquiry Topic"
                  />
                </div>
                
                <div className="input-group">
                  <label>Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    required
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                
                <button type="submit" className="theme-btn" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>

        </div>
        </ScrollReveal>

        {/* Embedded Jamalpur, Ahmedabad Location Map */}
        <ScrollReveal delay={90} distance={24}>
          <div className="contact-map-block">
            <div className="contact-map-head">
              <div>
                <span className="contact-map-kicker">STORE LOCATION MAP</span>
                <h2>Find Us in Jamalpur, Ahmedabad</h2>
                <p>{BUSINESS_INFO.fullAddress}</p>
              </div>
              <a
                href={BUSINESS_INFO.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-map-btn"
              >
                <span>Get Directions</span>
                <FiArrowUpRight />
              </a>
            </div>
            <div className="contact-map-frame">
              <iframe
                src={BUSINESS_INFO.mapEmbedUrl}
                title="Panji Tea Depo Jamalpur Ahmedabad Map"
                width="100%"
                height="100%"
                loading="eager"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default ContactPage;