import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PropertyCard from '@/components/PropertyCard';
import { Star, CheckCircle } from 'lucide-react';

/**
 * Home Page - Minimalist Luxury Real Estate
 * Design: Hero section with search, featured listings, why choose us, testimonials
 * Typography: Playfair Display for headings, Lato for body
 */

const FEATURED_PROPERTIES = [
  {
    id: '1',
    title: 'Stunning Georgian Manor with Grounds',
    price: 3200000,
    location: 'Knightsbridge, London',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-2-3yJfMMxbWKBrJ9NMaYMqcX.webp',
    bedrooms: 6,
    bathrooms: 5,
    sqft: 6500,
    type: 'House',
  },
  {
    id: '2',
    title: 'Luxury Penthouse with Thames Views',
    price: 2800000,
    location: 'Mayfair, London',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-1-UA3RjZmheot9NE62wbg4uQ.webp',
    bedrooms: 4,
    bathrooms: 4,
    sqft: 4200,
    type: 'Apartment',
  },
  {
    id: '3',
    title: 'Period Victorian Townhouse',
    price: 2100000,
    location: 'Chelsea, London',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-3-KA6xkjwXKKYxKtTXSjnCnq.webp',
    bedrooms: 5,
    bathrooms: 4,
    sqft: 4800,
    type: 'House',
  },
  {
    id: '4',
    title: 'Contemporary Luxury Apartment',
    price: 1650000,
    location: 'Belgravia, London',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-4-PDGCTuWh3qgPhyL5jyRmvK.webp',
    bedrooms: 3,
    bathrooms: 3,
    sqft: 3200,
    type: 'Apartment',
  },
  {
    id: '5',
    title: 'Elegant Regency Villa with Private Gardens',
    price: 2450000,
    location: 'Notting Hill, London',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-2-3yJfMMxbWKBrJ9NMaYMqcX.webp',
    bedrooms: 5,
    bathrooms: 4,
    sqft: 5100,
    type: 'House',
  },
  {
    id: '6',
    title: 'Prestigious Townhouse in Mayfair',
    price: 1950000,
    location: 'Mayfair, London',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-1-UA3RjZmheot9NE62wbg4uQ.webp',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3900,
    type: 'House',
  },
];

const TESTIMONIALS = [
  {
    name: 'James Mitchell',
    title: 'Business Executive',
    text: 'Exceptional service and professionalism. Found the perfect London townhouse within weeks.',
    rating: 5,
  },
  {
    name: 'Sarah Thompson',
    title: 'Property Investor',
    text: 'Outstanding portfolio of luxury properties. Their expertise in the UK market is unmatched.',
    rating: 5,
  },
  {
    name: 'David Chen',
    title: 'International Buyer',
    text: 'Professional, knowledgeable, and trustworthy. Best real estate experience I have had.',
    rating: 5,
  },
];

export default function Home() {
  const [searchLocation, setSearchLocation] = useState('');
  const [searchType, setSearchType] = useState('');
  const [searchPrice, setSearchPrice] = useState('');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchLocation) params.append('location', searchLocation);
    if (searchType) params.append('type', searchType);
    if (searchPrice) params.append('price', searchPrice);
    window.location.href = `/properties?${params.toString()}`;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/hero-luxury-home-2kWHYU3D7PFKrdDCBUMCxz.webp"
          alt="Luxury Home"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="container relative z-10 text-white">
          <div className="max-w-2xl">
            <h1 className="text-4xl lg:text-5xl font-display font-bold mb-6">
              Discover Your Dream Property
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Luxury real estate solutions for those who appreciate the finer things in life.
            </p>

            {/* Search Bar */}
            <div className="bg-white rounded-lg p-6 shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Location
                  </label>
                  <Input
                    placeholder="City or address"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Property Type
                  </label>
                  <Select value={searchType} onValueChange={setSearchType}>
                    <SelectTrigger className="text-foreground">
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="house">House</SelectItem>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="land">Land</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Max Price
                  </label>
                  <Select value={searchPrice} onValueChange={setSearchPrice}>
                    <SelectTrigger className="text-foreground">
                      <SelectValue placeholder="Any Price" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any Price</SelectItem>
                      <SelectItem value="500000">Up to £500K</SelectItem>
                      <SelectItem value="1000000">Up to £1M</SelectItem>
                      <SelectItem value="2000000">Up to £2M</SelectItem>
                      <SelectItem value="5000000">Up to £5M</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-end">
                  <Button
                    onClick={handleSearch}
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    Search
                  </Button>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Button
                onClick={() => (window.location.href = '/properties')}
                className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-3 text-lg"
              >
                Browse Properties
              </Button>
              <Button
                variant="outline"
                onClick={() => (window.location.href = '/contact')}
                className="px-8 py-3 text-lg border-white text-white hover:bg-white/10"
              >
                Contact Agent
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              Featured Properties
            </h2>
            <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent max-w-32 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURED_PROPERTIES.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              onClick={() => (window.location.href = '/properties')}
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-3 text-lg"
            >
              View All Properties
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              Why Choose Spicerhaart
            </h2>
            <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent max-w-32 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Expert Knowledge',
                description:
                  'Deep expertise in the UK luxury property market with decades of combined experience.',
              },
              {
                title: 'Exclusive Properties',
                description:
                  'Access to premium properties not listed elsewhere, curated for discerning clients.',
              },
              {
                title: 'White Glove Service',
                description:
                  'Personalized service from initial consultation through closing, tailored to your needs.',
              },
            ].map((item, index) => (
              <div key={index} className="bg-card rounded-lg p-8 shadow-lg text-center">
                <CheckCircle size={40} className="text-accent mx-auto mb-4" />
                <h3 className="text-2xl lg:text-3xl font-display font-bold mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              Client Testimonials
            </h2>
            <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent max-w-32 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <div key={index} className="bg-card rounded-lg p-8 shadow-lg">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="container text-center">
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">
            Ready to Find Your Perfect Property?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Let our expert team guide you through the luxury real estate market and find the
            property of your dreams.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => (window.location.href = '/properties')}
              className="bg-background text-accent hover:bg-background/90 px-8 py-3 text-lg"
            >
              Browse Properties
            </Button>
            <Button
              variant="outline"
              onClick={() => (window.location.href = '/contact')}
              className="px-8 py-3 text-lg border-accent-foreground text-accent-foreground hover:bg-accent-foreground/10"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
