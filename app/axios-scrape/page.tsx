'use client';

import { useState, useEffect } from 'react';
import BookCard from '@/components/BookCard';
import { ScrapeResult } from '@/types/book';

export default function AxiosScrapePage() {
  const [data, setData] = useState<ScrapeResult | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/cheerio-api');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error('Failed to fetch:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);
  
  if (loading) {
    return (
      <div className="container mx-auto p-6 text-black">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Scraping Health books with Axios + Cheerio...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto p-6 text-black">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Method 1: Axios + Cheerio</h1>
        <p className="text-gray-600 mb-2">Scraping Health Books Category</p>
        {data?.speed && (
          <p className="text-sm text-gray-500">Scraping speed: {data.speed.toFixed(2)}ms</p>
        )}
      </div>
      
      {data?.error ? (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg">
          Error: {data.error}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.books.map((book, index) => (
            <BookCard key={index} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}