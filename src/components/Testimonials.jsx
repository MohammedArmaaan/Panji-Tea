import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import {
  FiStar,
  FiCheckCircle,
  FiArrowLeft,
  FiArrowRight,
  FiExternalLink,
  FiMapPin,
} from 'react-icons/fi';
import ScrollReveal from './ScrollReveal';
import { BUSINESS_INFO, VERIFIED_DIRECTORY_RATINGS } from '../data/business';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './Testimonials.css';

const VERIFIED_FEEDBACK_HIGHLIGHTS = [
  {
    id: 1,
    initials: 'JD',
    source: 'Justdial Verified Listing',
    category: 'CTC & Assam Leaf Quality',
    location: 'Jamalpur, Ahmedabad 380001',
    rating: 5,
    quote:
      'Repeatedly praised by local Ahmedabad buyers for best-quality CTC tea powder, rich brisk liquor, and fresh loose-leaf Assam blends suited for daily and commercial brewing.',
    highlight: '4.8 / 5 Justdial Rating',
  },
  {
    id: 2,
    initials: 'KM',
    source: 'Khamasa Local Patrons',
    category: 'Retail Counter & Landmarks',
    location: 'Opp. Pili Building, Jamalpur',
    rating: 5,
    quote:
      'Appreciated by neighborhood households and tea lovers for authentic taste consistency, honest pricing, and convenient access near Shah Fazal Masjid in Jamalpur.',
    highlight: 'Trusted Tea Merchant',
  },
  {
    id: 3,
    initials: 'IM',
    source: 'IndiaMART B2B Directory',
    category: 'Wholesale & 500g–1kg Supply',
    location: 'Ahmedabad Bulk Tea Desk',
    rating: 5,
    quote:
      'Trusted across wholesale trade for prompt order fulfillment, dependable batch grading, and bulk tea packaging covering CTC granules, loose leaf, and masala blends.',
    highlight: '5.0 / 5 B2B Feedback',
  },
  {
    id: 4,
    initials: 'MP',
    source: 'Magicpin Ahmedabad',
    category: 'Aroma & Flavor Consistency',
    location: 'Chhipaa Wad, Ahmedabad',
    rating: 5,
    quote:
      'Strong consumer index driven by steady product freshness across signature masala, strong CTC chai patti, and balanced single-origin leaf selections.',
    highlight: '4.7 / 5 Store Score',
  },
  {
    id: 5,
    initials: 'PT',
    source: 'Hospitality & Retail Desk',
    category: 'Consistent Daily Brewing',
    location: 'Jamalpur Tea Market, GJ',
    rating: 5,
    quote:
      'Favored by regular retail patrons and hospitality counters across Ahmedabad for reliable morning-to-evening availability and fresh aroma-sealed pouches.',
    highlight: 'Verified Local Supplier',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="pt-testi-section">
      <div className="pt-testi-container">
        <ScrollReveal distance={22}>
          <div className="pt-testi-header">
            <span className="pt-testi-eyebrow">VERIFIED LOCAL REPUTATION</span>
            <h2>What Our Partners Say</h2>
            <p className="pt-testi-subtitle">
              Feedback and directory ratings for {BUSINESS_INFO.legalName},{' '}
              {BUSINESS_INFO.cityStatePin}.
            </p>

            {/* Verified Directory Summary Strip */}
            <div className="pt-testi-badges-row">
              {VERIFIED_DIRECTORY_RATINGS.map((item) => (
                <div key={item.platform} className="pt-testi-rating-pill">
                  <div className="pt-trp-score">
                    <FiStar className="pt-trp-star" />
                    <strong>{item.score}</strong>
                  </div>
                  <div className="pt-trp-meta">
                    <span>{item.platform}</span>
                    <small>{item.detail}</small>
                  </div>
                </div>
              ))}

              <a
                href={BUSINESS_INFO.justdialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pt-testi-jd-btn"
              >
                <span>View All Justdial Reviews</span>
                <FiExternalLink />
              </a>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={70} distance={26}>
          <div className="pt-testi-slider-wrap">
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              spaceBetween={22}
              loop={true}
              speed={750}
              grabCursor={true}
              autoplay={{
                delay: 3400,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              navigation={{
                nextEl: '.pt-testi-next',
                prevEl: '.pt-testi-prev',
              }}
              breakpoints={{
                320: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1080: { slidesPerView: 3 },
              }}
              className="pt-testi-swiper"
            >
              {VERIFIED_FEEDBACK_HIGHLIGHTS.map((item) => (
                <SwiperSlide key={item.id}>
                  <Motion.article
                    className="pt-testi-card"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="pt-testi-card-top">
                      <div
                        className="pt-testi-stars"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: item.rating }, (_, idx) => (
                          <FiStar key={idx} className="pt-testi-star filled" />
                        ))}
                      </div>
                      <span className="pt-testi-verified-tag">
                        <FiCheckCircle />
                        <span>{item.highlight}</span>
                      </span>
                    </div>

                    <div className="pt-testi-body">
                      <span className="pt-testi-category">{item.category}</span>
                      <p className="pt-testi-quote-text">&ldquo;{item.quote}&rdquo;</p>
                    </div>

                    <div className="pt-testi-footer">
                      <div className="pt-testi-avatar" aria-hidden="true">
                        {item.initials}
                      </div>
                      <div className="pt-testi-author">
                        <h4>{item.source}</h4>
                        <span className="pt-testi-loc">
                          <FiMapPin />
                          <span>{item.location}</span>
                        </span>
                      </div>
                    </div>
                  </Motion.article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="pt-testi-controls">
            <button
              type="button"
              className="pt-testi-nav pt-testi-prev"
              aria-label="Previous review slide"
            >
              <FiArrowLeft />
            </button>
            <button
              type="button"
              className="pt-testi-nav pt-testi-next"
              aria-label="Next review slide"
            >
              <FiArrowRight />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Testimonials;
