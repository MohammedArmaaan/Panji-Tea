import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import {
  FiShoppingBag,
  FiHeart,
  FiEye,
  FiSearch,
  FiX,
  FiCheck,
  FiArrowRight,
  FiStar,
  FiSliders
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { useCart } from '../context/cartContext';
import {
  CATEGORIES,
  TEA_PRODUCTS,
  formatPrice,
  getDiscountPercent,
  findActiveVariant,
  buildWhatsAppOrderUrl
} from '../data/products';
import './Products.css';

const FILTER_CATEGORIES = CATEGORIES.filter((cat) => cat !== 'All');

const PACK_SIZE_OPTIONS = ['30g', '50g', '100g', '250g', '500g'];

const Products = ({ isPage = false }) => {
  const navigate = useNavigate();
  const { wishlist, toggleWishlist, addToCart } = useCart();

  // Default each product to its second gram variant (e.g., 100g for loose leaf, 50g for matcha)
  const [selectedSizes, setSelectedSizes] = useState(() => {
    const initial = {};
    TEA_PRODUCTS.forEach((product) => {
      initial[product.id] = product.variants[1]?.size || product.variants[0].size;
    });
    return initial;
  });

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPackFilters, setSelectedPackFilters] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [recentlyAddedKey, setRecentlyAddedKey] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsFilterOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFilterOpen]);

  const toggleSelection = (setter, value) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const toggleAllSelection = (setter, allValues, currentValues) => {
    if (currentValues.length === allValues.length) {
      setter([]);
    } else {
      setter([...allValues]);
    }
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedPackFilters([]);
    setSearchQuery('');
  };

  const handleSizeChange = (productId, size) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const handleQuickAdd = (product, variant) => {
    addToCart(product, variant, 1);
    const key = `${product.id}-${variant.size}`;
    setRecentlyAddedKey(key);
    window.setTimeout(() => {
      setRecentlyAddedKey((current) => (current === key ? null : current));
    }, 1200);
  };

  const openProductDetail = (product, variant) => {
    navigate(`/product/${product.id}?size=${encodeURIComponent(variant.size)}`);
    window.scrollTo(0, 0);
  };

  const activeFilterCount =
    selectedCategories.length +
    selectedPackFilters.length +
    (searchQuery.trim() ? 1 : 0);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = TEA_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const matchesPack =
        selectedPackFilters.length === 0 ||
        product.variants.some((v) => selectedPackFilters.includes(v.size));
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.origin.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesPack && matchesQuery;
    });

    const sorted = [...matched];
    if (sortBy === 'price-asc') {
      sorted.sort(
        (a, b) =>
          findActiveVariant(a, selectedSizes).price -
          findActiveVariant(b, selectedSizes).price
      );
    } else if (sortBy === 'price-desc') {
      sorted.sort(
        (a, b) =>
          findActiveVariant(b, selectedSizes).price -
          findActiveVariant(a, selectedSizes).price
      );
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    }

    return sorted;
  }, [
    selectedCategories,
    selectedPackFilters,
    searchQuery,
    sortBy,
    selectedSizes
  ]);

  const visibleProducts = useMemo(() => {
    if (!isPage && activeFilterCount === 0) {
      return filteredProducts.slice(0, 6);
    }
    return filteredProducts;
  }, [isPage, activeFilterCount, filteredProducts]);

  return (
    <section
      id="products"
      className={`pt-catalog ${isPage ? 'pt-catalog--page' : 'pt-catalog--home'}`}
      aria-label="Panji Tea Collection and Products"
    >
      <div className="pt-container">
        {/* Section Header & Clean E-Commerce Filter Toolbar */}
        <ScrollReveal distance={24}>
          <div className="pt-header">
            <div className="pt-header-copy">
              <span className="pt-eyebrow">
                {isPage ? 'Panji Tea Store' : 'Curated Tea Collection'}
              </span>
              <h2 className="pt-title">
                {isPage ? (
                  <>
                    Explore Our <span className="pt-title-accent">Tea Collection</span>
                  </>
                ) : (
                  <>
                    Curated Teas &amp; <span className="pt-title-accent">Signature Blends</span>
                  </>
                )}
              </h2>
              <p className="pt-subtitle">
                Single-origin loose leaf teas and master blends, freshly packed in multiple sizes for
                every cup.
              </p>
            </div>
          </div>

          {/* Filter Trigger + Sort Bar (Products Page Only) */}
          {isPage && (
            <>
              <div className="pt-toolbar">
                <div className="pt-toolbar-left">
                  <button
                    type="button"
                    className={`pt-filters-btn ${activeFilterCount > 0 ? 'has-active' : ''}`}
                    onClick={() => setIsFilterOpen(true)}
                  >
                    <FiSliders />
                    <span>FILTERS</span>
                    {activeFilterCount > 0 && (
                      <span className="pt-filters-badge">{activeFilterCount}</span>
                    )}
                  </button>

                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      className="pt-clear-inline"
                      onClick={clearAllFilters}
                    >
                      Clear ({filteredProducts.length})
                    </button>
                  )}
                </div>

                <div className="pt-sort-wrap">
                  <span className="pt-sort-label">SORT BY:</span>
                  <select
                    className="pt-sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort products"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </div>
              </div>

              {/* Active Filter Pills Summary */}
              {activeFilterCount > 0 && (
                <div className="pt-active-chips">
                  {selectedCategories.map((cat) => (
                    <button
                      key={`cat-${cat}`}
                      type="button"
                      className="pt-active-chip"
                      onClick={() => toggleSelection(setSelectedCategories, cat)}
                    >
                      <span>{cat}</span>
                      <FiX />
                    </button>
                  ))}
                  {selectedPackFilters.map((pack) => (
                    <button
                      key={`pack-${pack}`}
                      type="button"
                      className="pt-active-chip"
                      onClick={() => toggleSelection(setSelectedPackFilters, pack)}
                    >
                      <span>Size: {pack}</span>
                      <FiX />
                    </button>
                  ))}
                  {searchQuery.trim() && (
                    <button
                      type="button"
                      className="pt-active-chip"
                      onClick={() => setSearchQuery('')}
                    >
                      <span>&ldquo;{searchQuery.trim()}&rdquo;</span>
                      <FiX />
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </ScrollReveal>

        {/* Product Grid */}
        <ScrollReveal delay={70} distance={28}>
          {visibleProducts.length === 0 ? (
            <div className="pt-empty-state">
              <p>No teas match your current filters.</p>
              <button
                type="button"
                className="pt-btn pt-btn-outline"
                onClick={clearAllFilters}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="pt-grid">
              {visibleProducts.map((product) => {
                const activeVariant = findActiveVariant(product, selectedSizes);
                const discount = getDiscountPercent(
                  activeVariant.price,
                  activeVariant.originalPrice
                );
                const isWishlisted = wishlist.includes(product.id);
                const isJustAdded = recentlyAddedKey === `${product.id}-${activeVariant.size}`;
                const whatsappUrl = buildWhatsAppOrderUrl(product, activeVariant, 1);

                return (
                  <article key={product.id} className="pt-card">
                    <div
                      className="pt-card-media"
                      onClick={() => openProductDetail(product, activeVariant)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openProductDetail(product, activeVariant);
                        }
                      }}
                      aria-label={`View details for ${product.name}`}
                    >
                      <img src={product.image} alt={product.name} loading="lazy" />

                      {discount > 0 && <span className="pt-badge">{discount}% OFF</span>}

                      <button
                        type="button"
                        className={`pt-wishlist-btn ${isWishlisted ? 'is-active' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(product.id);
                        }}
                        aria-label={
                          isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name}`
                        }
                      >
                        <FiHeart />
                      </button>
                    </div>

                    <div className="pt-card-body">
                      <div className="pt-card-meta">
                        <span className="pt-card-category">
                          {product.category}
                          <span className="pt-meta-origin"> &middot; {product.origin}</span>
                        </span>
                        <span className="pt-card-rating">
                          <FiStar className="pt-star-icon" />
                          {product.rating.toFixed(1)}
                        </span>
                      </div>

                      <h3
                        className="pt-card-title"
                        onClick={() => openProductDetail(product, activeVariant)}
                      >
                        {product.name}
                      </h3>

                      <p className="pt-card-desc">{product.description}</p>

                      {/* Gram Size Selector */}
                      <div className="pt-size-section">
                        <div className="pt-size-label-row">
                          <span className="pt-size-label">Pack Size</span>
                          {/* <span className="pt-servings-hint">~{activeVariant.servings}</span> */}
                        </div>
                        <div className="pt-size-pills" role="group" aria-label="Select pack weight">
                          {product.variants.map((variant) => (
                            <button
                              key={variant.size}
                              type="button"
                              className={`pt-size-pill ${
                                activeVariant.size === variant.size ? 'is-selected' : ''
                              }`}
                              onClick={() => handleSizeChange(product.id, variant.size)}
                            >
                              {variant.size}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Dynamic Pricing Row */}
                      <div className="pt-price-row">
                        <span className="pt-price">{formatPrice(activeVariant.price)}</span>
                        {activeVariant.originalPrice > activeVariant.price && (
                          <span className="pt-mrp">
                            {formatPrice(activeVariant.originalPrice)}
                          </span>
                        )}
                      </div>

                      {/* Card Actions */}
                      <div className="pt-card-actions">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pt-btn pt-btn-primary pt-btn-whatsapp"
                          aria-label={`Order ${product.name} ${activeVariant.size} on WhatsApp`}
                        >
                          <FaWhatsapp />
                          <span>
                            Order<span className="pt-wa-desktop"> on WhatsApp</span>
                          </span>
                        </a>

                        <button
                          type="button"
                          className="pt-btn pt-btn-outline pt-details-btn"
                          onClick={() => openProductDetail(product, activeVariant)}
                          aria-label={`View full details for ${product.name}`}
                          title="View Details"
                        >
                          <FiEye />
                          <span className="pt-details-label">Details</span>
                        </button>

                        <button
                          type="button"
                          className={`pt-btn pt-btn-outline pt-btn-bag-icon ${
                            isJustAdded ? 'is-added' : ''
                          }`}
                          onClick={() => handleQuickAdd(product, activeVariant)}
                          aria-label={`Add ${product.name} ${activeVariant.size} to bag`}
                          title="Add to Bag"
                        >
                          {isJustAdded ? <FiCheck /> : <FiShoppingBag />}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </ScrollReveal>

        {/* Home View Footer CTA */}
        {!isPage && (
          <ScrollReveal delay={60} distance={20}>
            <div className="pt-section-footer">
              <button
                type="button"
                className="pt-view-all-btn"
                onClick={() => {
                  navigate('/products');
                  window.scrollTo(0, 0);
                }}
              >
                <span>Explore All {TEA_PRODUCTS.length} Teas</span>
                <FiArrowRight />
              </button>
            </div>
          </ScrollReveal>
        )}
      </div>

      {/* Left Slide-Over Filter Drawer (Products Page Only) */}
      {isPage &&
        typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isFilterOpen && (
              <Motion.div
                className="pt-filter-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setIsFilterOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label="Filter Products"
              >
                <Motion.aside
                  className="pt-filter-drawer"
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ type: 'spring', stiffness: 330, damping: 32 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="pt-fd-header">
                    <div>
                      <h3>Filter Products</h3>
                      <p>Select multiple filters to refine results</p>
                    </div>
                    <button
                      type="button"
                      className="pt-fd-close"
                      onClick={() => setIsFilterOpen(false)}
                      aria-label="Close filters"
                    >
                      <FiX />
                    </button>
                  </div>

                  <div className="pt-fd-body">
                    {/* Search Field inside Filter Drawer */}
                    <div className="pt-fd-search">
                      <FiSearch className="pt-fd-search-icon" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search tea, origin, flavor..."
                        aria-label="Search teas"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          className="pt-fd-search-clear"
                          onClick={() => setSearchQuery('')}
                          aria-label="Clear search"
                        >
                          <FiX />
                        </button>
                      )}
                    </div>

                    {/* Group 1: Tea Categories */}
                    <div className="pt-fd-group">
                      <label className="pt-fd-group-head">
                        <input
                          type="checkbox"
                          checked={selectedCategories.length === FILTER_CATEGORIES.length}
                          onChange={() =>
                            toggleAllSelection(
                              setSelectedCategories,
                              FILTER_CATEGORIES,
                              selectedCategories
                            )
                          }
                        />
                        <span className="pt-fd-group-title">TEA CATEGORIES</span>
                        <span className="pt-fd-group-count">({FILTER_CATEGORIES.length})</span>
                      </label>

                      <div className="pt-fd-options">
                        {FILTER_CATEGORIES.map((category) => {
                          const count = TEA_PRODUCTS.filter((p) => p.category === category).length;
                          const checked = selectedCategories.includes(category);
                          return (
                            <label
                              key={category}
                              className={`pt-fd-option ${checked ? 'is-checked' : ''}`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleSelection(setSelectedCategories, category)}
                              />
                              <span className="pt-fd-option-name">{category}</span>
                              <span className="pt-fd-option-count">({count})</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Group 2: Pack Weight (Grams) */}
                    <div className="pt-fd-group">
                      <label className="pt-fd-group-head">
                        <input
                          type="checkbox"
                          checked={selectedPackFilters.length === PACK_SIZE_OPTIONS.length}
                          onChange={() =>
                            toggleAllSelection(
                              setSelectedPackFilters,
                              PACK_SIZE_OPTIONS,
                              selectedPackFilters
                            )
                          }
                        />
                        <span className="pt-fd-group-title">PACK SIZE (GRAMS)</span>
                        <span className="pt-fd-group-count">({PACK_SIZE_OPTIONS.length})</span>
                      </label>

                      <div className="pt-fd-options">
                        {PACK_SIZE_OPTIONS.map((pack) => {
                          const count = TEA_PRODUCTS.filter((p) =>
                            p.variants.some((v) => v.size === pack)
                          ).length;
                          const checked = selectedPackFilters.includes(pack);
                          return (
                            <label
                              key={pack}
                              className={`pt-fd-option ${checked ? 'is-checked' : ''}`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleSelection(setSelectedPackFilters, pack)}
                              />
                              <span className="pt-fd-option-name">{pack}</span>
                              <span className="pt-fd-option-count">({count})</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="pt-fd-footer">
                    {activeFilterCount > 0 && (
                      <button
                        type="button"
                        className="pt-fd-reset-btn"
                        onClick={clearAllFilters}
                      >
                        Reset All Filters
                      </button>
                    )}
                    <button
                      type="button"
                      className="pt-fd-apply-btn"
                      onClick={() => setIsFilterOpen(false)}
                    >
                      SHOW {filteredProducts.length}{' '}
                      {filteredProducts.length === 1 ? 'PRODUCT' : 'PRODUCTS'}
                    </button>
                  </div>
                </Motion.aside>
              </Motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default Products;
