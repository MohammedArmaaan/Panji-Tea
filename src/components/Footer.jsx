import React from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiChevronRight,
  FiArrowUpRight,
  FiShield,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { WHATSAPP_NUMBER } from '../data/products';
import { BUSINESS_INFO } from '../data/business';
import './Footer.css';

const EXPLORE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Teas & Blends', to: '/products' },
  { label: 'Wholesale B2B', to: '/wholesale' },
  { label: 'Contact Desk', to: '/contact' },
];

const POLICY_LINKS = [
  { label: 'Return Policy', to: '/return-policy' },
  { label: 'Shipping Policy', to: '/shipping-policy' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Service', to: '/terms-of-service' },
  { label: 'Cookie Policy', to: '/cookie-policy' },
  { label: 'FAQ & Support', to: '/faq' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const columnVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Footer = () => {
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Panji Tea! I would like to know more about your loose leaf tea blends and ordering options.'
  )}`;

  const mapEmbedUrl = BUSINESS_INFO.mapEmbedUrl;
  const mapDirectionsUrl = BUSINESS_INFO.mapDirectionsUrl;

  return (
    <footer className="pf-footer">
      <div className="pf-inner">
        <Motion.div
          className="pf-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.05 }}
        >
          {/* Column 1: Brand & Contact Info */}
          <Motion.div variants={columnVariants} className="pf-col pf-col-brand">
            <Link to="/" className="pf-brand-link">
              <div className="pf-logo-frame">
                <img
                  src="/images/download.png"
                  alt="Panji Tea Logo"
                  className="pf-logo-img"
                />
              </div>
              <div className="pf-brand-text">
                <span className="pf-brand-name">Panji Tea</span>
                {/* <span className="pf-brand-tagline">Small-Batch Loose Leaf</span> */}
              </div>
            </Link>

            <p className="pf-brand-desc">
              {BUSINESS_INFO.legalName} in Jamalpur, Ahmedabad — offering fresh
              loose leaf teas, CTC chai patti, Assam estates, and wholesale tea
              packs crafted for everyday and commercial brewing.
            </p>

            <div className="pf-contact-list">
              <a href={`tel:+${BUSINESS_INFO.whatsappNumber}`} className="pf-contact-row">
                <FiPhone className="pf-contact-ico" />
                <span>{BUSINESS_INFO.whatsappDisplay}</span>
              </a>
              <a href={`mailto:${BUSINESS_INFO.email}`} className="pf-contact-row">
                <FiMail className="pf-contact-ico" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
              <div className="pf-contact-row">
                <FiClock className="pf-contact-ico" />
                <span>{BUSINESS_INFO.hoursShort}</span>
              </div>
            </div>

            <Motion.a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pf-wa-btn"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaWhatsapp className="pf-wa-ico" />
              <span>Order &amp; Support on WhatsApp</span>
            </Motion.a>
          </Motion.div>

          {/* Column 2: Explore */}
          <Motion.div variants={columnVariants} className="pf-col pf-col-links">
            <h3 className="pf-col-title">Explore</h3>
            <ul className="pf-nav-list">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="pf-nav-link">
                    <FiChevronRight className="pf-link-arrow" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Motion.div>

          {/* Column 3: Store Policies & Support */}
          <Motion.div variants={columnVariants} className="pf-col pf-col-links">
            <h3 className="pf-col-title">Policies &amp; Support</h3>
            <ul className="pf-nav-list">
              {POLICY_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="pf-nav-link">
                    <FiChevronRight className="pf-link-arrow" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Motion.div>

          {/* Column 4: Store Location Map */}
          <Motion.div variants={columnVariants} className="pf-col pf-col-map">
            <h3 className="pf-col-title">Our Location</h3>
            <div className="pf-map-card">
              <div className="pf-map-frame">
                <iframe
                  src={mapEmbedUrl}
                  title="Panji Tea Location Map"
                  width="100%"
                  height="100%"
                  loading="eager"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="pf-map-meta">
                <div className="pf-map-address">
                  <FiMapPin className="pf-map-pin" />
                  <div>
                    <strong>{BUSINESS_INFO.legalName} — Jamalpur</strong>
                    <span>{BUSINESS_INFO.fullAddress}</span>
                  </div>
                </div>
                <a
                  href={mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pf-directions-link"
                >
                  <span>Directions</span>
                  <FiArrowUpRight />
                </a>
              </div>
            </div>
          </Motion.div>
        </Motion.div>

        {/* Full-Width Strict Policy Strip */}
        <Link to="/return-policy" className="pf-strict-note">
          <FiShield className="pf-strict-ico" />
          <span>
            Strict No-Return Policy: Returns or replacements are accepted ONLY if
             expired or physically damaged within 48 hours.
          </span>
        </Link>

        {/* Bottom Copyright & Developer Credit Bar */}
        <Motion.div
          className="pf-bottom"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="pf-copy">&copy; 2026 Panji Tea. All rights reserved.</p>

          <p className="pf-credit">
            Designed &amp; Developed by{' '}
            <a
              href="https://portfolio-two-orpin-iduwz1b5z1.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Mohammed Armaan Dhakkanjiwala
            </a>
          </p>

          <div className="pf-bottom-links">
            <Link to="/return-policy">Returns</Link>
            <Link to="/privacy-policy">Privacy</Link>
            <Link to="/terms-of-service">Terms</Link>
            <Link to="/cookie-policy">Cookies</Link>
            <button
              type="button"
              className="pf-cookie-trigger"
              onClick={() =>
                window.dispatchEvent(new Event('panji-open-consent'))
              }
            >
              Cookie Settings
            </button>
          </div>
        </Motion.div>
      </div>
    </footer>
  );
};

export default Footer;
