export interface Store {
  id: number;
  name: string;
  category: string;
  postcode: string;
  address: string;
  phone: string;
  latitude: number | null;
  longitude: number | null;
  openingHours: string;
  description: string;
  distance?: number;
}
export interface GeocodedPostcode {
  postcode: string;
  latitude: number;
  longitude: number;
}
