import { Link } from 'wouter';
import { Heart, Bed, Bath, Ruler } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

/**
 * PropertyCard Component - Minimalist Luxury Design
 * Design: Clean card with image, details, and hover effects
 * Typography: Playfair Display for title, Lato for details
 */
interface PropertyCardProps {
  id: string;
  title: string;
  price: number;
  location: string;
  image: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  type: string;
}

export default function PropertyCard({
  id,
  title,
  price,
  location,
  image,
  bedrooms,
  bathrooms,
  sqft,
  type,
}: PropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsFavorite(!isFavorite);
  };

  return (
    <Link href={`/property/${id}`}>
      <div className="group cursor-pointer">
        <div className="relative overflow-hidden rounded-lg mb-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out bg-secondary">
          <img
            src={image}
            alt={title}
            className="w-full h-64 object-cover group-hover:scale-105 transition-all duration-300 ease-out"
          />
          <div className="absolute top-4 right-4">
            <button
              onClick={handleFavorite}
              className="bg-white rounded-full p-2 hover:bg-secondary transition-all duration-300 ease-out shadow-lg"
            >
              <Heart
                size={20}
                className={isFavorite ? 'fill-accent text-accent' : 'text-foreground'}
              />
            </button>
          </div>
          <div className="absolute top-4 left-4">
            <span className="bg-accent text-accent-foreground px-3 py-1 rounded text-xs font-bold uppercase">
              {type}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {/* Price */}
          <div className="flex items-baseline justify-between">
            <h3 className="text-2xl lg:text-3xl font-display font-bold text-foreground group-hover:text-accent transition-all duration-300 ease-out">
              £{price.toLocaleString()}
            </h3>
          </div>

          {/* Title */}
          <h4 className="font-display font-bold text-lg text-foreground line-clamp-2">
            {title}
          </h4>

          {/* Location */}
          <p className="text-sm text-muted-foreground">{location}</p>

          {/* Details */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2 border-t border-border">
            <div className="flex items-center gap-1">
              <Bed size={16} />
              <span>{bedrooms} Bed</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath size={16} />
              <span>{bathrooms} Bath</span>
            </div>
            <div className="flex items-center gap-1">
              <Ruler size={16} />
              <span>{sqft.toLocaleString()} sqft</span>
            </div>
          </div>

          {/* CTA */}
          <Button
            variant="outline"
            className="w-full mt-4 border-accent text-accent hover:bg-accent hover:text-accent-foreground"
          >
            View Details
          </Button>
        </div>
      </div>
    </Link>
  );
}
