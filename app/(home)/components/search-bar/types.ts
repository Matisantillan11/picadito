export type Stadium = {
  id: number;
  name: string;
  price: number;
  address: string;
  phone: string;
  image: string;
  availableHours: string[];
  coordinates: [number, number];
  available: boolean;
  rating: number;
  reviews: number;
  amenities: string[];
};
