const http = require('http');

const dummyProducts = [
  {
    id: "prod_ring_1",
    title: "Gold Solitaire Diamond Ring",
    handle: "gold-solitaire-diamond-ring",
    description: "A timeless gold solitaire ring crafted in 18K yellow gold with a sparkling centerpiece. Perfect for engagements and special occasions.",
    thumbnail: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80",
    status: "published",
    variants: [
      {
        id: "var_ring_1",
        title: "Standard",
        sku: "RING-GOLD-SOL-01",
        prices: [
          { id: "pr_1", amount: 15999, currency_code: "inr" }
        ],
        calculated_price: {
          calculated_amount: 15999,
          original_amount: 15999,
          currency_code: "inr"
        }
      }
    ],
    metadata: { badge: "BESTSELLER" }
  },
  {
    id: "prod_necklace_2",
    title: "Royal Silver Kundan Necklace",
    handle: "royal-silver-kundan-necklace",
    description: "Handcrafted 925 sterling silver necklace adorned with traditional Kundan stones and delicate pearl drops.",
    thumbnail: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80",
    status: "published",
    variants: [
      {
        id: "var_neck_2",
        title: "Standard",
        sku: "NECK-KUNDAN-02",
        prices: [
          { id: "pr_2", amount: 8499, currency_code: "inr" }
        ],
        calculated_price: {
          calculated_amount: 8499,
          original_amount: 8499,
          currency_code: "inr"
        }
      }
    ],
    metadata: { badge: "NEW" }
  },
  {
    id: "prod_earrings_3",
    title: "Emerald Drop Chandelier Earrings",
    handle: "emerald-drop-chandelier-earrings",
    description: "Exquisite chandelier earrings set in fine silver with emerald-green gemstones and zirconia accents.",
    thumbnail: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format&fit=crop&q=80",
    status: "published",
    variants: [
      {
        id: "var_ear_3",
        title: "Standard",
        sku: "EAR-EMERALD-03",
        prices: [
          { id: "pr_3", amount: 4999, currency_code: "inr" }
        ],
        calculated_price: {
          calculated_amount: 4999,
          original_amount: 4999,
          currency_code: "inr"
        }
      }
    ],
    metadata: { badge: "POPULAR" }
  },
  {
    id: "prod_bracelet_4",
    title: "Classic Silver Charm Bracelet",
    handle: "classic-silver-charm-bracelet",
    description: "Versatile 925 sterling silver charm bracelet featuring intricate floral and celestial motifs.",
    thumbnail: "https://images.unsplash.com/photo-1611591475805-2415d862822a?w=600&auto=format&fit=crop&q=80",
    status: "published",
    variants: [
      {
        id: "var_brac_4",
        title: "Standard",
        sku: "BRAC-CHARM-04",
        prices: [
          { id: "pr_4", amount: 3799, currency_code: "inr" }
        ],
        calculated_price: {
          calculated_amount: 3799,
          original_amount: 3799,
          currency_code: "inr"
        }
      }
    ],
    metadata: { badge: "TRENDING" }
  },
  {
    id: "prod_bangles_5",
    title: "Traditional Gold Plated Kada",
    handle: "traditional-gold-plated-kada",
    description: "A pair of traditional antique finished gold plated bangles with delicate filigree craftsmanship.",
    thumbnail: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=600&auto=format&fit=crop&q=80",
    status: "published",
    variants: [
      {
        id: "var_kada_5",
        title: "Standard",
        sku: "KADA-FILIGREE-05",
        prices: [
          { id: "pr_5", amount: 6299, currency_code: "inr" }
        ],
        calculated_price: {
          calculated_amount: 6299,
          original_amount: 6299,
          currency_code: "inr"
        }
      }
    ],
    metadata: { badge: "LIMITED" }
  }
];

const dummyCategories = [
  { id: "cat_rings", name: "Rings", handle: "rings", is_active: true },
  { id: "cat_necklaces", name: "Necklaces", handle: "necklaces", is_active: true },
  { id: "cat_earrings", name: "Earrings", handle: "earrings", is_active: true },
  { id: "cat_bracelets", name: "Bracelets", handle: "bracelets", is_active: true },
  { id: "cat_bangles", name: "Bangles", handle: "bangles", is_active: true }
];

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.url.startsWith('/store/regions')) {
    res.end(JSON.stringify({
      regions: [{
        id: 'reg_in',
        name: 'India',
        currency_code: 'inr',
        countries: [{ iso_2: 'in', display_name: 'India' }, { iso_2: 'us', display_name: 'United States' }]
      }]
    }));
  } else if (req.url.startsWith('/store/products')) {
    res.end(JSON.stringify({ products: dummyProducts, count: dummyProducts.length }));
  } else if (req.url.startsWith('/store/admin/products')) {
    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        try {
          const item = JSON.parse(body);
          const existingIdx = dummyProducts.findIndex(p => p.id === item.id);
          const newProduct = {
            id: item.id || `prod_${Date.now()}`,
            title: item.title,
            handle: item.handle || item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            description: item.description || '',
            thumbnail: item.thumbnail,
            status: item.status || 'published',
            variants: [
              {
                id: `var_${Date.now()}`,
                title: 'Standard',
                sku: `SKU-${Date.now()}`,
                prices: [{ id: `pr_${Date.now()}`, amount: Number(item.price), currency_code: 'inr' }],
                calculated_price: {
                  calculated_amount: Number(item.price),
                  original_amount: Number(item.price),
                  currency_code: 'inr'
                }
              }
            ],
            metadata: { badge: item.badge || '' }
          };

          if (existingIdx >= 0) {
            dummyProducts[existingIdx] = newProduct;
          } else {
            dummyProducts.unshift(newProduct);
          }
          res.end(JSON.stringify({ success: true, product: newProduct }));
        } catch (e) {
          res.writeHead(400);
          res.end(JSON.stringify({ error: 'Invalid JSON' }));
        }
      });
      return;
    } else if (req.method === 'DELETE') {
      const urlObj = new URL(req.url, 'http://localhost:9000');
      const id = urlObj.searchParams.get('id');
      const idx = dummyProducts.findIndex(p => p.id === id);
      if (idx >= 0) dummyProducts.splice(idx, 1);
      res.end(JSON.stringify({ success: true }));
      return;
    }
  } else if (req.url.startsWith('/store/reviews')) {
    res.end(JSON.stringify({
      reviews: [],
      summary: { count: 0, average: 0, breakdown: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } }
    }));
  } else if (req.url.startsWith('/store/product-categories')) {
    res.end(JSON.stringify({ product_categories: dummyCategories, count: dummyCategories.length }));
  } else if (req.url.startsWith('/store/collections')) {
    res.end(JSON.stringify({ collections: [], count: 0 }));
  } else {
    res.end(JSON.stringify({ status: 'ok' }));
  }
});

server.listen(9000, () => console.log('Mock Medusa Backend with 5 products listening on 9000'));
