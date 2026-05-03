import { useState, useMemo } from 'react';
import { useSearch } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PropertyCard from '@/components/PropertyCard';

/**
 * Properties Page - Minimalist Luxury Design
 * Design: Grid of properties with filter sidebar
 */

const ALL_PROPERTIES = [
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
  {
    id: '7',
    title: 'Exclusive Kensington Palace Gardens Estate',
    price: 4200000,
    location: 'Kensington, London',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-3-KA6xkjwXKKYxKtTXSjnCnq.webp',
    bedrooms: 7,
    bathrooms: 6,
    sqft: 7200,
    type: 'House',
  },
  {
    id: '8',
    title: 'Prime Development Land in Mayfair',
    price: 2200000,
    location: 'Mayfair, London',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-4-PDGCTuWh3qgPhyL5jyRmvK.webp',
    bedrooms: 0,
    bathrooms: 0,
    sqft: 12000,
    type: 'Land',
  },
  {
    id: '9',
    title: 'Modern Luxury Apartment in South Kensington',
    price: 1800000,
    location: 'South Kensington, London',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-2-3yJfMMxbWKBrJ9NMaYMqcX.webp',
    bedrooms: 3,
    bathrooms: 3,
    sqft: 3600,
    type: 'Apartment',
  },
  {
    id: '10',
    title: 'Elegant Townhouse in Fitzrovia',
    price: 1750000,
    location: 'Fitzrovia, London',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-1-UA3RjZmheot9NE62wbg4uQ.webp',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3700,
    type: 'House',
  },
  {
    id: '11',
    title: 'Luxury Penthouse in Knightsbridge',
    price: 3100000,
    location: 'Knightsbridge, London',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-3-KA6xkjwXKKYxKtTXSjnCnq.webp',
    bedrooms: 4,
    bathrooms: 4,
    sqft: 4500,
    type: 'Apartment',
  },
  {
    id: '12',
    title: 'Historic Manor House in Mayfair',
    price: 2650000,
    location: 'Mayfair, London',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-4-PDGCTuWh3qgPhyL5jyRmvK.webp',
    bedrooms: 6,
    bathrooms: 5,
    sqft: 5600,
    type: 'House',
  },
];

export default function Properties() {
  const search = useSearch();
  const params = new URLSearchParams(search);

  const [filterType, setFilterType] = useState(params.get('type') || '');
  const [filterLocation, setFilterLocation] = useState(params.get('location') || '');
  const [filterMaxPrice, setFilterMaxPrice] = useState(params.get('price') || '');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProperties = useMemo(() => {
    let filtered = ALL_PROPERTIES;

    if (filterType) {
      filtered = filtered.filter((p) => p.type.toLowerCase() === filterType.toLowerCase());
    }

    if (filterLocation) {
      filtered = filtered.filter((p) =>
        p.location.toLowerCase().includes(filterLocation.toLowerCase())
      );
    }

    if (filterMaxPrice) {
      const maxPrice = parseInt(filterMaxPrice);
      filtered = filtered.filter((p) => p.price <= maxPrice);
    }

    // Sort
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [filterType, filterLocation, filterMaxPrice, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4">
            Luxury Properties
          </h1>
          <p className="text-lg text-muted-foreground">
            Discover our exclusive collection of premium properties across London
          </p>
          <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent max-w-32 mt-8"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg p-6 shadow-lg sticky top-24 space-y-6">
              <h3 className="text-2xl lg:text-3xl font-display font-bold">Filters</h3>

              {/* Property Type Filter */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Property Type
                </label>
                <Select value={filterType} onValueChange={setFilterType}>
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

              {/* Location Filter */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Location
                </label>
                <Input
                  placeholder="Search location..."
                  value={filterLocation}
                  onChange={(e) => setFilterLocation(e.target.value)}
                  className="text-foreground"
                />
              </div>

              {/* Price Filter */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Max Price
                </label>
                <Select value={filterMaxPrice} onValueChange={setFilterMaxPrice}>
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

              {/* Sort Filter */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Sort By
                </label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="text-foreground">
                    <SelectValue placeholder="Featured" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Reset Filters */}
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  setFilterType('');
                  setFilterLocation('');
                  setFilterMaxPrice('');
                  setSortBy('featured');
                }}
              >
                Reset Filters
              </Button>
            </div>
          </div>

          {/* Properties Grid */}
          <div className="lg:col-span-3">
            {filteredProperties.length > 0 ? (
              <>
                <div className="mb-6 text-sm text-muted-foreground">
                  Showing {filteredProperties.length} of {ALL_PROPERTIES.length} properties
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {filteredProperties.map((property) => (
                    <PropertyCard key={property.id} {...property} />
                  ))}
                </div>
              </>
            ) : (
              <div className="bg-card rounded-lg p-12 text-center shadow-lg">
                <h3 className="text-2xl lg:text-3xl font-display font-bold mb-2">
                  No Properties Found
                </h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters to find more properties
                </p>
                <Button
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={() => {
                    setFilterType('');
                    setFilterLocation('');
                    setFilterMaxPrice('');
                    setSortBy('featured');
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
