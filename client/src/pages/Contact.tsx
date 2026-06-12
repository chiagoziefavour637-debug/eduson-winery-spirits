import { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Create WhatsApp message
    const message = `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/234912113016?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    
    toast.success('Message sent! Opening WhatsApp...');
  };

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-luxury text-5xl md:text-6xl mb-4">Contact Us</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Get in touch with our team for any inquiries or support
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h3 className="text-luxury text-2xl font-bold mb-6">Contact Information</h3>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Phone className="w-6 h-6 text-accent mt-1" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Phone</h4>
                <a href="tel:09121130161" className="text-muted-foreground hover:text-accent transition-colors">
                  09121130161
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <MessageCircle className="w-6 h-6 text-accent mt-1" />
              </div>
              <div>
                <h4 className="font-bold mb-1">WhatsApp</h4>
                <a 
                  href="https://wa.me/234912113016" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  Chat with us
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Mail className="w-6 h-6 text-accent mt-1" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Email</h4>
                <a 
                  href="mailto:munachimsotheobald9@gmail.com"
                  className="text-muted-foreground hover:text-accent transition-colors break-all"
                >
                  munachimsotheobald9@gmail.com
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <MapPin className="w-6 h-6 text-accent mt-1" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Address</h4>
                <p className="text-muted-foreground">
                  BYC Road, By Ibusa Junction<br />
                  Oshimili South LGA<br />
                  Delta State, Asaba<br />
                  Nigeria
                </p>
              </div>
            </div>

            {/* Business Hours */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Clock className="w-6 h-6 text-accent mt-1" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Business Hours</h4>
                <p className="text-muted-foreground">
                  Monday - Friday: 9:00 AM - 6:00 PM<br />
                  Saturday: 10:00 AM - 4:00 PM<br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-muted p-8 rounded-lg">
              <h3 className="text-luxury text-2xl font-bold mb-6">Send us a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select a subject</option>
                    <option value="Product Inquiry">Product Inquiry</option>
                    <option value="Delivery Question">Delivery Question</option>
                    <option value="Order Status">Order Status</option>
                    <option value="Feedback">Feedback</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message here..."
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    required
                  ></textarea>
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-3 text-lg"
                >
                  Send Message via WhatsApp
                </Button>
              </form>

              <p className="text-xs text-muted-foreground mt-4 text-center">
                Your message will be sent directly to our WhatsApp for faster response
              </p>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <section className="mb-20">
          <h2 className="text-luxury text-4xl md:text-5xl mb-8">Find Us</h2>
          <div className="bg-muted rounded-lg overflow-hidden h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-accent/30 mx-auto mb-4" />
              <p className="text-muted-foreground">
                BYC Road, By Ibusa Junction, Asaba, Delta State, Nigeria
              </p>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="bg-secondary text-secondary-foreground p-12 rounded-lg">
          <h2 className="text-luxury text-4xl md:text-5xl text-center mb-8">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a 
              href="https://wa.me/234912113016" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-accent text-accent-foreground px-6 py-4 rounded-lg hover:bg-accent/90 transition-colors font-semibold"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
            <a 
              href="tel:09121130161"
              className="flex items-center justify-center gap-3 border border-accent text-accent px-6 py-4 rounded-lg hover:bg-accent/10 transition-colors font-semibold"
            >
              <Phone className="w-5 h-5" />
              Call Us
            </a>
            <a 
              href="mailto:munachimsotheobald9@gmail.com"
              className="flex items-center justify-center gap-3 border border-accent text-accent px-6 py-4 rounded-lg hover:bg-accent/10 transition-colors font-semibold"
            >
              <Mail className="w-5 h-5" />
              Send Email
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
