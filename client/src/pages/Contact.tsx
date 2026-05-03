import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Contact Page - Minimalist Luxury Design
 * Design: Contact form and company information
 */
export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate form
      if (!formData.name || !formData.email || !formData.message) {
        toast.error('Please fill in all required fields');
        setIsSubmitting(false);
        return;
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Store contact message in localStorage
      const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
      messages.push({
        id: 'msg_' + Date.now(),
        ...formData,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('contactMessages', JSON.stringify(messages));

      toast.success('Message sent successfully! We will contact you soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      toast.error('Failed to send message');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-secondary py-16">
        <div className="container">
          <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4">Get in Touch</h1>
          <p className="text-lg text-muted-foreground">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
          <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent mt-8 max-w-32"></div>
        </div>
      </div>

      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            {/* Email */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Mail size={24} className="text-accent mt-1" />
              </div>
              <div>
                <h3 className="text-2xl lg:text-3xl font-display font-bold mb-2">Email</h3>
                <p className="text-foreground">perrybenjamin433@gmail.com</p>
                <p className="text-sm text-muted-foreground">We'll respond within 24 hours</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <MapPin size={24} className="text-accent mt-1" />
              </div>
              <div>
                <h3 className="text-2xl lg:text-3xl font-display font-bold mb-2">Office</h3>
                <p className="text-foreground">Colwyn House, Sheepen Place</p>
                <p className="text-foreground">Colchester, Essex CO3 3LD</p>
                <p className="text-foreground">England, UK</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Clock size={24} className="text-accent mt-1" />
              </div>
              <div>
                <h3 className="text-2xl lg:text-3xl font-display font-bold mb-2">Hours</h3>
                <p className="text-foreground">Monday - Friday: 9am - 6pm</p>
                <p className="text-foreground">Saturday: 10am - 4pm</p>
                <p className="text-foreground">Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg p-8 shadow-lg">
              <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">Send us a Message</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Full Name *
                  </label>
                  <Input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="text-foreground"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Email Address *
                  </label>
                  <Input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="text-foreground"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    placeholder="+1 (555) 123-4567"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="text-foreground"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Subject
                  </label>
                  <Input
                    type="text"
                    name="subject"
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="text-foreground"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Message *
                  </label>
                  <Textarea
                    name="message"
                    placeholder="Tell us about your inquiry..."
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="text-foreground min-h-32"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="bg-secondary py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-display font-bold mb-4">Frequently Asked Questions</h2>
            <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent mt-8 max-w-32 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                q: 'How do I schedule a property viewing?',
                a: 'Contact our team directly via phone or email, and we will arrange a convenient time for you to view the property.',
              },
              {
                q: 'What are your commission rates?',
                a: 'Our commission rates are competitive and vary based on property type and market conditions. Contact us for a personalized quote.',
              },
              {
                q: 'Do you handle international buyers?',
                a: 'Yes, we work with international clients and can assist with all aspects of the buying process.',
              },
              {
                q: 'How long does the selling process take?',
                a: 'The timeline varies, but typically properties sell within 30-90 days. We work to maximize your property\'s exposure.',
              },
            ].map((item, index) => (
              <div key={index} className="bg-card rounded-lg p-6 shadow-lg">
                <h3 className="text-2xl lg:text-3xl font-display font-bold mb-3">{item.q}</h3>
                <p className="text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
