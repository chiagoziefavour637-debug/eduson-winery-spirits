import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { Search } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { categories, products } from '@/data/products';

export default function Shop() {
  const [location] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  // Get category from URL params
  const urlParams = new URLSearchParams(location.split('?')[1] || '');
  const categoryFromUrl = urlParams.get('category') || '';

  const filteredProducts = useMemo(() => {
    let result = products;

    // Filter by category
    const activeCategory = selectedCategory || categoryFromUrl;
    if (activeCategory) {
      result = result.filter(p => p.category === activeCategory);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    }

    return result;
  }, [selectedCategory, categoryFromUrl, searchQuery]);

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-luxury text-5xl md:text-6xl mb-4">Shop Our Collection</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Browse our premium selection of wines, spirits, and beverages
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-input focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Categories */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <h3 className="text-luxury text-lg font-bold mb-4">Categories</h3>
              
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory('')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    !selectedCategory && !categoryFromUrl
                      ? 'bg-accent text-accent-foreground'
                      : 'hover:bg-muted'
                  }`}
                >
                  All Products
                </button>

                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.id || categoryFromUrl === category.id
                        ? 'bg-accent text-accent-foreground'
                        : 'hover:bg-muted'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>

              {/* Divider */}
              <div className="gold-divider my-6"></div>

              {/* Filter Info */}
              <div className="text-sm text-muted-foreground">
                <p className="font-semibold mb-2">Results: {filteredProducts.length}</p>
                {(selectedCategory || categoryFromUrl || searchQuery) && (
                  <button
                    onClick={() => {
                      setSelectedCategory('');
                      setSearchQuery('');
                    }}
                    className="text-accent hover:underline"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-lg text-muted-foreground mb-4">No products found</p>
                <button
                  onClick={() => {
                    setSelectedCategory('');
                    setSearchQuery('');
                  }}
                  className="text-accent hover:underline"
                >
                  View all products
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
