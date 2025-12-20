export type Stadium = {
  id: number;
  nombre: string;
  precio: number;
  direccion: string;
  telefono: string;
  imagen: string;
  horarios: string[];
  coordenadas: [number, number];
  disponible: boolean;
  rating: number;
  reviews: number;
  amenities: string[];
};
