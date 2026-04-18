import { NextResponse } from 'next/server';
import { Book, FakeStoreProduct } from '@/types/book';


export async function GET() {
  const startTime = performance.now();
  
  try {
    const url = 'https://fakestoreapi.com/products';
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const products: FakeStoreProduct[] = await response.json();
    
    // Transform FakeStore products to our Book format
    // Filter for women's clothing category to match the original intent
    const books: Book[] = products
      .filter(product => product.category === "women's clothing")
      .map(product => ({
        name: product.title,
        price: `$${product.price.toFixed(2)}`,
        rating: Math.round(product.rating.rate), // Convert to 1-5 scale
        availability: product.rating.count > 0 ? 'In stock' : 'Out of stock'
      }));
    
    const endTime = performance.now();
    const speed = endTime - startTime;
    
    return NextResponse.json({ books, speed, method: 'api' });
  } catch (error) {
    const endTime = performance.now();
    const speed = endTime - startTime;
    
    console.error('API scraping error:', error);
    
    return NextResponse.json({ 
      books: [], 
      speed, 
      method: 'api',
      error: error instanceof Error ? error.message : 'Failed to fetch data'
    }, { status: 500 });
  }
}