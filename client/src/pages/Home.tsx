import { Link } from 'wouter';
import { MessageCircle, Truck, Shield, Zap, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/ProductCard';
import { categories, products } from '@/data/products';

export default function Home() {
  const featuredProducts = products.slice(0, 6);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax Motion */}
        <div 
          className="absolute inset-0 z-0 animate-slow-zoom"
          style={{
            backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/hero-banner-RU7WtyS5LoSPXW28gsH7V5.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Content */}
        <div className="container relative z-10 text-center text-white">
          <div className="mb-8 animate-fade-in">
            <img 
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/logo-eduson-enhanced-UrrFQMewgXq3EdJpMFLeRT.webp" 
              alt="EDUSON Logo" 
              className="h-32 w-32 mx-auto mb-6 drop-shadow-2xl animate-float"
            />
            <h1 className="text-luxury text-5xl md:text-7xl font-bold mb-4">
              Premium Drinks
            </h1>
            <h1 className="text-luxury text-5xl md:text-7xl font-bold text-accent mb-6">
              Premium Lifestyle
            </h1>
          </div>

          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto leading-relaxed">
            Quality wines, spirits and beverages delivered nationwide across Nigeria
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/shop">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-6 text-lg">
                Shop Now
              </Button>
            </Link>
            <a href="https://wa.me/234912113016" target="_blank" rel="noopener noreferrer">
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Order on WhatsApp
              </Button>
            </a>
          </div>

          {/* Tagline */}
          <p className="text-accent text-lg font-semibold italic">
            We are all the glitters & we are gold
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-luxury text-4xl md:text-5xl text-center mb-16">Why Choose Us</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Truck,
                title: 'Nationwide Delivery',
                description: 'Fast and reliable delivery across Nigeria'
              },
              {
                icon: Shield,
                title: 'Quality Guarantee',
                description: 'Premium products, authentic certification'
              },
              {
                icon: Zap,
                title: 'Fast Ordering',
                description: 'Quick WhatsApp ordering process'
              },
              {
                icon: Star,
                title: 'Trusted Service',
                description: 'Excellent customer support and service'
              }
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={idx}
                  className="text-center p-6 rounded-lg border border-border hover:border-accent hover:shadow-lg transition-all duration-300"
                >
                  <Icon className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h3 className="text-luxury text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-muted">
        <div className="container">
          <h2 className="text-luxury text-4xl md:text-5xl text-center mb-16">Our Collections</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Link key={category.id} href={`/shop?category=${category.id}`}>
                <a className="group relative overflow-hidden rounded-lg h-80 block">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300"></div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <h3 className="text-luxury text-3xl font-bold mb-2 text-center">{category.name}</h3>
                    <p className="text-sm text-center px-4">{category.description}</p>
                  </div>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-luxury text-4xl md:text-5xl text-center mb-4">Featured Products</h2>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
            Discover our curated selection of premium wines, rare spirits, and exceptional beverages
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 auto-rows-max">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Link href="/shop">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-6">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-luxury text-4xl md:text-5xl mb-8">Trusted by Customers Nationwide</h2>
            <p className="text-lg mb-8 leading-relaxed">
              EDUSON WINERY & SPIRITS is committed to delivering premium quality products with exceptional service. 
              Our nationwide delivery network ensures your orders arrive fresh and on time. 
              Experience luxury beverages with the convenience of WhatsApp ordering.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/234912113016" target="_blank" rel="noopener noreferrer">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-6 gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Start Ordering Now
                </Button>
              </a>
              <Link href="/contact">
                <Button 
                  variant="outline"
                  className="border-accent text-accent hover:bg-accent/10 px-8 py-6"
                >
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-background">
        <div className="container max-w-2xl">
          <div className="text-center mb-8">
            <h2 className="text-luxury text-4xl md:text-5xl mb-4">Stay Updated</h2>
            <p className="text-muted-foreground">
              Subscribe to receive updates about new products and special offers
            </p>
          </div>
          
          <form className="flex flex-col sm:flex-row gap-3">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 rounded-lg border border-border bg-input focus:outline-none focus:ring-2 focus:ring-accent"
              required
            />
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90 px-8">
              Subscribe
            </Button>
          </form>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/234912113016" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-40 bg-accent text-accent-foreground rounded-full p-4 shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}
