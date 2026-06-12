import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'About', href: '/about' },
    { label: 'How to Order', href: '/how-to-order' },
    { label: 'Delivery', href: '/delivery' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img 
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/logo-eduson-enhanced-UrrFQMewgXq3EdJpMFLeRT.webp" 
              alt="EDUSON Logo" 
              className="h-16 w-16 drop-shadow-lg"
            />
            <div className="hidden sm:block">
              <div className="text-luxury text-lg font-bold text-foreground">EDUSON</div>
              <div className="text-xs text-muted-foreground">Winery & Spirits</div>
            </div>
          </a>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <a className="text-sm font-medium text-foreground hover:text-accent transition-colors duration-200">
                {item.label}
              </a>
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <a 
            href="https://wa.me/234912113016" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden sm:flex"
          >
            <Button 
              className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Order on WhatsApp</span>
            </Button>
          </a>

          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMenu}
            className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="lg:hidden bg-background border-t border-border">
          <div className="container py-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a 
                  className="block px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              </Link>
            ))}
            <a 
              href="https://wa.me/234912113016" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block"
              onClick={() => setIsMenuOpen(false)}
            >
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                <MessageCircle className="w-4 h-4" />
                Order on WhatsApp
              </Button>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
