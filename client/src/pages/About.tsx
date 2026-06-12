import { Award, Heart, Target, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-luxury text-5xl md:text-6xl mb-4">About EDUSON</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Premium wine, spirits, and beverages delivered nationwide across Nigeria
          </p>
        </div>

        {/* Company Story */}
        <section className="mb-20">
          <h2 className="text-luxury text-4xl md:text-5xl mb-8">Our Story</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-lg leading-relaxed">
              <p>
                EDUSON WINERY & SPIRITS was founded with a simple yet powerful vision: to bring premium quality beverages to every corner of Nigeria. 
                We believe that everyone deserves access to the finest wines, spirits, and beverages without compromise on quality or authenticity.
              </p>
              <p>
                Our journey began with a commitment to curating only the best products from around the world. 
                Each item in our collection is carefully selected to meet our rigorous standards for quality, authenticity, and taste.
              </p>
              <p>
                Today, we're proud to serve customers nationwide, delivering premium beverages with the same dedication to excellence that started our mission.
              </p>
            </div>
            <div className="bg-muted rounded-lg h-96 flex items-center justify-center">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663754008716/8cCMjhMaZHE9sq8ZbF89L5/eduson-logo-494gndt5BeASdFbHwSwh6G.webp" 
                alt="EDUSON Logo" 
                className="h-48 w-48 opacity-50"
              />
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="mb-20">
          <h2 className="text-luxury text-4xl md:text-5xl mb-12">Our Foundation</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission */}
            <div className="p-8 border border-border rounded-lg hover:border-accent transition-colors">
              <Target className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-luxury text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To deliver premium quality wines, spirits, and beverages nationwide with exceptional service, 
                ensuring every customer experiences luxury and satisfaction.
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 border border-border rounded-lg hover:border-accent transition-colors">
              <Award className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-luxury text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To become Nigeria's most trusted premium beverage brand, recognized for quality, authenticity, 
                and commitment to customer excellence.
              </p>
            </div>

            {/* Values */}
            <div className="p-8 border border-border rounded-lg hover:border-accent transition-colors">
              <Heart className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-luxury text-2xl font-bold mb-4">Our Values</h3>
              <p className="text-muted-foreground leading-relaxed">
                Quality, Authenticity, Integrity, Customer Focus, and Excellence. 
                These values guide every decision we make.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="mb-20">
          <h2 className="text-luxury text-4xl md:text-5xl mb-12">Why Choose Us</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Premium Quality',
                description: 'Every product is carefully selected and verified for authenticity and quality'
              },
              {
                title: 'Nationwide Delivery',
                description: 'Fast and reliable delivery across Nigeria with professional handling'
              },
              {
                title: 'Authentic Products',
                description: 'All products are certified authentic with proper documentation'
              },
              {
                title: 'Expert Curation',
                description: 'Our team of experts selects only the finest beverages for our collection'
              },
              {
                title: 'Customer Support',
                description: 'Dedicated support team available via WhatsApp and email'
              },
              {
                title: 'Competitive Pricing',
                description: 'Premium quality at competitive prices with no hidden charges'
              }
            ].map((item, idx) => (
              <div key={idx} className="p-6 bg-muted rounded-lg">
                <h3 className="text-luxury text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-20">
          <h2 className="text-luxury text-4xl md:text-5xl mb-12">Our Team</h2>
          
          <div className="bg-secondary text-secondary-foreground p-12 rounded-lg">
            <div className="flex items-center gap-4 mb-6">
              <Users className="w-12 h-12 text-accent" />
              <h3 className="text-luxury text-2xl font-bold">Dedicated Professionals</h3>
            </div>
            <p className="text-lg leading-relaxed">
              Our team consists of passionate professionals with years of experience in the beverage industry. 
              We're committed to providing exceptional service and ensuring every customer receives the best experience possible. 
              From product selection to delivery, we handle every detail with care and professionalism.
            </p>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="text-center">
          <h2 className="text-luxury text-4xl md:text-5xl mb-6">Get in Touch</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Contact us via WhatsApp, email, or phone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://wa.me/234912113016" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-accent text-accent-foreground px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors font-semibold"
            >
              Chat on WhatsApp
            </a>
            <a 
              href="mailto:munachimsotheobald9@gmail.com"
              className="inline-block border border-accent text-accent px-8 py-3 rounded-lg hover:bg-accent/10 transition-colors font-semibold"
            >
              Send Email
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
