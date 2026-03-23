import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X } from 'lucide-react';

const categories = ['All', 'Italian Marble', 'Granite', 'Tiles', 'Luxury Stone'];

const products = [
  { id: 1, name: 'Statuario White', category: 'Italian Marble', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', price: 'Premium', description: 'A highly sought-after Italian marble known for its pure white background and elegant grey veining. Perfect for luxury interiors, flooring, and countertops.' },
  { id: 2, name: 'Black Galaxy', category: 'Granite', image: 'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb65?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', price: 'Standard', description: 'A striking black granite featuring small gold and white flecks. Highly durable and ideal for kitchen countertops, bathroom vanities, and flooring.' },
  { id: 3, name: 'Calacatta Gold', category: 'Italian Marble', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', price: 'Luxury', description: 'An exclusive white marble with dramatic gold and grey veining. Adds a touch of opulence and sophistication to any space.' },
  { id: 4, name: 'Blue Onyx', category: 'Luxury Stone', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', price: 'Luxury', description: 'A breathtaking translucent stone with vibrant blue hues and intricate banding. Often backlit for stunning visual effects in feature walls and bars.' },
  { id: 5, name: 'Travertine Classic', category: 'Tiles', image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', price: 'Standard', description: 'A timeless natural stone with warm, earthy tones and a porous texture. Excellent for both indoor and outdoor applications, including patios and bathrooms.' },
  { id: 6, name: 'Emperador Dark', category: 'Italian Marble', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', price: 'Premium', description: 'A rich, dark brown marble with striking white and clear veining. Brings warmth and classic elegance to flooring, fireplaces, and accent walls.' },
  { id: 7, name: 'Carrara White', category: 'Italian Marble', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', price: 'Standard', description: 'A classic and versatile white marble with soft, feathery grey veining. Widely used for elegant flooring, bathroom walls, and sculptures.' },
  { id: 8, name: 'Absolute Black', category: 'Granite', image: 'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb65?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', price: 'Premium', description: 'A solid, deep black granite that offers a sleek and modern look. Extremely hard and resistant, perfect for high-traffic areas and countertops.' },
  { id: 9, name: 'Agate Semi-Precious', category: 'Luxury Stone', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', price: 'Luxury', description: 'An ultra-luxury semi-precious stone surface made from natural agate. Features mesmerizing circular patterns and can be backlit for a dramatic effect.' },
  { id: 10, name: 'Moroccan Zellige', category: 'Tiles', image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', price: 'Premium', description: 'Handcrafted ceramic tiles with rich, glossy glazes and irregular surfaces. Adds artisanal charm and vibrant color to backsplashes and accent walls.' },
  { id: 11, name: 'Rajasthan Black', category: 'Granite', image: 'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb65?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', price: 'Standard', description: 'A durable and cost-effective black granite from India with subtle grey specks. Excellent for outdoor paving, steps, and kitchen tops.' },
  { id: 12, name: 'Michelangelo', category: 'Italian Marble', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', price: 'Luxury', description: 'A masterpiece of nature featuring a pristine white background with bold, sweeping veins of grey and gold. A true statement piece for luxury homes.' },
  { id: 13, name: 'Tiger Onyx', category: 'Luxury Stone', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', price: 'Luxury', description: 'A striking onyx variant with dramatic bands of brown, gold, and white resembling tiger stripes. Creates a stunning focal point when illuminated.' },
  { id: 14, name: 'Terrazzo White', category: 'Tiles', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', price: 'Standard', description: 'A trendy composite material featuring marble chips set in white cement. Offers a playful yet sophisticated look for modern floors and walls.' }
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6 tracking-tight">Product Catalog</h1>
          <p className="text-xl text-zinc-600">
            Explore our curated collection of premium stones.
          </p>
        </motion.div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? 'bg-zinc-900 text-white'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-50 border border-zinc-200 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={product.id}
              className="group cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="relative aspect-square overflow-hidden rounded-sm mb-4 bg-zinc-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-zinc-900 shadow-sm">
                  {product.price}
                </div>
              </div>
              <h3 className="text-lg font-bold text-zinc-900 group-hover:text-amber-600 transition-colors">{product.name}</h3>
              <p className="text-sm text-zinc-500">{product.category}</p>
            </motion.div>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-zinc-500">
            No products found matching your criteria.
          </div>
        )}
      </div>

      {/* Product Details Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-xl shadow-2xl z-50 overflow-hidden flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedProduct(null)} 
                className="absolute top-4 right-4 z-10 bg-white/50 hover:bg-white text-zinc-900 p-1.5 rounded-full backdrop-blur-md transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="md:w-1/2 h-64 md:h-auto relative">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <div className="inline-block px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-semibold mb-4 w-max">
                  {selectedProduct.category}
                </div>
                <h3 className="text-3xl font-bold text-zinc-900 mb-2">{selectedProduct.name}</h3>
                <div className="text-sm font-medium text-zinc-500 mb-6 uppercase tracking-wider">
                  {selectedProduct.price} Quality
                </div>
                <p className="text-zinc-600 leading-relaxed mb-8">
                  {selectedProduct.description}
                </p>
                <div className="mt-auto">
                  <a
                    href={`https://wa.me/919702260091?text=Hi, I'm interested in ${selectedProduct.name} (${selectedProduct.category}). Can you provide more details?`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center bg-zinc-900 text-white font-semibold py-3 rounded-md hover:bg-amber-500 hover:text-zinc-900 transition-colors"
                  >
                    Inquire on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
