import React, { useState, useEffect, useMemo } from 'react';
import { Link, useParams, useNavigate, useSearchParams } from 'react-router-dom';
import {
  FiArrowLeft,
  FiChevronRight,
  FiHeart,
  FiShoppingBag,
  FiCheck,
  FiPlus,
  FiMinus,
  FiStar,
  FiMapPin,
  FiCoffee,
  FiThermometer,
  FiClock,
  FiShield,
  FiPackage,
  FiTruck,
  FiEye,
  FiDroplet,
  FiSun,
  FiLayers
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import ScrollReveal from '../components/ScrollReveal';
import { useCart } from '../context/cartContext';
import {
  TEA_PRODUCTS,
  formatPrice,
  getDiscountPercent,
  findActiveVariant,
  buildWhatsAppOrderUrl
} from '../data/products';
import './ProductDetailPage.css';

const ProductDetailContent = ({ product, requestedSize }) => {
  const navigate = useNavigate();
  const { wishlist, toggleWishlist, addToCart, setIsCartOpen } = useCart();

  const [addedRelatedKey, setAddedRelatedKey] = useState(null);

  const [selectedSize, setSelectedSize] = useState(() => {
    const matched = product.variants.find((v) => v.size === requestedSize);
    return matched ? matched.size : product.variants[1]?.size || product.variants[0].size;
  });

  const [quantity, setQuantity] = useState(1);
  const [addedToBag, setAddedToBag] = useState(false);

  // Separate pack-size selections for Related Products cards
  const [relatedSizes, setRelatedSizes] = useState(() => {
    const initial = {};
    TEA_PRODUCTS.forEach((p) => {
      initial[p.id] = p.variants[1]?.size || p.variants[0].size;
    });
    return initial;
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [product.id]);

  const relatedProducts = useMemo(() => {
    const sameCategory = TEA_PRODUCTS.filter(
      (item) => item.id !== product.id && item.category === product.category
    );
    const others = TEA_PRODUCTS.filter(
      (item) => item.id !== product.id && item.category !== product.category
    );
    return [...sameCategory, ...others];
  }, [product.id, product.category]);

  const activeVariant =
    product.variants.find((v) => v.size === selectedSize) ||
    product.variants[1] ||
    product.variants[0];
  const discount = getDiscountPercent(activeVariant.price, activeVariant.originalPrice);
  const isWishlisted = wishlist.includes(product.id);
  const whatsappUrl = buildWhatsAppOrderUrl(product, activeVariant, quantity);

  const handleAddToBag = () => {
    addToCart(product, activeVariant, quantity);
    setAddedToBag(true);
    window.setTimeout(() => setAddedToBag(false), 2000);
  };

  return (
    <div className="pd-page">
      <div className="pd-container">
        {/* Breadcrumb Navigation */}
        <nav className="pd-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <FiChevronRight />
          <Link to="/products">Products</Link>
          <FiChevronRight />
          <span>{product.category}</span>
          <FiChevronRight />
          <span className="pd-breadcrumb-current">{product.name}</span>
        </nav>

        {/* Main Product Showcase */}
        <ScrollReveal initialVisible distance={22}>
          <div className="pd-hero-grid">
          {/* Left Column: Image + Trust Guarantees */}
          <div className="pd-media-col">
            <div className="pd-image-frame">
              <img src={product.image} alt={product.name} />
              {discount > 0 && <span className="pd-badge">{discount}% OFF</span>}
              <button
                type="button"
                className={`pd-wishlist-btn ${isWishlisted ? 'is-active' : ''}`}
                onClick={() => toggleWishlist(product.id)}
                aria-label={
                  isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name}`
                }
              >
                <FiHeart />
              </button>
            </div>

            <div className="pd-trust-strip">
              <div className="pd-trust-item">
                <FiShield />
                <span>100% Pure Estate Leaf</span>
              </div>
              <div className="pd-trust-item">
                <FiPackage />
                <span>Aroma-Sealed Packs</span>
              </div>
              <div className="pd-trust-item">
                <FiTruck />
                <span>Fast Worldwide Dispatch</span>
              </div>
            </div>
          </div>

          {/* Right Column: Product Info & Direct Order */}
          <div className="pd-info-col">
            <div className="pd-eyebrow-row">
              <span className="pd-category-pill">{product.category}</span>
              <span className="pd-tag-pill">{product.tag}</span>
              <span className="pd-stock-pill">In Stock</span>
            </div>

            <h1 className="pd-title">{product.name}</h1>

            <div className="pd-rating-row">
              <div className="pd-stars">
                <FiStar className="pd-star-filled" />
                <span>{product.rating.toFixed(1)}</span>
              </div>
              <span className="pd-reviews">{product.reviews} Verified Reviews</span>
              <span className="pd-origin-inline">
                <FiMapPin /> {product.origin}
              </span>
            </div>

            <p className="pd-description">{product.longDescription}</p>

            {/* Gram Variant Selector */}
            <div className="pd-variant-box">
              <div className="pd-variant-header">
                <span className="pd-variant-label">Select Pack Weight (Grams)</span>
                {/* <span className="pd-servings">Yields ~{activeVariant.servings}</span> */}
              </div>
              <div className="pd-variant-grid" role="group" aria-label="Select pack weight">
                {product.variants.map((variant) => (
                  <button
                    key={variant.size}
                    type="button"
                    className={`pd-variant-btn ${
                      activeVariant.size === variant.size ? 'is-selected' : ''
                    }`}
                    onClick={() => setSelectedSize(variant.size)}
                  >
                    <span className="pd-variant-weight">{variant.size}</span>
                    <span className="pd-variant-price">{formatPrice(variant.price)}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Total Pricing */}
            <div className="pd-price-block">
              <div className="pd-price-main">
                <span className="pd-current-price">
                  {formatPrice(activeVariant.price * quantity)}
                </span>
                {activeVariant.originalPrice > activeVariant.price && (
                  <span className="pd-mrp">
                    {formatPrice(activeVariant.originalPrice * quantity)}
                  </span>
                )}
                {discount > 0 && <span className="pd-discount-badge">Save {discount}%</span>}
              </div>
              {quantity > 1 && (
                <span className="pd-unit-note">
                  {formatPrice(activeVariant.price)} per {activeVariant.size} pack
                </span>
              )}
            </div>

            {/* Quantity & Order Actions */}
            <div className="pd-actions-row">
              <div className="pd-qty-stepper" aria-label="Quantity selector">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <FiMinus />
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <FiPlus />
                </button>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pd-btn pd-btn-whatsapp"
              >
                <FaWhatsapp />
                <span>Order on WhatsApp</span>
              </a>

              <button
                type="button"
                className={`pd-btn pd-btn-outline ${addedToBag ? 'is-added' : ''}`}
                onClick={addedToBag ? () => setIsCartOpen(true) : handleAddToBag}
              >
                {addedToBag ? (
                  <>
                    <FiCheck /> Added &middot; View Bag
                  </>
                ) : (
                  <>
                    <FiShoppingBag /> Add to Bag
                  </>
                )}
              </button>
            </div>

            {/* Brewing & Origin Specifications */}
            <div className="pd-specs-card">
              <div className="pd-spec">
                <FiMapPin />
                <div>
                  <span className="pd-spec-label">Origin</span>
                  <span className="pd-spec-val">{product.origin}</span>
                </div>
              </div>
              <div className="pd-spec">
                <FiCoffee />
                <div>
                  <span className="pd-spec-label">Caffeine</span>
                  <span className="pd-spec-val">{product.caffeine}</span>
                </div>
              </div>
              <div className="pd-spec">
                <FiThermometer />
                <div>
                  <span className="pd-spec-label">Brew Temp</span>
                  <span className="pd-spec-val">{product.brewingTemp}</span>
                </div>
              </div>
              <div className="pd-spec">
                <FiClock />
                <div>
                  <span className="pd-spec-label">Steep Time</span>
                  <span className="pd-spec-val">{product.steepTime}</span>
                </div>
              </div>
            </div>

            {/* Varieties & Wellness Benefits */}
            <div className="pd-notes-grid">
              <div className="pd-notes-box">
                <h3>Blend Varieties</h3>
                <div className="pd-chip-group">
                  {product.varieties.map((item) => (
                    <span key={item} className="pd-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pd-notes-box">
                <h3>Key Benefits</h3>
                <div className="pd-chip-group">
                  {product.benefits.map((benefit) => (
                    <span key={benefit} className="pd-chip pd-chip--soft">
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        </ScrollReveal>

        {/* Detailed Product Description, Tasting Notes & Brewing Guide */}
        <ScrollReveal distance={28}>
          <section className="pd-detailed-section" aria-label="Detailed Product Information">
          <div className="pd-section-head">
            <span className="pd-related-eyebrow">In-Depth Craft &amp; Brewing Guide</span>
            <h2 className="pd-related-title">Product Description &amp; Tasting Notes</h2>
          </div>

          {/* 1. Overview & Tasting Profile */}
          <div className="pd-overview-card">
            <div className="pd-overview-story">
              <h3>About {product.name}</h3>
              <p>{product.detailedOverview}</p>
              <div className="pd-pairing-banner">
                <span className="pd-pairing-label">Ideal Pairing</span>
                <p>{product.pairing}</p>
              </div>
            </div>

            <div className="pd-tasting-grid">
              <div className="pd-tasting-item">
                <span className="pd-tasting-label">Aroma</span>
                <span className="pd-tasting-val">{product.tastingNotes.aroma}</span>
              </div>
              <div className="pd-tasting-item">
                <span className="pd-tasting-label">Liquor Color</span>
                <span className="pd-tasting-val">{product.tastingNotes.liquor}</span>
              </div>
              <div className="pd-tasting-item">
                <span className="pd-tasting-label">Palate &amp; Body</span>
                <span className="pd-tasting-val">{product.tastingNotes.palate}</span>
              </div>
              <div className="pd-tasting-item">
                <span className="pd-tasting-label">Finish</span>
                <span className="pd-tasting-val">{product.tastingNotes.finish}</span>
              </div>
            </div>
          </div>

          {/* 2. Step-by-Step Brewing Ritual */}
          <div className="pd-brewing-strip">
            <div className="pd-brew-step">
              <span className="pd-brew-num">Step 01</span>
              <FiCoffee className="pd-brew-icon" />
              <h4>Measure Leaves</h4>
              <p>
                {product.dosage} per {product.waterRatio}
              </p>
            </div>
            <div className="pd-brew-step">
              <span className="pd-brew-num">Step 02</span>
              <FiThermometer className="pd-brew-icon" />
              <h4>Water Temperature</h4>
              <p>Heat fresh filtered water to {product.brewingTemp}</p>
            </div>
            <div className="pd-brew-step">
              <span className="pd-brew-num">Step 03</span>
              <FiClock className="pd-brew-icon" />
              <h4>Steep Time</h4>
              <p>Infuse covered for {product.steepTime}</p>
            </div>
            <div className="pd-brew-step">
              <span className="pd-brew-num">Step 04</span>
              <FiDroplet className="pd-brew-icon" />
              <h4>Re-Steep &amp; Enjoy</h4>
              <p>Yields {product.infusions} with balanced clarity</p>
            </div>
          </div>

          {/* 3. Ingredients, Harvest & Care Cards */}
          <div className="pd-care-grid">
            <div className="pd-care-card">
              <div className="pd-care-icon">
                <FiLayers />
              </div>
              <div>
                <h4>Ingredients</h4>
                <p>{product.ingredients}</p>
              </div>
            </div>

            <div className="pd-care-card">
              <div className="pd-care-icon">
                <FiSun />
              </div>
              <div>
                <h4>Harvest &amp; Shelf Life</h4>
                <p>
                  {product.harvestSeason} &middot; Best before {product.shelfLife} from packing in
                  aroma-lock pouches.
                </p>
              </div>
            </div>

            <div className="pd-care-card">
              <div className="pd-care-icon">
                <FiPackage />
              </div>
              <div>
                <h4>Storage Instructions</h4>
                <p>{product.storage}</p>
              </div>
            </div>
          </div>
        </section>
        </ScrollReveal>

        {/* Related Products Section */}
        <ScrollReveal distance={28}>
          <section className="pd-related-section" aria-label="Related Tea Products">
          <div className="pd-related-header">
            <div>
              <span className="pd-related-eyebrow">Curated Recommendations</span>
              <h2 className="pd-related-title">Related Teas You May Like</h2>
            </div>
            <Link to="/products" className="pd-all-link">
              View All Products
            </Link>
          </div>

          <div className="pd-related-grid">
            {relatedProducts.map((relProduct) => {
              const relVariant = findActiveVariant(relProduct, relatedSizes);
              const relDiscount = getDiscountPercent(
                relVariant.price,
                relVariant.originalPrice
              );
              const relWhatsappUrl = buildWhatsAppOrderUrl(relProduct, relVariant, 1);
              const isRelWishlisted = wishlist.includes(relProduct.id);
              const isRelAdded = addedRelatedKey === `${relProduct.id}-${relVariant.size}`;

              return (
                <article key={relProduct.id} className="pd-rel-card">
                  <div
                    className="pd-rel-media"
                    onClick={() => navigate(`/product/${relProduct.id}?size=${relVariant.size}`)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        navigate(`/product/${relProduct.id}?size=${relVariant.size}`);
                      }
                    }}
                  >
                    <img src={relProduct.image} alt={relProduct.name} loading="lazy" />
                    {relDiscount > 0 && <span className="pd-badge">{relDiscount}% OFF</span>}
                    <button
                      type="button"
                      className={`pd-wishlist-btn pd-wishlist-btn--sm ${
                        isRelWishlisted ? 'is-active' : ''
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(relProduct.id);
                      }}
                      aria-label={
                        isRelWishlisted
                          ? `Remove ${relProduct.name} from wishlist`
                          : `Save ${relProduct.name}`
                      }
                    >
                      <FiHeart />
                    </button>
                  </div>

                  <div className="pd-rel-body">
                    <div className="pd-rel-meta">
                      <span className="pd-rel-cat">
                        {relProduct.category}
                        <span className="pd-rel-origin"> &middot; {relProduct.origin}</span>
                      </span>
                      <span className="pd-rel-rating">
                        <FiStar className="pd-star-filled" /> {relProduct.rating.toFixed(1)}
                      </span>
                    </div>

                    <h3
                      className="pd-rel-name"
                      onClick={() =>
                        navigate(`/product/${relProduct.id}?size=${relVariant.size}`)
                      }
                    >
                      {relProduct.name}
                    </h3>

                    <p className="pd-rel-desc">{relProduct.description}</p>

                    <div className="pd-rel-sizes">
                      {relProduct.variants.map((variant) => (
                        <button
                          key={variant.size}
                          type="button"
                          className={`pd-rel-size-pill ${
                            relVariant.size === variant.size ? 'is-selected' : ''
                          }`}
                          onClick={() =>
                            setRelatedSizes((prev) => ({
                              ...prev,
                              [relProduct.id]: variant.size
                            }))
                          }
                        >
                          {variant.size}
                        </button>
                      ))}
                    </div>

                    <div className="pd-rel-price-row">
                      <span className="pd-rel-price">{formatPrice(relVariant.price)}</span>
                      {relVariant.originalPrice > relVariant.price && (
                        <span className="pd-rel-mrp">{formatPrice(relVariant.originalPrice)}</span>
                      )}
                    </div>

                    <div className="pd-rel-actions">
                      <a
                        href={relWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pd-btn pd-btn-whatsapp pd-btn-sm"
                        aria-label={`Order ${relProduct.name} ${relVariant.size} on WhatsApp`}
                      >
                        <FaWhatsapp />
                        <span>
                          Order<span className="pd-wa-desktop"> on WhatsApp</span>
                        </span>
                      </a>
                      <button
                        type="button"
                        className="pd-btn pd-btn-outline pd-btn-sm pd-rel-details-btn"
                        onClick={() =>
                          navigate(`/product/${relProduct.id}?size=${relVariant.size}`)
                        }
                        aria-label={`View details for ${relProduct.name}`}
                        title="View Details"
                      >
                        <FiEye />
                        <span className="pd-details-label">Details</span>
                      </button>
                      <button
                        type="button"
                        className={`pd-btn pd-btn-outline pd-rel-bag-btn ${
                          isRelAdded ? 'is-added' : ''
                        }`}
                        onClick={() => {
                          addToCart(relProduct, relVariant, 1);
                          const key = `${relProduct.id}-${relVariant.size}`;
                          setAddedRelatedKey(key);
                          window.setTimeout(() => {
                            setAddedRelatedKey((cur) => (cur === key ? null : cur));
                          }, 1200);
                        }}
                        aria-label={`Add ${relProduct.name} ${relVariant.size} to bag`}
                        title="Add to Bag"
                      >
                        {isRelAdded ? <FiCheck /> : <FiShoppingBag />}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        </ScrollReveal>
      </div>
    </div>
  );
};

const ProductDetailPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const product = useMemo(
    () => TEA_PRODUCTS.find((item) => String(item.id) === String(id)),
    [id]
  );

  const requestedSize = searchParams.get('size');

  if (!product) {
    return (
      <section className="pd-page">
        <div className="pd-container">
          <div className="pd-not-found">
            <h1>Tea Not Found</h1>
            <p>The tea you are looking for is currently unavailable or moved.</p>
            <button
              type="button"
              className="pd-btn pd-btn-primary"
              onClick={() => navigate('/products')}
            >
              <FiArrowLeft /> Back to Tea Collection
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <ProductDetailContent
      key={`${product.id}-${requestedSize || 'default'}`}
      product={product}
      requestedSize={requestedSize}
    />
  );
};

export default ProductDetailPage;
