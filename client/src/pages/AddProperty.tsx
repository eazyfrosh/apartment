import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

/**
 * Add Property Page - Agent Property Listing
 * Design: Clean form for adding new properties
 */
export default function AddProperty() {
  const [, setLocation] = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    price: '',
    location: '',
    description: '',
    bedrooms: '',
    bathrooms: '',
    sqft: '',
    type: '',
    imageUrl: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user) {
      setLocation('/login');
      return;
    }
    setIsLoggedIn(true);
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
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
      if (
        !formData.title ||
        !formData.price ||
        !formData.location ||
        !formData.bedrooms ||
        !formData.bathrooms ||
        !formData.sqft ||
        !formData.type
      ) {
        toast.error('Please fill in all required fields');
        setIsSubmitting(false);
        return;
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Store property in localStorage
      const properties = JSON.parse(localStorage.getItem('userProperties') || '[]');
      const newProperty = {
        id: 'prop_' + Date.now(),
        ...formData,
        price: parseInt(formData.price),
        bedrooms: parseInt(formData.bedrooms),
        bathrooms: parseInt(formData.bathrooms),
        sqft: parseInt(formData.sqft),
        createdAt: new Date().toISOString(),
      };
      properties.push(newProperty);
      localStorage.setItem('userProperties', JSON.stringify(properties));

      toast.success('Property added successfully!');
      setFormData({
        title: '',
        price: '',
        location: '',
        description: '',
        bedrooms: '',
        bathrooms: '',
        sqft: '',
        type: '',
        imageUrl: '',
      });

      // Redirect to dashboard
      setTimeout(() => setLocation('/dashboard'), 1500);
    } catch (error) {
      toast.error('Failed to add property');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container max-w-2xl">
        <div className="mb-12">
          <h1 className="text-display-lg mb-2">Add New Property</h1>
          <p className="text-lg text-muted-foreground">
            List a new property for sale or rent
          </p>
          <div className="divider-gold mt-8 max-w-32"></div>
        </div>

        <div className="bg-card rounded-lg p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Property Title *
              </label>
              <Input
                type="text"
                name="title"
                placeholder="e.g., Luxury Modern Villa with Mountain Views"
                value={formData.title}
                onChange={handleInputChange}
                required
                className="text-foreground"
              />
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Price ($) *
              </label>
              <Input
                type="number"
                name="price"
                placeholder="e.g., 2500000"
                value={formData.price}
                onChange={handleInputChange}
                required
                className="text-foreground"
              />
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Location *
              </label>
              <Input
                type="text"
                name="location"
                placeholder="e.g., Highland Estate, CA"
                value={formData.location}
                onChange={handleInputChange}
                required
                className="text-foreground"
              />
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Property Type *
              </label>
              <Select value={formData.type} onValueChange={(value) => handleSelectChange('type', value)}>
                <SelectTrigger className="text-foreground">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="House">House</SelectItem>
                  <SelectItem value="Apartment">Apartment</SelectItem>
                  <SelectItem value="Land">Land</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Bedrooms */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Bedrooms *
              </label>
              <Input
                type="number"
                name="bedrooms"
                placeholder="e.g., 5"
                value={formData.bedrooms}
                onChange={handleInputChange}
                required
                className="text-foreground"
              />
            </div>

            {/* Bathrooms */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Bathrooms *
              </label>
              <Input
                type="number"
                name="bathrooms"
                placeholder="e.g., 4"
                value={formData.bathrooms}
                onChange={handleInputChange}
                required
                className="text-foreground"
              />
            </div>

            {/* Square Feet */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Square Feet *
              </label>
              <Input
                type="number"
                name="sqft"
                placeholder="e.g., 5200"
                value={formData.sqft}
                onChange={handleInputChange}
                required
                className="text-foreground"
              />
            </div>

            {/* Image URL */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Image URL
              </label>
              <Input
                type="url"
                name="imageUrl"
                placeholder="https://example.com/image.jpg"
                value={formData.imageUrl}
                onChange={handleInputChange}
                className="text-foreground"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Description
              </label>
              <Textarea
                name="description"
                placeholder="Describe the property, its features, and highlights..."
                value={formData.description}
                onChange={handleInputChange}
                className="text-foreground min-h-32"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-6 border-t border-border">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {isSubmitting ? 'Adding Property...' : 'Add Property'}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setLocation('/dashboard')}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
