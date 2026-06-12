import { Link } from 'wouter';
import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/data/products';
import { openWhatsApp } from '@/lib/whatsapp';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleOrderClick = () => {
    openWhatsApp({
      productName: product.name,
      quantity: 1,
    });
  };

  return (
    <div className="group bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
      {/* Product Image */}
      <div className="relative overflow-hidden h-72 bg-muted flex-shrink-0">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-luxury text-lg font-bold text-foreground mb-2 line-clamp-2">
          {product.name}
        </h3>
        
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Benefits */}
        <div className="mb-4">
          <ul className="text-xs text-muted-foreground space-y-1">
            {product.benefits.slice(0, 2).map((benefit, idx) => (
              <li key={idx} className="flex items-center gap-1">
                <span className="text-accent">✓</span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        {/* Price and Action */}
        <div className="flex items-center justify-between gap-2 mt-auto">
          <div>
            <p className="text-xs text-muted-foreground">Price</p>
            <p className="text-sm font-bold text-foreground">{product.price}</p>
          </div>
          
          <div className="flex gap-2">
            <Link href={`/product/${product.id}`}>
              <Button 
                variant="outline" 
                size="sm"
                className="border-accent text-accent hover:bg-accent/10"
              >
                View
              </Button>
            </Link>
            
            <Button 
              size="sm"
              className="bg-accent text-accent-foreground hover:bg-accent/90 gap-1"
              onClick={handleOrderClick}
              disabled={!product.available}
            >
              <MessageCircle className="w-3 h-3" />
              <span className="hidden sm:inline">Order</span>
            </Button>
          </div>
        </div>

        {!product.available && (
          <p className="text-xs text-destructive mt-2 font-medium">Out of Stock</p>
        )}
      </div>
    </div>
  );
}
