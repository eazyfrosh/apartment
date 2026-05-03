import { useRoute, useLocation } from 'wouter';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Heart, Bed, Bath, Ruler, MapPin, Phone, Mail } from 'lucide-react';
import { toast } from 'sonner';
import ImageGallery from '@/components/ImageGallery';

/**
 * Property Detail Page - Minimalist Luxury Design
 * Design: Full property information with image gallery, details, and contact form
 */

const PROPERTY_DATA: Record<string, any> = {
  '1': {
    id: '1',
    title: 'Stunning Georgian Manor with Grounds',
    price: 3200000,
    location: 'Knightsbridge, London',
    images: [
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-2-3yJfMMxbWKBrJ9NMaYMqcX.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-1-UA3RjZmheot9NE62wbg4uQ.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-3-KA6xkjwXKKYxKtTXSjnCnq.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-4-PDGCTuWh3qgPhyL5jyRmvK.webp',
    ],
    bedrooms: 6,
    bathrooms: 5,
    sqft: 6500,
    type: 'House',
    description:
      'Exquisite Georgian manor set in prestigious Knightsbridge, featuring original architectural details, soaring ceilings, and expansive grounds. This exceptional residence offers the perfect blend of historic charm and contemporary luxury.',
    features: [
      'Original cornicing and fireplaces',
      'Marble flooring throughout',
      'Wine cellar',
      'Private cinema',
      'Infinity pool and spa',
      'Guest house',
      'Gated entrance with security',
      'Mature landscaped gardens',
    ],
  },
  '2': {
    id: '2',
    title: 'Luxury Penthouse with Thames Views',
    price: 2800000,
    location: 'Mayfair, London',
    images: [
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-1-UA3RjZmheot9NE62wbg4uQ.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-2-3yJfMMxbWKBrJ9NMaYMqcX.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-3-KA6xkjwXKKYxKtTXSjnCnq.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-4-PDGCTuWh3qgPhyL5jyRmvK.webp',
    ],
    bedrooms: 4,
    bathrooms: 4,
    sqft: 4200,
    type: 'Apartment',
    description:
      'Exclusive penthouse in the heart of Mayfair with panoramic views of the Thames and London skyline. Premium finishes, state-of-the-art amenities, and world-class concierge service.',
    features: [
      'Concierge service 24/7',
      'Rooftop terrace with views',
      'Private elevator access',
      'Chef kitchen with Miele appliances',
      'Spa bathroom with steam room',
      'Smart home automation',
      'Secure parking',
      'Gym and wellness center',
    ],
  },
  '3': {
    id: '3',
    title: 'Period Victorian Townhouse',
    price: 2100000,
    location: 'Chelsea, London',
    images: [
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-3-KA6xkjwXKKYxKtTXSjnCnq.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-4-PDGCTuWh3qgPhyL5jyRmvK.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-1-UA3RjZmheot9NE62wbg4uQ.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-2-3yJfMMxbWKBrJ9NMaYMqcX.webp',
    ],
    bedrooms: 5,
    bathrooms: 4,
    sqft: 4800,
    type: 'House',
    description:
      'Beautifully restored Victorian townhouse in Chelsea with period features and modern amenities. Located on a prestigious tree-lined street, this elegant property combines historic character with contemporary comfort.',
    features: [
      'Original Victorian features',
      'High ceilings and sash windows',
      'Modern kitchen',
      'Library and study',
      'Patio garden',
      'Hardwood flooring',
      'Central heating system',
      'Close to Chelsea shops and restaurants',
    ],
  },
  '4': {
    id: '4',
    title: 'Contemporary Luxury Apartment',
    price: 1650000,
    location: 'Belgravia, London',
    images: [
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-4-PDGCTuWh3qgPhyL5jyRmvK.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-3-KA6xkjwXKKYxKtTXSjnCnq.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-2-3yJfMMxbWKBrJ9NMaYMqcX.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-1-UA3RjZmheot9NE62wbg4uQ.webp',
    ],
    bedrooms: 3,
    bathrooms: 3,
    sqft: 3200,
    type: 'Apartment',
    description:
      'Modern luxury apartment in prestigious Belgravia with elegant interiors and premium finishes. Perfect for the discerning buyer seeking contemporary living in London\'s most exclusive neighborhood.',
    features: [
      'Open-plan living space',
      'Italian marble finishes',
      'Bespoke fitted kitchen',
      'Underfloor heating',
      'Balcony with views',
      'Air conditioning',
      'Secure entry system',
      'Residents\' garden access',
    ],
  },
  '5': {
    id: '5',
    title: 'Elegant Regency Villa with Private Gardens',
    price: 2450000,
    location: 'Notting Hill, London',
    images: [
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-2-3yJfMMxbWKBrJ9NMaYMqcX.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-1-UA3RjZmheot9NE62wbg4uQ.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-4-PDGCTuWh3qgPhyL5jyRmvK.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-3-KA6xkjwXKKYxKtTXSjnCnq.webp',
    ],
    bedrooms: 5,
    bathrooms: 4,
    sqft: 5100,
    type: 'House',
    description:
      'Stunning Regency villa in the heart of Notting Hill with private gardens and period charm. This prestigious residence features elegant proportions, original details, and a prime location near the vibrant Portobello Road.',
    features: [
      'Regency architectural details',
      'Private walled gardens',
      'Grand entrance hall',
      'Drawing room with fireplace',
      'Dining room',
      'Modern kitchen',
      'Terrace',
      'Close to Portobello Road',
    ],
  },
  '6': {
    id: '6',
    title: 'Prestigious Townhouse in Mayfair',
    price: 1950000,
    location: 'Mayfair, London',
    images: [
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-1-UA3RjZmheot9NE62wbg4uQ.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-2-3yJfMMxbWKBrJ9NMaYMqcX.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-3-KA6xkjwXKKYxKtTXSjnCnq.webp',
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-4-PDGCTuWh3qgPhyL5jyRmvK.webp',
    ],
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3900,
    type: 'House',
    description:
      'Prestigious townhouse in the heart of Mayfair, one of London\'s most exclusive neighborhoods. Featuring elegant interiors, period features, and exceptional location near fine dining and luxury shopping.',
    features: [
      'Period townhouse charm',
      'Grand staircase',
      'Formal reception rooms',
      'Modern kitchen',
      'Courtyard garden',
      'Marble fireplaces',
      'Hardwood floors',
      'Near Mayfair restaurants',
    ],
  },
};

export default function PropertyDetail() {
  const [match, params] = useRoute('/property/:id');
  const [, setLocation] = useLocation();
  const [isFavorite, setIsFavorite] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!match) {
    return null;
  }

  const property = PROPERTY_DATA[params?.id] || PROPERTY_DATA['1'];

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Store inquiry in localStorage
      const inquiries = JSON.parse(localStorage.getItem('inquiries') || '[]');
      inquiries.push({
        id: 'inquiry_' + Date.now(),
        propertyId: property.id,
        propertyTitle: property.title,
        name: inquiryName,
        email: inquiryEmail,
        message: inquiryMessage,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('inquiries', JSON.stringify(inquiries));

      toast.success('Inquiry sent successfully!');
      setInquiryName('');
      setInquiryEmail('');
      setInquiryMessage('');
    } catch (error) {
      toast.error('Failed to send inquiry');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <ImageGallery images={property.images} title={property.title} />

            {/* Price and Title */}
            <div className="space-y-4">
              <div className="flex items-baseline justify-between">
                <h1 className="text-4xl lg:text-5xl font-display font-bold">
                  £{property.price.toLocaleString()}
                </h1>
                <span className="bg-accent text-accent-foreground px-4 py-2 rounded text-sm font-bold uppercase">
                  {property.type}
                </span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-display font-bold">
                {property.title}
              </h2>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin size={20} />
                <span className="text-lg">{property.location}</span>
              </div>
              <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
            </div>

            {/* Key Details */}
            <div className="grid grid-cols-3 gap-6 py-8 border-b border-border">
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Bed size={32} className="text-accent" />
                </div>
                <p className="text-2xl lg:text-3xl font-display font-bold text-foreground">
                  {property.bedrooms}
                </p>
                <p className="text-sm text-muted-foreground">Bedrooms</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Bath size={32} className="text-accent" />
                </div>
                <p className="text-2xl lg:text-3xl font-display font-bold text-foreground">
                  {property.bathrooms}
                </p>
                <p className="text-sm text-muted-foreground">Bathrooms</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Ruler size={32} className="text-accent" />
                </div>
                <p className="text-2xl lg:text-3xl font-display font-bold text-foreground">
                  {property.sqft.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">Sq. Feet</p>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-3xl lg:text-4xl font-display font-bold mb-4">
                About This Property
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-3xl lg:text-4xl font-display font-bold mb-6">
                Property Features
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {property.features.map((feature: string, index: number) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Contact Agent Card */}
            <div className="bg-card rounded-lg p-8 shadow-lg sticky top-24 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl lg:text-3xl font-display font-bold">Contact Agent</h3>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="text-accent hover:scale-110 transition-transform duration-300"
                >
                  <Heart
                    size={24}
                    className={isFavorite ? 'fill-accent' : ''}
                  />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail size={20} className="text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-foreground font-semibold">perrybenjamin433@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>

              {/* Inquiry Form */}
              <form onSubmit={handleSubmitInquiry} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Name
                  </label>
                  <Input
                    placeholder="Your name"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    required
                    className="text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Email
                  </label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    required
                    className="text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Message
                  </label>
                  <Textarea
                    placeholder="Tell us about your interest..."
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    required
                    className="text-foreground min-h-24"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                </Button>
              </form>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => setLocation('/properties')}
              >
                Back to Properties
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
