// Replace with your Panji Tea WhatsApp Business number (country code + number, no '+' or spaces)
export const WHATSAPP_NUMBER = '919824877666';

export const CATEGORIES = [
  'All',
  'Green Tea',
  'Black Tea',
  'Oolong',
  'Herbal',
  'Signature Blends',
  'Iced Tea'
];

export const TEA_PRODUCTS = [
  {
    id: 1,
    name: 'Artisan Green Tea',
    category: 'Green Tea',
    tag: 'Fresh & Vibrant',
    badge: 'Best Seller',
    origin: 'Uji, Japan',
    caffeine: 'Medium',
    brewingTemp: '75–80°C',
    steepTime: '2–3 mins',
    dosage: '2g (1 tsp)',
    waterRatio: '200 ml water',
    infusions: '2–3 infusions',
    harvestSeason: 'Spring First Flush',
    shelfLife: '18 Months',
    ingredients: '100% Whole-Leaf Steamed Green Tea (Camellia sinensis)',
    storage: 'Store in an airtight container in a cool, dark pantry away from moisture and strong odors.',
    pairing: 'Steamed edamame, light citrus pastries, sushi, or fresh fruit.',
    rating: 4.8,
    reviews: 142,
    description:
      'Handpicked young leaves gently steamed to preserve sweet umami and natural antioxidants.',
    longDescription:
      'Our Artisan Green Tea represents the pinnacle of tea craftsmanship. Harvested during the first flush and gently steamed to retain polyphenols, emerald color, and delicate floral notes.',
    detailedOverview:
      'Cultivated in mist-kissed high-altitude tea gardens, the tender top two leaves and bud are plucked at dawn when natural amino acids peak. Gentle steaming halts oxidation within hours of picking, locking in vibrant chlorophyll, brisk grassy sweetness, and clean umami depth without astringency.',
    tastingNotes: {
      aroma: 'Fresh spring grass & sweet steamed greens',
      liquor: 'Bright pale jade-emerald',
      palate: 'Silky umami with crisp botanical sweetness',
      finish: 'Clean, cooling mineral sweetness'
    },
    varieties: ['Jasmine Pearl', 'Sencha Supreme', 'Dragon Well Imperial'],
    benefits: ['High in EGCG antioxidants', 'Clean mental clarity', 'Supports metabolism'],
    image:
      'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    variants: [
      { size: '50g', price: 8.99, originalPrice: 10.99, servings: '20 cups' },
      { size: '100g', price: 15.99, originalPrice: 19.99, servings: '40 cups' },
      { size: '250g', price: 34.99, originalPrice: 44.99, servings: '100 cups' },
      { size: '500g', price: 62.99, originalPrice: 79.99, servings: '200 cups' }
    ]
  },
  {
    id: 2,
    name: 'Royal Assam Black Tea',
    category: 'Black Tea',
    tag: 'Bold & Full-Bodied',
    badge: 'Popular',
    origin: 'Assam, India',
    caffeine: 'High',
    brewingTemp: '95–100°C',
    steepTime: '3–4 mins',
    dosage: '2.5g (1 heaped tsp)',
    waterRatio: '200 ml water',
    infusions: '1–2 infusions',
    harvestSeason: 'Summer Second Flush',
    shelfLife: '24 Months',
    ingredients: '100% Single-Estate Orthodox Assam Black Tea Leaves',
    storage: 'Keep tightly sealed in a cool, dry place away from direct sunlight.',
    pairing: 'Buttery scones, spiced savory breakfast plates, dark chocolate, or warm milk.',
    rating: 4.7,
    reviews: 118,
    description:
      'Fully-oxidized single-estate leaves with rich malty depth and a smooth amber finish.',
    longDescription:
      'Sourced from heritage Assam estates, our Royal Black Tea undergoes careful oxidation to develop rich malty undertones and sustained morning energy—delicious plain or with milk.',
    detailedOverview:
      'Picked along the fertile Brahmaputra valley during the prized second flush, these golden-tipped orthodox leaves deliver unmistakable Assam character. Rich roasted malt, subtle dark caramel, and brisk body make it equally rewarding black or brewed strong with milk and sweetener.',
    tastingNotes: {
      aroma: 'Rich toasted malt & caramelized honey',
      liquor: 'Deep coppery amber',
      palate: 'Full-bodied, brisk, velvety & malty',
      finish: 'Warm, lingering oak & cocoa warmth'
    },
    varieties: ['Assam Gold', 'Ceylon OP1', 'Keemun Mao Feng'],
    benefits: ['Sustained natural energy', 'Rich in theaflavins', 'Heart & digestive support'],
    image:
      'https://images.unsplash.com/photo-1576092768241-dec231879fc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    variants: [
      { size: '50g', price: 7.49, originalPrice: 9.49, servings: '20 cups' },
      { size: '100g', price: 12.99, originalPrice: 15.99, servings: '40 cups' },
      { size: '250g', price: 28.99, originalPrice: 35.99, servings: '100 cups' },
      { size: '500g', price: 52.99, originalPrice: 64.99, servings: '200 cups' }
    ]
  },
  {
    id: 3,
    name: 'Imperial Oolong',
    category: 'Oolong',
    tag: 'Complex & Floral',
    badge: 'Premium',
    origin: 'Fujian, China',
    caffeine: 'Medium-Low',
    brewingTemp: '85–95°C',
    steepTime: '3–4 mins',
    dosage: '3g (1.5 tsp rolled leaf)',
    waterRatio: '200 ml water',
    infusions: '3–5 infusions',
    harvestSeason: 'Autumn High-Mountain',
    shelfLife: '24 Months',
    ingredients: '100% Hand-Rolled Semi-Oxidized Oolong Tea Leaves',
    storage: 'Reseal aroma pouch firmly after each use; keep in a cool, dry cabinet.',
    pairing: 'Almond biscotti, roasted nuts, dim sum, or aged soft cheeses.',
    rating: 4.9,
    reviews: 96,
    description:
      'Semi-oxidized hand-rolled leaves revealing orchid aromatics and a velvety honey finish.',
    longDescription:
      'Imperial Oolong showcases the centuries-old craft of partial oxidation. Hand-rolled and charcoal-kissed, each steep unfolds layered orchid, toasted nut, and stone-fruit notes.',
    detailedOverview:
      'Bridging the vibrancy of green tea and the richness of black tea, our Imperial Oolong undergoes controlled withering, bruising, and slow charcoal roasting. As the tightly rolled pearls unfurl in hot water, each consecutive steep reveals fresh facets—from fragrant wild orchid to toasted apricot and honey.',
    tastingNotes: {
      aroma: 'Wild mountain orchid & roasted peach',
      liquor: 'Luminous golden topaz',
      palate: 'Creamy, floral, lightly roasted stone fruit',
      finish: 'Long sweet honey aftertaste'
    },
    varieties: ['Tie Guan Yin', 'Da Hong Pao', 'Alishan High Mountain'],
    benefits: ['Calm focus & balance', 'Supports metabolism', 'Multiple re-steeps per serving'],
    image:
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    variants: [
      { size: '50g', price: 10.99, originalPrice: 13.49, servings: '20 cups' },
      { size: '100g', price: 18.99, originalPrice: 22.99, servings: '40 cups' },
      { size: '250g', price: 42.99, originalPrice: 52.99, servings: '100 cups' },
      { size: '500g', price: 76.99, originalPrice: 94.99, servings: '200 cups' }
    ]
  },
  {
    id: 4,
    name: 'Herbal Sanctuary',
    category: 'Herbal',
    tag: 'Wellness & Calm',
    badge: 'Organic',
    origin: 'Organic Botanicals',
    caffeine: 'Caffeine-Free',
    brewingTemp: '100°C',
    steepTime: '5–6 mins',
    dosage: '2.5g (1 tbsp whole flowers)',
    waterRatio: '220 ml water',
    infusions: '1–2 infusions',
    harvestSeason: 'Small-Batch Botanical Harvest',
    shelfLife: '18 Months',
    ingredients: 'Whole Egyptian Chamomile Blossoms, French Lavender Buds, Organic Peppermint & Lemon Balm',
    storage: 'Keep tightly sealed away from humidity and bright light to preserve floral oils.',
    pairing: 'Raw honey, shortbread cookies, or enjoyed pure before bedtime.',
    rating: 4.7,
    reviews: 89,
    description:
      'Caffeine-free chamomile, lavender, and soothing botanicals crafted for evening rest.',
    longDescription:
      'Formulated by herbalists, Herbal Sanctuary blends whole chamomile blossoms, French lavender, and gentle mint for a soothing, caffeine-free ritual any time of day.',
    detailedOverview:
      'Free from artificial flavors or dust fannings, Herbal Sanctuary pairs sun-dried whole chamomile flower heads with aromatic lavender and cooling peppermint leaf. Covered steeping preserves delicate essential oils for an effortless wind-down cup after dinner.',
    tastingNotes: {
      aroma: 'Honeyed apple blossom & garden lavender',
      liquor: 'Clear warm meadow gold',
      palate: 'Soft, floral, naturally sweet & soothing',
      finish: 'Crisp mint-kissed calm'
    },
    varieties: ['Chamomile Lavender', 'Peppermint Leaf', 'Rooibos Sunset'],
    benefits: ['100% caffeine-free', 'Restful evening calm', 'Gentle digestive harmony'],
    image:
      'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    variants: [
      { size: '50g', price: 8.49, originalPrice: 10.49, servings: '22 cups' },
      { size: '100g', price: 14.99, originalPrice: 17.99, servings: '45 cups' },
      { size: '250g', price: 32.99, originalPrice: 39.99, servings: '110 cups' },
      { size: '500g', price: 58.99, originalPrice: 71.99, servings: '220 cups' }
    ]
  },
  {
    id: 5,
    name: 'Signature Masala Chai',
    category: 'Signature Blends',
    tag: 'Sommelier Blend',
    badge: 'Signature',
    origin: 'Panji Reserve',
    caffeine: 'Medium-High',
    brewingTemp: '95–100°C',
    steepTime: '4–5 mins',
    dosage: '3g (1.5 tsp tea & spice)',
    waterRatio: '150 ml water + 100 ml milk',
    infusions: '1 rich simmered brew',
    harvestSeason: 'Year-Round Small-Batch Spice Roast',
    shelfLife: '18 Months',
    ingredients: 'Assam Black Tea, Crushed Green Cardamom, Ceylon Cinnamon, Dried Ginger Root, Cloves & Black Pepper',
    storage: 'Store airtight in a cool pantry so whole spice essential oils remain potent.',
    pairing: 'Warm butter toast, spiced biscuits, samosas, or morning pastries.',
    rating: 4.8,
    reviews: 174,
    description:
      'Robust black tea infused with whole cardamom, cinnamon, cloves, and ginger root.',
    longDescription:
      'Our house favorite crafted by our master blender. Freshly cracked green cardamom, Malabar black pepper, warm cinnamon, and bold Assam tea come together for an authentic, aromatic chai.',
    detailedOverview:
      'Blended in small batches right before sealing, Signature Masala Chai balances robust Assam tea with freshly cracked whole Indian spices—never sprayed essences. Simmer gently with dairy or oat milk for a comforting, aromatic cup with natural spice warmth.',
    tastingNotes: {
      aroma: 'Freshly cracked green cardamom & cinnamon bark',
      liquor: 'Deep spiced mahogany (or creamy caramel with milk)',
      palate: 'Bold, warming ginger heat & sweet spice depth',
      finish: 'Fragrant clove & peppery warmth'
    },
    varieties: ['Masala Chai Royale', 'Saffron Rose Chai', 'Cardamom Reserve'],
    benefits: ['Warming whole spices', 'Rich antioxidant blend', 'Café-quality home brew'],
    image:
      'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    variants: [
      { size: '50g', price: 9.49, originalPrice: 11.99, servings: '20 cups' },
      { size: '100g', price: 16.99, originalPrice: 20.99, servings: '40 cups' },
      { size: '250g', price: 37.99, originalPrice: 46.99, servings: '100 cups' },
      { size: '500g', price: 68.99, originalPrice: 84.99, servings: '200 cups' }
    ]
  },
  {
    id: 6,
    name: 'Global Iced Tea Blend',
    category: 'Iced Tea',
    tag: 'Cold Brew Crisp',
    badge: 'Summer Pick',
    origin: 'Multi-Origin',
    caffeine: 'Low-Medium',
    brewingTemp: 'Cold Brew / 85°C flash-chill',
    steepTime: '4–6 hrs cold (or 3 mins hot)',
    dosage: '4g (2 tsp)',
    waterRatio: '350 ml cold filtered water',
    infusions: '1 pitcher batch',
    harvestSeason: 'Seasonal Crisp Blend',
    shelfLife: '18 Months',
    ingredients: 'Whole-Leaf Green & Nilgiri Tea, Hibiscus Petals, Dried Citrus Peel & Spearmint',
    storage: 'Keep sealed in a cool, dry location away from sunlight.',
    pairing: 'Grilled salads, citrus tarts, sparkling water spritzers, or afternoon snacks.',
    rating: 4.6,
    reviews: 73,
    description:
      'Specially balanced leaves and hibiscus botanicals that steep crisp and bright in cold water.',
    longDescription:
      'Designed specifically for crystal-clear cold infusion with zero bitterness. Enjoy refreshing citrus, berry hibiscus, and crisp green tea notes over ice in minutes.',
    detailedOverview:
      'Cold steeping extracts natural sweetness and floral aromatics while leaving heavy tannins behind. Whether brewed overnight in a glass carafe or flash-chilled over ice cubes with fresh lemon slices, this blend stays bright, clear, and thirst-quenching.',
    tastingNotes: {
      aroma: 'Zesty bergamot peel & crushed garden mint',
      liquor: 'Ruby-amber clarity',
      palate: 'Crisp tart berry, bright citrus & smooth tea base',
      finish: 'Ultra-clean, zero-bitterness refreshment'
    },
    varieties: ['Sencha Cold Brew', 'Berry Hibiscus', 'Mint Lime Cooler'],
    benefits: ['Zero-bitterness cold brew', 'Naturally low calorie', 'Instant refreshment'],
    image:
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    variants: [
      { size: '50g', price: 7.99, originalPrice: 9.99, servings: '20 glasses' },
      { size: '100g', price: 13.99, originalPrice: 16.99, servings: '40 glasses' },
      { size: '250g', price: 30.99, originalPrice: 37.99, servings: '100 glasses' },
      { size: '500g', price: 54.99, originalPrice: 67.99, servings: '200 glasses' }
    ]
  },
  {
    id: 7,
    name: 'Darjeeling First Flush',
    category: 'Black Tea',
    tag: 'Spring Harvest',
    badge: 'Estate Lot',
    origin: 'Darjeeling, India',
    caffeine: 'Medium',
    brewingTemp: '85–90°C',
    steepTime: '3 mins',
    dosage: '2.5g (1 heaped tsp)',
    waterRatio: '200 ml water',
    infusions: '2 infusions',
    harvestSeason: 'March–April Spring Lot',
    shelfLife: '18 Months',
    ingredients: '100% Single-Estate FTGFOP1 Darjeeling First Flush Loose Leaf Tea',
    storage: 'Store airtight in a cool, dark place to protect delicate muscatel aromatics.',
    pairing: 'Madeleines, cucumber tea sandwiches, lemon pound cake, or pure afternoon sipping.',
    rating: 4.9,
    reviews: 64,
    description:
      'Delicate spring-harvest Himalayan leaves celebrated for crisp muscatel and floral notes.',
    longDescription:
      'Picked in early spring from high-elevation Darjeeling gardens, this light-bodied black tea delivers a bright golden liquor with signature muscatel grape sweetness.',
    detailedOverview:
      'Known worldwide as the "Champagne of Teas," our First Flush lot is plucked just after the Himalayan winter dormancy breaks. Lightly oxidized and rich in silvery buds, it brews into a champagne-colored infusion brimming with orchard blossom and crisp muscatel character.',
    tastingNotes: {
      aroma: 'Spring blossoms & green muscat grape',
      liquor: 'Pale sunlit champagne gold',
      palate: 'Delicate, brisk, crisp floral & stone fruit',
      finish: 'Refined brisk astringency with sweet lift'
    },
    varieties: ['Spring Muscatel', 'Single Estate FTGFOP1'],
    benefits: ['Light, aromatic finish', 'Gentle daytime lift', 'Single-estate traceability'],
    image:
      'https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    variants: [
      { size: '50g', price: 11.49, originalPrice: 13.99, servings: '20 cups' },
      { size: '100g', price: 19.99, originalPrice: 24.99, servings: '40 cups' },
      { size: '250g', price: 44.99, originalPrice: 54.99, servings: '100 cups' },
      { size: '500g', price: 79.99, originalPrice: 99.99, servings: '200 cups' }
    ]
  },
  {
    id: 8,
    name: 'Ceremonial Matcha Green',
    category: 'Green Tea',
    tag: 'Stone-Ground',
    badge: 'Chef Choice',
    origin: 'Kyoto, Japan',
    caffeine: 'Medium-High',
    brewingTemp: '70–75°C',
    steepTime: 'Whisk 30s',
    dosage: '2g (1 bamboo scoop / ½ tsp)',
    waterRatio: '70 ml hot water',
    infusions: 'Single traditional whisked bowl',
    harvestSeason: 'Shade-Grown First Harvest',
    shelfLife: '12 Months',
    ingredients: '100% Shade-Grown Stone-Milled Kyoto Tencha Green Tea Powder',
    storage: 'Keep tightly sealed; refrigerate after opening for peak emerald color and freshness.',
    pairing: 'Wagashi sweets, oat milk matcha lattes, white chocolate, or morning mindfulness.',
    rating: 4.9,
    reviews: 105,
    description:
      'Shade-grown tencha leaves stone-milled into vibrant emerald powder with creamy sweetness.',
    longDescription:
      'Harvested in Kyoto after three weeks of shading, our ceremonial grade matcha whisks into rich jade micro-foam packed with L-theanine for calm, sustained focus.',
    detailedOverview:
      'Shaded under traditional reed canopies for 21+ days before harvest, tencha leaves concentrate natural chlorophyll and L-theanine. De-veined and slowly ground on granite stone mills, the ultra-fine powder suspends into a velvety, naturally sweet bowl with zero bitterness.',
    tastingNotes: {
      aroma: 'Rich sweet nori, spring bamboo & cream',
      liquor: 'Opaque vibrant ceremonial jade',
      palate: 'Velvety, creamy umami with cocoa-butter mouthfeel',
      finish: 'Smooth, sweet lingering alertness'
    },
    varieties: ['First Harvest Ceremonial', 'Culinary Latte Grade'],
    benefits: ['Rich in L-theanine', 'Sustained calm alertness', 'Vibrant antioxidant boost'],
    image:
      'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    variants: [
      { size: '30g', price: 14.99, originalPrice: 18.99, servings: '15 bowls' },
      { size: '50g', price: 22.99, originalPrice: 27.99, servings: '25 bowls' },
      { size: '100g', price: 39.99, originalPrice: 48.99, servings: '50 bowls' },
      { size: '250g', price: 89.99, originalPrice: 109.99, servings: '125 bowls' }
    ]
  },
  {
    id: 9,
    name: 'Turmeric Ginger Vitality',
    category: 'Herbal',
    tag: 'Immunity Blend',
    badge: null,
    origin: 'Kerala, India',
    caffeine: 'Caffeine-Free',
    brewingTemp: '100°C',
    steepTime: '5 mins',
    dosage: '2.5g (1 tsp)',
    waterRatio: '220 ml boiling water',
    infusions: '1–2 infusions',
    harvestSeason: 'Sun-Cured Root Harvest',
    shelfLife: '24 Months',
    ingredients: 'Heirloom Alleppey Turmeric Root, Dried Ginger, Lemongrass, Licorice Root & Cracked Black Pepper',
    storage: 'Store tightly closed in a dry, cool cabinet away from moisture.',
    pairing: 'A drizzle of wildflower honey and fresh lemon juice, morning or post-meal.',
    rating: 4.7,
    reviews: 58,
    description:
      'Sun-dried golden turmeric root, zesty ginger, and lemongrass for warming daily wellness.',
    longDescription:
      'A golden wellness infusion crafted with high-curcumin heirloom turmeric, spicy dried ginger, black pepper, and citrusy lemongrass—completely caffeine-free.',
    detailedOverview:
      'Sourced from spice farms in Kerala, high-curcumin turmeric chunks are blended with fiery sun-dried ginger, aromatic lemongrass stalks, and a touch of black pepper to support natural absorption. Warm, earthy, and bright with natural citrus zest.',
    tastingNotes: {
      aroma: 'Zesty fresh ginger & bright lemongrass',
      liquor: 'Radiant golden saffron',
      palate: 'Warming spice, earthy turmeric & citrus lift',
      finish: 'Clean, invigorating soothing warmth'
    },
    varieties: ['Golden Ginger Root', 'Lemongrass Citrus'],
    benefits: ['Natural anti-inflammatory', 'Immune & throat support', 'Zero caffeine'],
    image:
      'https://images.unsplash.com/photo-1556742526-795a8eac090e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    variants: [
      { size: '50g', price: 7.99, originalPrice: 9.99, servings: '22 cups' },
      { size: '100g', price: 13.99, originalPrice: 16.99, servings: '45 cups' },
      { size: '250g', price: 29.99, originalPrice: 36.99, servings: '110 cups' },
      { size: '500g', price: 54.99, originalPrice: 66.99, servings: '220 cups' }
    ]
  }
];

export const formatPrice = (amount) => `$${amount.toFixed(2)}`;

export const getDiscountPercent = (price, originalPrice) => {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

export const findActiveVariant = (product, selectedSizes) => {
  const chosenSize = selectedSizes[product.id];
  return (
    product.variants.find((v) => v.size === chosenSize) ||
    product.variants[1] ||
    product.variants[0]
  );
};

export const getProductUrl = (productId, size) => {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://panjitea.com';
  const query = size ? `?size=${encodeURIComponent(size)}` : '';
  return `${origin}/product/${productId}${query}`;
};

export const buildWhatsAppOrderUrl = (product, variant, quantity = 1) => {
  const total = formatPrice(variant.price * quantity);
  const productLink = getProductUrl(product.id, variant.size);
  const message = [
    'Hello Panji Tea! I would like to place an order:',
    '',
    `*Product:* ${product.name}`,
    `*Category:* ${product.category} (${product.origin})`,
    `*Pack Size:* ${variant.size}`,
    `*Quantity:* ${quantity}`,
    `*Unit Price:* ${formatPrice(variant.price)}`,
    `*Total Amount:* ${total}`,
    `*Product Link:* ${productLink}`,
    '',
    'Please share availability, payment, and delivery details. Thank you!'
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const buildWhatsAppCartUrl = (cartItems, subtotal) => {
  const lines = cartItems.map((item, idx) => {
    const itemLink = getProductUrl(item.productId ?? item.id, item.size);
    return `${idx + 1}. ${item.name} (${item.size}) x ${item.quantity} = ${formatPrice(
      item.price * item.quantity
    )}\n   Link: ${itemLink}`;
  });
  const message = [
    'Hello Panji Tea! I would like to order the following items:',
    '',
    ...lines,
    '',
    `*Estimated Subtotal:* ${formatPrice(subtotal)}`,
    '',
    'Please confirm availability and delivery details. Thank you!'
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
