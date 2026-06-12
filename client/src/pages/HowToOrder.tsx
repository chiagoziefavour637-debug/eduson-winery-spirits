import { MessageCircle, CheckCircle, Truck, Phone } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

export default function HowToOrder() {
  const steps = [
    {
      number: 1,
      title: 'Browse Our Collection',
      description: 'Visit our shop and explore our premium selection of wines, spirits, and beverages. Use filters to find exactly what you\'re looking for.',
      icon: null
    },
    {
      number: 2,
      title: 'Click "Order on WhatsApp"',
      description: 'Select your desired product and click the "Order on WhatsApp" button. This will open WhatsApp with a pre-filled message.',
      icon: MessageCircle
    },
    {
      number: 3,
      title: 'Confirm Your Order',
      description: 'Review the order details and add any special instructions. Our team will respond to confirm availability and provide delivery information.',
      icon: CheckCircle
    },
    {
      number: 4,
      title: 'Receive Your Order',
      description: 'Once confirmed, we\'ll arrange fast delivery to your location nationwide. Track your order and receive updates via WhatsApp.',
      icon: Truck
    }
  ];

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-luxury text-5xl md:text-6xl mb-4">How to Order</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Simple, fast, and convenient ordering through WhatsApp
          </p>
        </div>

        {/* Steps */}
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="relative">
                  {/* Step Number */}
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-16 w-16 rounded-full bg-accent text-accent-foreground">
                        {Icon ? (
                          <Icon className="w-8 h-8" />
                        ) : (
                          <span className="text-luxury text-2xl font-bold">{step.number}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-luxury text-2xl font-bold mb-3">{step.title}</h3>
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Connector Line */}
                  {idx < steps.length - 1 && (
                    <div className="hidden md:block absolute left-8 top-24 w-0.5 h-32 bg-accent/20"></div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mb-20 bg-secondary text-secondary-foreground p-12 rounded-lg">
          <div className="text-center">
            <h2 className="text-luxury text-4xl md:text-5xl mb-6">Ready to Order?</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              Start shopping now and experience premium beverages delivered to your doorstep
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/shop">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-6">
                  Shop Now
                </Button>
              </Link>
              <a href="https://wa.me/234912113016" target="_blank" rel="noopener noreferrer">
                <Button 
                  variant="outline"
                  className="border-accent text-accent hover:bg-accent/10 px-8 py-6 gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-20">
          <h2 className="text-luxury text-4xl md:text-5xl mb-12">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            {[
              {
                question: 'How long does delivery take?',
                answer: 'Delivery times vary depending on your location within Nigeria. Most orders are delivered within 3-7 business days. We\'ll provide specific delivery dates when confirming your order.'
              },
              {
                question: 'Do you deliver nationwide?',
                answer: 'Yes! We deliver to all major cities and towns across Nigeria. Contact us for specific delivery information to your area.'
              },
              {
                question: 'What payment methods do you accept?',
                answer: 'We accept various payment methods including bank transfers, mobile money, and cash on delivery. Payment details will be confirmed when you place your order.'
              },
              {
                question: 'Can I cancel or modify my order?',
                answer: 'Yes, you can cancel or modify your order within 24 hours of placing it. Contact our team via WhatsApp to make changes.'
              },
              {
                question: 'Are all products authentic?',
                answer: 'Absolutely! All our products are 100% authentic and come with proper certification. We guarantee the authenticity of every item.'
              },
              {
                question: 'What if my order arrives damaged?',
                answer: 'If your order arrives damaged, please contact us immediately with photos. We\'ll arrange a replacement or refund right away.'
              }
            ].map((faq, idx) => (
              <div key={idx} className="p-6 border border-border rounded-lg hover:border-accent transition-colors">
                <h3 className="text-luxury text-lg font-bold mb-3">{faq.question}</h3>
                <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="text-center">
          <h2 className="text-luxury text-4xl md:text-5xl mb-6">Need Help?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our customer support team is available to help you with any questions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://wa.me/234912113016" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors font-semibold"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Support
            </a>
            <a 
              href="tel:09121130161"
              className="inline-flex items-center gap-2 border border-accent text-accent px-8 py-3 rounded-lg hover:bg-accent/10 transition-colors font-semibold"
            >
              <Phone className="w-5 h-5" />
              Call Us
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
