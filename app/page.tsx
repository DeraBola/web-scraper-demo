'use client';

import { useState } from 'react';
import SpeedComparison from '@/components/SpeedComparison';
import { SpeedData } from '@/types/book';
import Link from 'next/link';

export default function Home() {
  const [speeds, setSpeeds] = useState<SpeedData>({
    axios: null,
    puppeteer: null,
    api: null
  });
  const [loading, setLoading] = useState(false);
  
  const testAllMethods = async () => {
    setLoading(true);
    const newSpeeds: SpeedData = { axios: null, puppeteer: null, api: null };
    
    try {
      const axiosRes = await fetch('/api/cheerio-api');
      const axiosData = await axiosRes.json();
      newSpeeds.axios = axiosData.speed;
      setSpeeds({ ...newSpeeds });
    } catch (error) {
      console.error('Axios test failed:', error);
    }
    
    try {
      const puppeteerRes = await fetch('/api/puppeteer-api');
      const puppeteerData = await puppeteerRes.json();
      newSpeeds.puppeteer = puppeteerData.speed;
      setSpeeds({ ...newSpeeds });
    } catch (error) {
      console.error('Puppeteer test failed:', error);
    }
    
    try {
      const apiRes = await fetch('/api/scrape-api');
      const apiData = await apiRes.json();
      newSpeeds.api = apiData.speed;
      setSpeeds({ ...newSpeeds });
    } catch (error) {
      console.error('API test failed:', error);
    }
    
    setLoading(false);
  };
  
  return (
    <div className="container mx-auto p-6 text-black">
      <h1 className="text-4xl font-bold mb-6">Web Scraping Methods Demo</h1>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-3">Welcome to the Scraping Demo!</h2>
        <p className="text-gray-700 mb-4">
          This application demonstrates three different web scraping approaches using the Books to Scrape demo website.
          Each method scrapes a different category and displays the results along with performance metrics.
        </p>
        <button
          onClick={testAllMethods}
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors font-semibold"
        >
          {loading ? 'Testing All Methods...' : '🚀 Test All Methods Speed'}
        </button>
      </div>
      
      <SpeedComparison speeds={speeds} />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="border rounded-lg p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold text-blue-600 mb-3">Method 1: Axios + Cheerio</h3>
          <p className="text-gray-600 mb-4">Fast HTML parsing with Cheerio's jQuery-like syntax. Best for static content.</p>
          <Link href="/axios-scrape" className="text-blue-600 hover:underline font-semibold">
            View Health Books →
          </Link>
        </div>
        
        <div className="border rounded-lg p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold text-purple-600 mb-3">Method 2: Puppeteer</h3>
          <p className="text-gray-600 mb-4">Headless browser automation. Perfect for JavaScript-rendered content.</p>
          <Link href="/puppeteer-scrape" className="text-purple-600 hover:underline font-semibold">
            View Science Books →
          </Link>
        </div>
        
        <div className="border rounded-lg p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold text-green-600 mb-3">Method 3: API Scraping</h3>
          <p className="text-gray-600 mb-4">Direct HTTP requests. Fastest when structured data is available.</p>
          <Link href="/api-scrape" className="text-green-600 hover:underline font-semibold">
            View Women's Fiction →
          </Link>
        </div>
      </div>
    </div>
  );
}