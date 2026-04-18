export interface Book {
  name: string;
  price: string;
  rating: number;
  availability: string;
}

export interface ScrapeResult {
  books: Book[];
  speed: number; // in milliseconds
  method: 'axios' | 'puppeteer' | 'api';
  error?: string;
}

export interface SpeedData {
  axios: number | null;
  puppeteer: number | null;
  api: number | null;
}

export interface FakeStoreProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}
