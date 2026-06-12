import { Truck, MapPin, Clock, Shield } from 'lucide-react';

export default function Delivery() {
  const deliveryAreas = [
    'Lagos', 'Abuja', 'Port Harcourt', 'Kano', 'Ibadan',
    'Benin City', 'Asaba', 'Warri', 'Calabar', 'Enugu',
    'Owerri', 'Aba', 'Onitsha', 'Akure', 'Ilorin',
    'Osogbo', 'Abeokuta', 'Ijebu-Ode', 'Ado-Ekiti', 'Lokoja'
  ];

  const deliveryProcess = [
    {
      icon: Truck,
      title: 'Order Placed',
      description: 'You place your order via WhatsApp with product details and delivery address'
    },
    {
      icon: Shield,
      title: 'Confirmation',
      description: 'Our team confirms availability and provides delivery timeline and payment details'
    },
    {
      icon: Clock,
      title: 'Processing',
      description: 'Your order is carefully packaged and prepared for shipment'
    },
    {
      icon: MapPin,
      title: 'Delivery',
      description: 'Your order is delivered to your location with professional handling'
    }
  ];

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-luxury text-5xl md:text-6xl mb-4">Nationwide Delivery</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Fast, reliable, and professional delivery across Nigeria
          </p>
        </div>

        {/* Delivery Process */}
        <section className="mb-20">
          <h2 className="text-luxury text-4xl md:text-5xl mb-12">How Delivery Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {deliveryProcess.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-4 bg-accent/10 rounded-full">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                  </div>
                  <h3 className="text-luxury text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Coverage Areas */}
        <section className="mb-20">
          <h2 className="text-luxury text-4xl md:text-5xl mb-12">Coverage Areas</h2>
          
          <div className="bg-muted p-12 rounded-lg">
            <p className="text-lg text-muted-foreground mb-8">
              We deliver to major cities and towns across Nigeria. Here are some of our primary delivery areas:
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {deliveryAreas.map((area, idx) => (
                <div 
                  key={idx}
                  className="p-4 bg-background rounded-lg border border-border hover:border-accent transition-colors text-center"
                >
                  <p className="font-semibold text-foreground">{area}</p>
                </div>
              ))}
            </div>

            <p className="text-sm text-muted-foreground mt-8">
              Not seeing your area? Contact us via WhatsApp to inquire about delivery to your location.
            </p>
          </div>
        </section>

        {/* Delivery Information */}
        <section className="mb-20">
          <h2 className="text-luxury text-4xl md:text-5xl mb-12">Delivery Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Delivery Timeline',
                items: [
                  'Same-day delivery: Available for selected areas',
                  'Next-day delivery: Most Lagos locations',
                  'Standard delivery: 3-7 business days nationwide',
                  'Express delivery: Available on request'
                ]
              },
              {
                title: 'Delivery Standards',
                items: [
                  'Professional packaging to ensure product safety',
                  'Temperature-controlled handling for beverages',
                  'Tracking updates via WhatsApp',
                  'Secure delivery with signature confirmation'
                ]
              },
              {
                title: 'Delivery Charges',
                items: [
                  'Free delivery on orders above specified amount',
                  'Flat rate delivery for standard orders',
                  'Express delivery charges vary by location',
                  'Transparent pricing with no hidden charges'
                ]
              },
              {
                title: 'Delivery Guarantee',
                items: [
                  'On-time delivery or money back',
                  'Damage-free guarantee',
                  'Authentic product guarantee',
                  'Professional customer support'
                ]
              }
            ].map((section, idx) => (
              <div key={idx} className="p-8 border border-border rounded-lg">
                <h3 className="text-luxury text-xl font-bold mb-6">{section.title}</h3>
                <ul className="space-y-3">
                  {section.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-3">
                      <span className="text-accent font-bold mt-0.5">✓</span>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Delivery FAQs */}
        <section className="mb-20">
          <h2 className="text-luxury text-4xl md:text-5xl mb-12">Delivery FAQs</h2>
          
          <div className="space-y-6">
            {[
              {
                question: 'How much does delivery cost?',
                answer: 'Delivery charges depend on your location and order value. We offer free delivery on orders above a certain amount. Contact us for specific pricing to your area.'
              },
              {
                question: 'Can I track my order?',
                answer: 'Yes! We provide tracking updates via WhatsApp. You\'ll receive notifications at each stage of the delivery process.'
              },
              {
                question: 'What if I\'m not available for delivery?',
                answer: 'You can arrange a specific delivery time with our team. We\'ll work with you to find a convenient time for delivery.'
              },
              {
                question: 'Do you deliver on weekends and holidays?',
                answer: 'We deliver Monday to Saturday. Holiday deliveries may be available upon request. Contact us for details.'
              },
              {
                question: 'What if my order arrives late?',
                answer: 'We guarantee on-time delivery. If your order arrives late, we offer compensation or a full refund.'
              },
              {
                question: 'How are products packaged?',
                answer: 'All products are carefully packaged with protective materials to ensure they arrive in perfect condition. Premium beverages receive special handling.'
              }
            ].map((faq, idx) => (
              <div key={idx} className="p-6 border border-border rounded-lg hover:border-accent transition-colors">
                <h3 className="text-luxury text-lg font-bold mb-3">{faq.question}</h3>
                <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="text-center bg-secondary text-secondary-foreground p-12 rounded-lg">
          <h2 className="text-luxury text-4xl md:text-5xl mb-6">Need Delivery Information?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Contact our delivery team for specific information about your area
          </p>
          <a 
            href="https://wa.me/234912113016" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-accent text-accent-foreground px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors font-semibold"
          >
            Chat on WhatsApp
          </a>
        </section>
      </div>
    </div>
  );
}
