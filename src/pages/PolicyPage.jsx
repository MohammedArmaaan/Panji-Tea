import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  FiShield,
  FiAlertTriangle,
  FiTruck,
  FiLock,
  FiFileText,
  FiInfo,
  FiHelpCircle,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiArrowRight,
  FiChevronDown,
  FiMail,
  FiPackage,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import ScrollReveal from '../components/ScrollReveal';
import { WHATSAPP_NUMBER } from '../data/products';
import './PolicyPage.css';

const POLICY_TABS = [
  { key: 'return', label: 'Return Policy', to: '/return-policy', icon: FiShield },
  { key: 'shipping', label: 'Shipping Policy', to: '/shipping-policy', icon: FiTruck },
  { key: 'privacy', label: 'Privacy Policy', to: '/privacy-policy', icon: FiLock },
  { key: 'terms', label: 'Terms of Service', to: '/terms-of-service', icon: FiFileText },
  { key: 'cookies', label: 'Cookie Policy', to: '/cookie-policy', icon: FiInfo },
  { key: 'faq', label: 'FAQ & Support', to: '/faq', icon: FiHelpCircle },
];

const POLICY_DATA = {
  return: {
    badge: 'Store Policy • Updated June 2026',
    title: 'Strict No-Return Policy',
    subtitle:
      'Because specialty tea is a perishable food-grade agricultural product, Panji Tea enforces a strict No-Return Policy. Returns or replacements are ONLY accepted if the delivered product is expired or damaged.',
    highlights: [
      { label: 'Policy Rule', value: 'Strict No-Return' },
      { label: 'Exceptions', value: 'Expired or Damaged Only' },
      { label: 'Claim Window', value: 'Within 48 Hours of Delivery' },
    ],
    strictBanner: {
      title: 'Important: Strict No-Return Policy (Expired or Damaged Products Only)',
      summary:
        'To safeguard hygiene, purity, and freshness for every customer, we cannot accept returns, refunds, or exchanges once a tea pack leaves our facility — EXCEPT under the two verified conditions below.',
      allowed: [
        'Product arrived past its printed Expiry / Best Before date.',
        'Outer caddy, foil pouch, or seal arrived physically torn, punctured, crushed, or leaking due to transit damage.',
        'Incorrect weight or wrong SKU dispatched compared to your confirmed order invoice (unopened pack).',
      ],
      notAllowed: [
        'Change of mind or personal preference regarding aroma, flavor, or strength.',
        'Opened, unsealed, brewed, or partially consumed tea packs.',
        'Incorrect variant size (50g / 100g / 250g / 500g) mistakenly selected by the buyer during checkout.',
        'Claims submitted after 48 hours of delivery or without photo/video evidence.',
      ],
    },
    claimSteps: [
      {
        step: '01',
        title: 'Capture Clear Proof',
        text: 'Record an unedited unboxing video or sharp photos clearly showing the outer shipping label, tampered/damaged seal, or the printed expiry date on the pack.',
      },
      {
        step: '02',
        title: 'Report Within 48 Hours',
        text: 'Send your Order ID, batch code, and media proof within 48 hours of delivery via WhatsApp or email to info@panjitea.com.',
      },
      {
        step: '03',
        title: 'Quality Verification',
        text: 'Our quality assurance and logistics team audits your batch number and dispatch records within 1 to 2 business days.',
      },
      {
        step: '04',
        title: 'Replacement or Refund',
        text: 'Approved claims receive a fresh replacement dispatch at zero extra cost, or a full refund processed to your original payment method within 3 to 5 business days.',
      },
    ],
    sections: [
      {
        title: '1. Food Safety & Hygienic Freshness Standard',
        paragraphs: [
          'Every Panji Tea pouch is nitrogen-flushed and hermetically sealed immediately after small-batch grading to lock in volatile aromatics and protect against humidity. Because loose leaf tea absorbs ambient moisture and odors rapidly once unsealed or reshipped, returned food products cannot legally or hygienically be restocked.',
          'Accordingly, Panji Tea operates a strict No-Return Policy across all retail, sampler, and gift collections.',
        ],
      },
      {
        title: '2. Verified Conditions Eligible for Return or Replacement',
        paragraphs: [
          'We stand 100% behind the batch quality and transit integrity of every parcel we dispatch. An order qualifies for replacement or refund ONLY if:',
        ],
        bullets: [
          'Expired Item: The delivered tea pouch or tin bears a printed Best Before / Expiry date that had already passed on or before the delivery timestamp.',
          'Damaged on Arrival: The primary barrier pouch, zip seal, glass bottle, or storage caddy arrived ripped, punctured, water-soaked, or crushed, compromising product usability.',
        ],
      },
      {
        title: '3. Non-Returnable Scenarios & Refused Deliveries',
        paragraphs: [
          'Returns or refunds will not be processed in the following cases:',
        ],
        bullets: [
          'Subjective dissatisfaction with taste notes, infusion strength, or astringency.',
          'Failure to store opened tea in an airtight container away from sunlight and moisture after delivery.',
          'Damage caused after delivery by improper handling, storage, or third-party courier forwarding arranged by the customer.',
          'Requests raised more than 48 hours after courier delivery confirmation.',
        ],
      },
      {
        title: '4. Wholesale & Bulk B2B Shipments',
        paragraphs: [
          'For wholesale cafes, hotels, restaurants, and retail stockists, pallet or master-carton transit damage must be documented on the courier Delivery Receipt (POD) at the time of unloading and reported with photographs to wholesale@panjitea.com within 48 hours.',
          'Approved bulk claims are credited or replaced strictly for expired or transit-damaged cartons.',
        ],
      },
    ],
  },
  shipping: {
    badge: 'Logistics & Fulfillment • Panji Tea',
    title: 'Shipping & Delivery Policy',
    subtitle:
      'Packed fresh to order in aroma-locked pouches and dispatched swiftly from our climate-controlled tea facility straight to your doorstep.',
    highlights: [
      { label: 'Dispatch Time', value: '24 – 48 Business Hours' },
      { label: 'Standard Transit', value: '3 – 6 Business Days' },
      { label: 'Protective Pack', value: 'Food-Grade Moisture Seal' },
    ],
    sections: [
      {
        title: '1. Order Processing & Freshness Packing',
        paragraphs: [
          'Orders confirmed before 2:00 PM IST/local dispatch cutoff on Monday through Saturday are packed the same day and handed to our courier partners within 24 to 48 business hours. Orders placed on Sundays or public holidays begin processing the following working morning.',
        ],
      },
      {
        title: '2. Estimated Delivery Timelines',
        paragraphs: [
          'Delivery duration depends on your shipping destination and service tier:',
        ],
        bullets: [
          'Metro & Tier-1 Cities: 2 to 4 business days post-dispatch.',
          'Rest of Country / Regional Zones: 4 to 7 business days post-dispatch.',
          'Wholesale Bulk & Custom Private Label Orders: Scheduled via freight partner with timeline shared upon invoice confirmation.',
        ],
      },
      {
        title: '3. Order Tracking & Delivery Verification',
        paragraphs: [
          'Once your parcel leaves our warehouse, you will receive tracking details via WhatsApp or email. Please ensure someone is available at the delivery address to receive the parcel safely.',
          'If you notice outer carton crushing or moisture seepage at the doorstep, capture photos immediately and contact us under our Return & Replacement Policy within 48 hours.',
        ],
      },
      {
        title: '4. Address Accuracy & Undelivered Parcels',
        paragraphs: [
          'Please double-check your pin code, street address, and reachable WhatsApp/phone number before confirming your order. Courier re-routing charges due to incomplete addresses or repeated unreachable delivery attempts may delay fulfillment.',
        ],
      },
    ],
  },
  privacy: {
    badge: 'Data Protection • Panji Tea',
    title: 'Privacy Policy',
    subtitle:
      'We respect your privacy as much as we care for the purity of our tea. Read how Panji Tea collects, safeguards, and uses your personal details responsibly.',
    highlights: [
      { label: 'Data Selling', value: 'Never Sold to Third Parties' },
      { label: 'Usage Scope', value: 'Order & Quality Support' },
      { label: 'Privacy Contact', value: 'info@panjitea.com' },
    ],
    sections: [
      {
        title: '1. Information We Collect',
        paragraphs: [
          'When you explore Panji Tea, prepare a shopping bag or WhatsApp order, or submit a Wholesale or Contact inquiry, we may collect only the details necessary to serve your request:',
        ],
        bullets: [
          'Identity & Contact Details: Your name, phone / WhatsApp number, email address, and business name (for B2B inquiries).',
          'Delivery Information: Street address, city, postal code, and preferred delivery notes.',
          'Order & Preference Data: Selected tea varieties, pack sizes (50g, 100g, 250g, 500g), cart items, and wishlist selections stored locally on your browser.',
        ],
      },
      {
        title: '2. How We Use Your Information',
        paragraphs: [
          'Your data is used strictly to fulfill legitimate customer operations:',
        ],
        bullets: [
          'Confirming direct orders, issuing invoices, and coordinating courier delivery.',
          'Preparing tailored wholesale quotes, sample kits, and hospitality supply schedules.',
          'Verifying batch traceability and inspecting damage or expiry claims under our Return Policy.',
          'Responding to customer questions submitted through our Contact or WhatsApp channels.',
        ],
      },
      {
        title: '3. Data Sharing & Third-Party Services',
        paragraphs: [
          'Panji Tea never sells, rents, or trades your personal information with external marketers or data brokers. Essential shipping details (recipient name, phone, and address) are shared solely with trusted logistics couriers for parcel delivery.',
          'When you initiate an order or inquiry via WhatsApp, your message content is governed by end-to-end WhatsApp messaging standards.',
        ],
      },
      {
        title: '4. Your Rights & Data Requests',
        paragraphs: [
          'You may request access to, correction of, or deletion of your order contact records at any time by writing to info@panjitea.com. We honor verified requests promptly within 7 business days.',
        ],
      },
    ],
  },
  terms: {
    badge: 'Legal Agreement • Panji Tea',
    title: 'Terms of Service',
    subtitle:
      'These Terms of Service govern your use of the Panji Tea storefront, direct WhatsApp ordering desk, wholesale inquiries, and product purchases.',
    highlights: [
      { label: 'Effective Date', value: '2026 Edition' },
      { label: 'Order Channel', value: 'Direct Web & WhatsApp' },
      { label: 'Returns Rule', value: 'Expired / Damaged Only' },
    ],
    sections: [
      {
        title: '1. Acceptance of Terms',
        paragraphs: [
          'By accessing or browsing the Panji Tea website, preparing an order via our Bag, or submitting a Wholesale or Contact inquiry, you confirm that you accept and agree to abide by these Terms of Service and our accompanying policies.',
        ],
      },
      {
        title: '2. Product Information, Pack Weights & Pricing',
        paragraphs: [
          'We strive to present every botanical description, caffeine profile, pack weight (50g, 100g, 250g, 500g), and discounted price accurately. Because tea is a natural single-origin agricultural harvest, subtle seasonal variations in leaf appearance and infusion hue may occur between harvests.',
          'All listed prices are subject to update prior to order confirmation. Discount percentages reflect active seasonal promotional pricing per pack variant.',
        ],
      },
      {
        title: '3. Strict No-Return Agreement',
        paragraphs: [
          'All confirmed tea orders are bound by our Strict No-Return Policy. Purchases are final once dispatched and are eligible for return, replacement, or refund ONLY if delivered expired or physically damaged, provided verified unboxing proof is submitted within 48 hours of delivery.',
        ],
      },
      {
        title: '4. Intellectual Property',
        paragraphs: [
          'All Panji Tea branding, logo marks, curated blend names, product photography, descriptions, and visual design elements remain the proprietary intellectual property of Panji Tea and may not be reproduced or redistributed for commercial use without written consent.',
        ],
      },
      {
        title: '5. Limitation of Liability',
        paragraphs: [
          'Panji Tea guarantees food-grade packaging and accurate harvest grading up to handover to our logistics partners. In any verified dispute regarding a damaged or expired item, our maximum liability shall not exceed the invoice value of the affected product.',
        ],
      },
    ],
  },
  cookies: {
    badge: 'Browser Storage & Preferences • Panji Tea',
    title: 'Cookie Policy',
    subtitle:
      'Learn how Panji Tea uses lightweight cookies and local browser storage to preserve your Shopping Bag, Wishlist, and browsing experience cleanly.',
    highlights: [
      { label: 'Essential Storage', value: 'Bag & Wishlist Sync' },
      { label: 'Ad Trackers', value: 'Zero Ad-Tracking Cookies' },
      { label: 'User Control', value: 'Clear Anytime' },
    ],
    sections: [
      {
        title: '1. What Cookies & Local Storage Do Here',
        paragraphs: [
          'Cookies and browser localStorage keys are tiny text records stored by your browser so that Panji Tea remembers your selected tea packs and saved items across page transitions.',
        ],
      },
      {
        title: '2. Strictly Necessary & Functional Storage',
        paragraphs: [
          'We prioritize lightweight functional storage rather than invasive behavioral profiling:',
        ],
        bullets: [
          'Shopping Bag State (panji_tea_cart): Keeps your chosen tea varieties, gram weights, and quantities ready while you browse different pages.',
          'Wishlist Persistence (panji_tea_wishlist): Saves your favorite blends so they stay bookmarked when you return.',
          'Embedded Map & Essential Media: Standard technical tokens used by interactive maps on our Contact and Footer sections.',
        ],
      },
      {
        title: '3. Zero Third-Party Advertising Trackers',
        paragraphs: [
          'Panji Tea does not deploy invasive cross-site retargeting beacons or sell behavioral clickstream analytics to advertising networks.',
        ],
      },
      {
        title: '4. Managing or Clearing Cookies',
        paragraphs: [
          'You can inspect, restrict, or clear browser cookies and local site data at any moment from your browser Privacy & Security settings. Clearing site storage will simply reset your active Bag and saved Wishlist items.',
        ],
      },
    ],
  },
  faq: {
    badge: 'Help Desk • Panji Tea',
    title: 'Frequently Asked Questions',
    subtitle:
      'Clear answers on ordering via WhatsApp, freshness packaging, strict return eligibility, brewing guidance, and wholesale partnerships.',
    highlights: [
      { label: 'Support Response', value: 'Same Business Day' },
      { label: 'Return Eligibility', value: 'Expired / Damaged Only' },
      { label: 'Direct Desk', value: '+91 98248 77666' },
    ],
    faqs: [
      {
        question: 'What is Panji Tea’s Return & Replacement Policy?',
        answer:
          'Panji Tea follows a strict No-Return Policy because tea is an aromatic perishable food product. Once dispatched, items cannot be returned for taste preference, change of mind, or wrong pack weight chosen by the customer. We ONLY accept returns or issue free replacements if the delivered product is expired on arrival or physically damaged in transit—provided clear unboxing photo/video proof is shared within 48 hours of delivery.',
      },
      {
        question: 'How do I report a damaged or expired product?',
        answer:
          'Take clear photos or an unedited unboxing video showing the shipping label, outer damage, or expiry date print within 48 hours of delivery. Tap "Chat on WhatsApp" below or email info@panjitea.com with your Order ID. After quality team verification (1–2 business days), we ship a fresh replacement or issue a full refund.',
      },
      {
        question: 'How do I order Panji Tea via WhatsApp?',
        answer:
          'Click "Order on WhatsApp" on any product card or product detail page—or add multiple blends and gram sizes to your top Bag drawer and press "Checkout on WhatsApp". A structured message with your exact tea names, pack weights, quantities, and total price opens ready to send.',
      },
      {
        question: 'What pack sizes are available and how many cups do they brew?',
        answer:
          'Every loose leaf blend is available in 50g (approx. 20 cups), 100g (approx. 40 cups), 250g (approx. 100 cups), and 500g (approx. 200 cups) airtight aroma-seal packs, while specialty Iced Tea blends are offered in convenient brew packs.',
      },
      {
        question: 'Do you offer wholesale and custom café / hospitality supply?',
        answer:
          'Yes! Visit our Wholesale page to submit your business inquiry—including café, hotel, restaurant, office pantry, or retail distributor volumes. Submitting the form opens a structured WhatsApp inquiry straight to our B2B desk with 24-hour custom quote turnaround.',
      },
      {
        question: 'How should I store Panji Tea to maintain freshness?',
        answer:
          'Keep your Panji Tea pouch tightly resealed inside an opaque, airtight container in a cool, dry cupboard away from direct sunlight, stove steam, and strong kitchen spices. Properly stored loose leaf tea preserves peak aromatics for 18 to 24 months.',
      },
    ],
  },
};

const FaqAccordion = ({ items }) => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="pp-faq-list">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.question}
            className={`pp-faq-item ${isOpen ? 'open' : ''}`}
          >
            <button
              type="button"
              className="pp-faq-trigger"
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
            >
              <span>{item.question}</span>
              <FiChevronDown className="pp-faq-chevron" />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <Motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="pp-faq-body-wrap"
                >
                  <div className="pp-faq-body">
                    <p>{item.answer}</p>
                  </div>
                </Motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

const PolicyPage = ({ type = 'return' }) => {
  const policy = POLICY_DATA[type] || POLICY_DATA.return;

  const supportMessage = `Hello Panji Tea Support! I have a question regarding your ${policy.title}.`;
  const claimMessage =
    'Hello Panji Tea Support! I need to report an expired or damaged product delivery (within 48 hours of delivery). Order ID: ';
  const activeWaUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    type === 'return' ? claimMessage : supportMessage
  )}`;

  return (
    <div className="pp-page">
      {/* Dark Forest Hero Banner */}
      <section className="pp-hero">
        <div className="pp-hero-inner">
          <div className="pp-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Policies &amp; Support</span>
            <span>/</span>
            <span className="current">{policy.title}</span>
          </div>

          <Motion.div
            key={`hero-${type}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pp-hero-content"
          >
            <span className="pp-badge">{policy.badge}</span>
            <h1>{policy.title}</h1>
            <p className="pp-hero-subtitle">{policy.subtitle}</p>

            <div className="pp-highlights">
              {policy.highlights.map((item) => (
                <div key={item.label} className="pp-highlight-pill">
                  <span className="pp-hp-label">{item.label}</span>
                  <strong className="pp-hp-val">{item.value}</strong>
                </div>
              ))}
            </div>
          </Motion.div>
        </div>
      </section>

      {/* Policy Navigation Tabs */}
      <div className="pp-tabs-bar">
        <div className="pp-tabs-inner" role="navigation" aria-label="Policy Navigation">
          {POLICY_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.key === type;
            return (
              <Link
                key={tab.key}
                to={tab.to}
                className={`pp-tab-link ${active ? 'active' : ''}`}
              >
                <Icon className="pp-tab-icon" />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <section className="pp-body-section">
        <div className="pp-container">
          {/* Strict No-Return Policy Callout Box (Return Policy only) */}
          {policy.strictBanner && (
            <ScrollReveal distanceY={20}>
              <div className="pp-strict-card">
                <div className="pp-strict-head">
                  <div className="pp-strict-icon">
                    <FiAlertTriangle />
                  </div>
                  <div>
                    <span className="pp-strict-kicker">STRICT STORE POLICY</span>
                    <h2>{policy.strictBanner.title}</h2>
                    <p>{policy.strictBanner.summary}</p>
                  </div>
                </div>

                <div className="pp-compare-grid">
                  <div className="pp-compare-box eligible">
                    <h3>
                      <FiCheckCircle className="pp-cmp-ico" /> Accepted Exceptions Only
                    </h3>
                    <ul>
                      {policy.strictBanner.allowed.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pp-compare-box ineligible">
                    <h3>
                      <FiXCircle className="pp-cmp-ico" /> Strictly Non-Returnable
                    </h3>
                    <ul>
                      {policy.strictBanner.notAllowed.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          )}

          {/* 4-Step Claim Procedure (Return Policy only) */}
          {policy.claimSteps && (
            <ScrollReveal distanceY={22} delay={0.05}>
              <div className="pp-steps-block">
                <div className="pp-section-heading">
                  <span className="pp-eyebrow">
                    <FiClock /> CLAIM RESOLUTION TIMELINE
                  </span>
                  <h2>How to Claim an Expired or Damaged Delivery</h2>
                </div>
                <div className="pp-steps-grid">
                  {policy.claimSteps.map((st, idx) => (
                    <Motion.div
                      key={st.step}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.12 }}
                      transition={{ duration: 0.42, delay: idx * 0.06 }}
                      className="pp-step-card"
                    >
                      <span className="pp-step-num">{st.step}</span>
                      <h3>{st.title}</h3>
                      <p>{st.text}</p>
                    </Motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          )}

          {/* Policy Document Sections */}
          {policy.sections && (
            <div className="pp-sections-stack">
              {policy.sections.map((sec, idx) => (
                <Motion.article
                  key={sec.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.08 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="pp-doc-card"
                >
                  <h2>{sec.title}</h2>
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {sec.bullets && (
                    <ul className="pp-doc-list">
                      {sec.bullets.map((b) => (
                        <li key={b}>
                          <FiCheckCircle className="pp-list-ico" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Motion.article>
              ))}
            </div>
          )}

          {/* FAQ Accordion (FAQ page only) */}
          {policy.faqs && (
            <ScrollReveal distanceY={20}>
              <div className="pp-faq-wrapper">
                <FaqAccordion key={type} items={policy.faqs} />
              </div>
            </ScrollReveal>
          )}

          {/* Support & Claim CTA Strip */}
          <ScrollReveal distanceY={20} delay={0.06}>
            <div className="pp-support-cta">
              <div className="pp-support-info">
                <div className="pp-support-icon">
                  <FiPackage />
                </div>
                <div>
                  <h3>
                    {type === 'return'
                      ? 'Need to Report an Expired or Damaged Order?'
                      : 'Still Have Questions About Our Policies?'}
                  </h3>
                  <p>
                    {type === 'return'
                      ? 'Message our quality support desk directly on WhatsApp with your Order ID and unboxing video/photo within 48 hours of delivery.'
                      : 'Our customer care team in Jamalpur, Ahmedabad is available Monday–Saturday, 8:00 AM – 10:00 PM (and Sundays) to help with orders, wholesale supply, or product queries.'}
                  </p>
                </div>
              </div>

              <div className="pp-support-actions">
                <a
                  href={activeWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pp-btn-whatsapp"
                >
                  <FaWhatsapp />
                  <span>
                    {type === 'return' ? 'Report Claim on WhatsApp' : 'Chat on WhatsApp'}
                  </span>
                </a>
                <Link to="/contact" className="pp-btn-secondary">
                  <FiMail />
                  <span>Contact Desk</span>
                  <FiArrowRight />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default PolicyPage;
