'use client';

import { SpeedData } from '@/types/book';
import { useEffect, useState } from 'react';

interface SpeedComparisonProps {
  speeds: SpeedData;
}

export default function SpeedComparison({ speeds }: Readonly<SpeedComparisonProps>) {
  const [fastest, setFastest] = useState<string>('');
  
  useEffect(() => {
    const methods = [
      { name: 'Axios + Cheerio', speed: speeds.axios },
      { name: 'Puppeteer', speed: speeds.puppeteer },
      { name: 'API Scraping', speed: speeds.api }
    ].filter(m => m.speed !== null);
    
    if (methods.length > 0) {
      const fastestMethod = methods.reduce((prev, current) => 
        (prev.speed! < current.speed!) ? prev : current
      );
      setFastest(fastestMethod.name);
    }
  }, [speeds]);
  
  return (
    <div className="bg-gray-100 rounded-lg p-6 mb-8">
      <h2 className="text-2xl font-bold mb-4">Performance Comparison</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 text-center">
          <h3 className="font-semibold text-blue-600 mb-2">Axios + Cheerio</h3>
          <p className="text-3xl font-mono">
            {speeds.axios ? `${speeds.axios.toFixed(2)}ms` : 'Not tested'}
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 text-center">
          <h3 className="font-semibold text-purple-600 mb-2">Puppeteer</h3>
          <p className="text-3xl font-mono">
            {speeds.puppeteer ? `${speeds.puppeteer.toFixed(2)}ms` : 'Not tested'}
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 text-center">
          <h3 className="font-semibold text-green-600 mb-2">API Scraping</h3>
          <p className="text-3xl font-mono">
            {speeds.api ? `${speeds.api.toFixed(2)}ms` : 'Not tested'}
          </p>
        </div>
      </div>
      {fastest && (
        <div className="mt-4 p-3 bg-green-100 text-green-800 rounded-lg text-center font-semibold">
          🏆 Fastest Method: {fastest}
        </div>
      )}
    </div>
  );
}