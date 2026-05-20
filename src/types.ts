export interface Review {
  id: string;
  author: string;
  avatar: string;
  date: string;
  rating: number;
  content: string;
}

export interface Amenity {
  id: string;
  name: string;
  icon: string; // Lucide icon name
  description?: string;
  isFeatured?: boolean;
}

export interface Villa {
  id: string;
  name: string;
  title: string;
  location: string;
  region: string;
  country: string;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  capacityGuests: number;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  description: string;
  detailedDescription?: string;
  mainImage: string;
  gallery: string[];
  amenities: Amenity[];
  reviews: Review[];
  isFeatured?: boolean;
  featuredTag?: string;
}

export interface SearchQuery {
  checkIn: string;
  checkOut: string;
  guests: string; // e.g., "1 Adult", "2 Adults", "3 Adults", "Family (4+)"
}

export interface Booking {
  id: string;
  villaId: string;
  villaName: string;
  villaImage: string;
  location: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  nights: number;
  pricePerNight: number;
  conciergeFee: number;
  taxes: number;
  totalPrice: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests?: string;
  createdAt: string;
  status: 'confirmed' | 'cancelled';
}

export interface FilterState {
  maxPrice: number;
  amenities: string[]; // array of amenity names
  minRating: number;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar?: string;
}

