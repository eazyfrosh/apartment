import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, LogOut, Plus } from 'lucide-react';
import PropertyCard from '@/components/PropertyCard';
import { toast } from 'sonner';

/**
 * Dashboard Page - User Profile and Saved Properties
 * Design: Clean dashboard with tabs for different sections
 */

const ALL_PROPERTIES = [
  {
    id: '1',
    title: 'Modern Luxury Villa with Mountain Views',
    price: 2500000,
    location: 'Highland Estate, CA',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-2-3yJfMMxbWKBrJ9NMaYMqcX.webp',
    bedrooms: 5,
    bathrooms: 4,
    sqft: 5200,
    type: 'House',
  },
  {
    id: '2',
    title: 'Luxury Penthouse with City Skyline',
    price: 1800000,
    location: 'Downtown Metropolitan, NY',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663579082334/mSeuBg4unnAxMEbTu45uer/featured-property-1-UA3RjZmheot9NE62wbg4uQ.webp',
    bedrooms: 3,
    bathrooms: 3,
    sqft: 3400,
    type: 'Apartment',
  },
];

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<any>(null);
  const [savedProperties, setSavedProperties] = useState<string[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);

  useEffect(() => {
    // Check if user is logged in
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      setLocation('/login');
      return;
    }

    const userData = JSON.parse(userStr);
    setUser(userData);

    // Load saved properties
    const saved = JSON.parse(localStorage.getItem('savedProperties') || '[]');
    setSavedProperties(saved);

    // Load inquiries
    const inq = JSON.parse(localStorage.getItem('inquiries') || '[]');
    setInquiries(inq);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');
    toast.success('Logged out successfully');
    setLocation('/');
  };

  if (!user) {
    return null;
  }

  const userSavedProperties = ALL_PROPERTIES.filter((p) => savedProperties.includes(p.id));

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-display-lg mb-2">Dashboard</h1>
            <p className="text-lg text-muted-foreground">Welcome, {user.name}!</p>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="flex items-center gap-2"
          >
            <LogOut size={18} />
            Logout
          </Button>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="saved">Saved ({savedProperties.length})</TabsTrigger>
            <TabsTrigger value="inquiries">Inquiries ({inquiries.length})</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="bg-card rounded-lg p-8 shadow-lg max-w-2xl">
              <h2 className="text-display-md mb-6">Profile Information</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-muted-foreground mb-2">
                    Name
                  </label>
                  <p className="text-lg text-foreground">{user.name}</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-muted-foreground mb-2">
                    Email
                  </label>
                  <p className="text-lg text-foreground">{user.email}</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-muted-foreground mb-2">
                    Member Since
                  </label>
                  <p className="text-lg text-foreground">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-border">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                  Edit Profile
                </Button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card rounded-lg p-6 shadow-lg text-center">
                <Plus size={32} className="text-accent mx-auto mb-4" />
                <h3 className="text-display-sm mb-2">Add Property</h3>
                <p className="text-muted-foreground mb-4">
                  List a new property for sale or rent
                </p>
                <Button
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={() => setLocation('/add-property')}
                >
                  Add Property
                </Button>
              </div>

              <div className="bg-card rounded-lg p-6 shadow-lg text-center">
                <Heart size={32} className="text-accent mx-auto mb-4" />
                <h3 className="text-display-sm mb-2">Saved Properties</h3>
                <p className="text-muted-foreground mb-4">
                  View your {savedProperties.length} saved properties
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    const el = document.querySelector('[value="saved"]');
                    if (el) el.dispatchEvent(new Event('click', { bubbles: true }));
                  }}
                >
                  View Saved
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Saved Properties Tab */}
          <TabsContent value="saved" className="space-y-6">
            {userSavedProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {userSavedProperties.map((property) => (
                  <PropertyCard key={property.id} {...property} />
                ))}
              </div>
            ) : (
              <div className="bg-card rounded-lg p-12 text-center shadow-lg">
                <Heart size={48} className="text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-display-md mb-2">No Saved Properties</h3>
                <p className="text-muted-foreground mb-6">
                  Start saving properties to keep track of your favorites
                </p>
                <Button
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={() => setLocation('/properties')}
                >
                  Browse Properties
                </Button>
              </div>
            )}
          </TabsContent>

          {/* Inquiries Tab */}
          <TabsContent value="inquiries" className="space-y-6">
            {inquiries.length > 0 ? (
              <div className="space-y-4">
                {inquiries.map((inquiry) => (
                  <div
                    key={inquiry.id}
                    className="bg-card rounded-lg p-6 shadow-lg border-l-4 border-accent"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-display-sm text-foreground mb-2">
                          {inquiry.propertyTitle}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Sent on {new Date(inquiry.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="bg-secondary text-foreground text-xs font-bold px-3 py-1 rounded">
                        Pending
                      </span>
                    </div>

                    <div className="space-y-2 mb-4">
                      <p className="text-sm">
                        <span className="font-semibold text-foreground">From:</span>{' '}
                        <span className="text-muted-foreground">{inquiry.name}</span>
                      </p>
                      <p className="text-sm">
                        <span className="font-semibold text-foreground">Email:</span>{' '}
                        <span className="text-muted-foreground">{inquiry.email}</span>
                      </p>
                    </div>

                    <div className="bg-secondary rounded p-4">
                      <p className="text-foreground italic">"{inquiry.message}"</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-card rounded-lg p-12 text-center shadow-lg">
                <Mail size={48} className="text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-display-md mb-2">No Inquiries</h3>
                <p className="text-muted-foreground">
                  Your property inquiries will appear here
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

import { Mail } from 'lucide-react';
