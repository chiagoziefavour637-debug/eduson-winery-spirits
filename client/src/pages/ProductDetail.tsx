import { useState } from 'react';
import { useRoute, Link } from 'wouter';
import { MessageCircle, ArrowLeft, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/ProductCard';
import { getProductById, getProductsByCategory, products } from '@/data/products';
import { openWhatsApp } from '@/lib/whatsapp';

export default function ProductDetail() {
  const [match, params] = useRoute('/product/:id');
  const [quantity, setQuantity] = useState(1);

  if (!match) return null;

  const product = getProductById(params!.id);

  if (!product) {
    return (
      <div className="min-h-screen pt-20 pb-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <Link href="/shop">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              Back to Shop
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = getProductsByCategory(product.category)
    .filter(p => p.id !== product.id)
    .slice(0, 3);

  const handleOrderClick = () => {
    openWhatsApp({
      productName: product.name,
      quantity: quantity,
    });
  };

  const incrementQuantity = () => setQuantity(q => q + 1);
  const decrementQuantity = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container">
        {/* Back Button */}
        <Link href="/shop">
          <a className="inline-flex items-center gap-2 text-accent hover:underline mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Shop
          </a>
        </Link>

        {/* Product Detail */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          {/* Product Image */}
          <div className="flex items-center justify-center bg-muted rounded-lg h-96 md:h-full">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-luxury text-4xl md:text-5xl font-bold mb-4">
              {product.name}
            </h1>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Price */}
            <div className="mb-8 p-6 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">Price</p>
              <p className="text-3xl font-bold text-accent">{product.price}</p>
            </div>

            {/* Benefits */}
            <div className="mb-8">
              <h3 className="text-luxury text-xl font-bold mb-4">Benefits</h3>
              <ul className="space-y-3">
                {product.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <span className="text-accent font-bold">✓</span>
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Availability */}
            <div className="mb-8">
              <p className={`text-lg font-semibold ${product.available ? 'text-green-600' : 'text-destructive'}`}>
                {product.available ? '✓ In Stock' : '✗ Out of Stock'}
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="mb-8">
              <h3 className="text-luxury text-lg font-bold mb-4">Quantity</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={decrementQuantity}
                  className="p-2 border border-border rounded-lg hover:bg-muted transition-colors"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
                <button
                  onClick={incrementQuantity}
                  className="p-2 border border-border rounded-lg hover:bg-muted transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Order Button */}
            <Button 
              onClick={handleOrderClick}
              disabled={!product.available}
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-6 text-lg gap-2 mb-4"
            >
              <MessageCircle className="w-5 h-5" />
              Order on WhatsApp
            </Button>

            {/* Contact Info */}
            <div className="p-6 bg-muted rounded-lg text-center">
              <p className="text-sm text-muted-foreground mb-2">Need help?</p>
              <a 
                href="https://wa.me/234912113016" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-accent font-semibold hover:underline"
              >
                Chat with us on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mb-20">
            <h2 className="text-luxury text-4xl md:text-5xl mb-12">Related Products</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </section>
        )}

        {/* Product Details */}
        <section className="bg-muted p-12 rounded-lg">
          <h2 className="text-luxury text-2xl font-bold mb-6">Product Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold mb-2">Category</h3>
              <p className="text-muted-foreground capitalize">{product.category}</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Availability</h3>
              <p className="text-muted-foreground">
                {product.available ? 'In Stock - Ready to Order' : 'Currently Unavailable'}
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Delivery</h3>
              <p className="text-muted-foreground">Nationwide delivery available</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Quality Guarantee</h3>
              <p className="text-muted-foreground">100% authentic, certified products</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
