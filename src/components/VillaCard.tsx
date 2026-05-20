import React from 'react';
import { Heart, Star, Bath, Bed, Maximize, Wifi, Plane, Waves, Coffee, Sparkles, Trees, Snowflake, Compass } from 'lucide-react';
import { Villa } from '../types';

interface VillaCardProps {
  villa: Villa;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onExplore: (id: string) => void;
  onInstantBook: (id: string) => void;
  key?: string;
}

const getAmenityIcon = (iconName: string) => {
  switch (iconName?.toLowerCase()) {
    case 'wifi':
      return <Wifi className="w-3.5 h-3.5 mr-1" />;
    case 'waves':
    case 'pool':
      return <Waves className="w-3.5 h-3.5 mr-1" />;
    case 'snowflake':
    case 'ac':
      return <Snowflake className="w-3.5 h-3.5 mr-1" />;
    case 'coffee':
    case 'bfast':
      return <Coffee className="w-3.5 h-3.5 mr-1" />;
    case 'sparkles':
    case 'spa':
      return <Sparkles className="w-3.5 h-3.5 mr-1" />;
    case 'trees':
    case 'gardens':
      return <Trees className="w-3.5 h-3.5 mr-1" />;
    default:
      return <Compass className="w-3.5 h-3.5 mr-1" />;
  }
};

export default function VillaCard({
  villa,
  isFavorite,
  onToggleFavorite,
  onExplore,
  onInstantBook,
}: VillaCardProps) {
  return (
    <article className="bg-white rounded-xl overflow-hidden card-shadow border border-stone-200/50 group flex flex-col md:flex-row relative hover:-translate-y-1 transition-all duration-300">
      
      {/* Property Image Cover */}
      <div className="relative h-64 md:h-auto md:w-3/5 overflow-hidden min-h-[250px]">
        <img
          alt={villa.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          src={villa.mainImage}
        />
        
        {/* Favorite Heart Trigger */}
        <button
          onClick={(e) => onToggleFavorite(villa.id, e)}
          className="absolute top-4 right-4 glass-panel p-2.5 rounded-full text-stone-700 hover:text-red-500 transition-colors shadow-sm cursor-pointer z-10 hover:bg-white"
          aria-label="Toggle Favorite"
        >
          <Heart className={`w-[18px] h-[18px] ${isFavorite ? 'fill-red-500 text-red-500' : 'text-stone-700'}`} />
        </button>

        {/* Featured Tag */}
        {villa.featuredTag && (
          <span className="absolute bottom-4 left-4 font-sans text-[10px] uppercase tracking-widest font-bold bg-primary text-white py-1.5 px-3 rounded shadow-sm">
            {villa.featuredTag}
          </span>
        )}
      </div>

      {/* Primary Details Block */}
      <div className="p-6 md:p-8 flex flex-col justify-between md:w-2/5 flex-grow">
        <div>
          <div className="flex justify-between items-start mb-2">
            <div>
              <span className="font-sans text-[10px] uppercase tracking-widest text-stone-500 block mb-1">
                {villa.location}
              </span>
              <h2 className="font-serif text-xl md:text-2xl font-semibold text-stone-900 group-hover:text-primary transition-colors leading-tight">
                {villa.name}
              </h2>
            </div>
            {/* Rating */}
            <div className="flex items-center gap-1 bg-amber-50 border border-amber-200/50 px-2 py-1 rounded">
              <Star className="w-3.5 h-3.5 text-primary fill-primary" />
              <span className="font-sans text-xs font-semibold text-stone-800">{villa.rating}</span>
            </div>
          </div>

          <p className="font-sans text-xs text-stone-600 mb-6 leading-relaxed line-clamp-3">
            {villa.description}
          </p>

          {/* Quick Specs */}
          <div className="flex gap-4 mb-6 text-stone-500 text-xs">
            <span className="flex items-center gap-1">
              <Bed className="w-3.5 h-3.5" /> {villa.bedrooms} {villa.bedrooms === 1 ? 'Bed' : 'Beds'}
            </span>
            <span className="flex items-center gap-1">
              <Bath className="w-3.5 h-3.5" /> {villa.bathrooms} {villa.bathrooms === 1 ? 'Bath' : 'Baths'}
            </span>
            <span className="flex items-center gap-1">
              <Maximize className="w-3.5 h-3.5" /> {villa.squareFeet} sq ft
            </span>
          </div>

          {/* Featured Amenities chips */}
          <div className="flex flex-wrap gap-2 mb-6">
            {villa.amenities.map((amenity) => (
              <span
                key={amenity.id}
                className="px-2.5 py-1 bg-stone-50 border border-stone-200/50 rounded-full text-stone-700 font-sans text-[10px] flex items-center"
              >
                {getAmenityIcon(amenity.icon)}
                <span>{amenity.name}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Pricing & Call-To-Action Foot */}
        <div className="flex items-end justify-between border-t border-stone-100 pt-4 mt-auto">
          <div>
            <span className="font-sans text-[9px] text-stone-500 uppercase tracking-widest block mb-0.5">
              per night from
            </span>
            <span className="font-sans text-lg font-bold text-stone-900">
              ${villa.pricePerNight.toLocaleString()}
              <span className="font-sans text-xs font-normal text-stone-500"> / night</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onExplore(villa.id)}
              className="bg-transparent border border-stone-300 hover:border-primary text-stone-700 hover:text-primary font-sans text-xs uppercase tracking-widest px-4 py-2.5 rounded transition-all cursor-pointer font-semibold"
            >
              Explore
            </button>
            <button
              onClick={() => onInstantBook(villa.id)}
              className="bg-primary hover:bg-primary-dark text-white font-sans text-xs uppercase tracking-widest px-5 py-2.5 rounded hover:-translate-y-0.5 transition-all shadow-sm cursor-pointer font-bold"
            >
              Book
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
