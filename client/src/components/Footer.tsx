import { Link } from 'wouter';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground mt-20">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/logo-eduson-enhanced-UrrFQMewgXq3EdJpMFLeRT.webp" 
                alt="EDUSON Logo" 
                className="h-14 w-14 drop-shadow-lg"
              />
              <div>
                <div className="text-luxury font-bold">EDUSON</div>
                <div className="text-xs">Winery & Spirits</div>
              </div>
            </div>
            <p className="text-sm text-secondary-foreground/80">
              Premium wine, spirits, and beverages delivered nationwide across Nigeria.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-accent mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/">
                  <a className="hover:text-accent transition-colors">Home</a>
                </Link>
              </li>
              <li>
                <Link href="/shop">
                  <a className="hover:text-accent transition-colors">Shop</a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a className="hover:text-accent transition-colors">About Us</a>
                </Link>
              </li>
              <li>
                <Link href="/how-to-order">
                  <a className="hover:text-accent transition-colors">How to Order</a>
                </Link>
              </li>
              <li>
                <Link href="/delivery">
                  <a className="hover:text-accent transition-colors">Delivery Info</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-bold text-accent mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop?category=wines">
                  <a className="hover:text-accent transition-colors">Premium Wines</a>
                </Link>
              </li>
              <li>
                <Link href="/shop?category=spirits">
                  <a className="hover:text-accent transition-colors">Rare Spirits</a>
                </Link>
              </li>
              <li>
                <Link href="/shop?category=beverages">
                  <a className="hover:text-accent transition-colors">Beverages</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-accent mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="tel:09121130161" className="hover:text-accent transition-colors">
                  09121130161
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="https://wa.me/234912113016" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                  WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="mailto:munachimsotheobald9@gmail.com" className="hover:text-accent transition-colors break-all">
                  munachimsotheobald9@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  BYC Road, By Ibusa Junction, Oshimili South LGA, Delta State, Asaba, Nigeria
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="gold-divider mb-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-secondary-foreground/70">
          <p>&copy; {currentYear} EDUSON WINERY & SPIRITS. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">FAQ</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
