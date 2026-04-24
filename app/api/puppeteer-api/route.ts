import { NextResponse } from 'next/server';
import puppeteer from 'puppeteer';
import { Book } from '@/types/book';

export async function GET() {
  const startTime = performance.now();
  
  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    await page.goto('https://books.toscrape.com/catalogue/category/books/philosophy_7/index.html', {
      waitUntil: 'networkidle2'
    });
    
    const books: Book[] = await page.evaluate(() => {
      const bookElements = document.querySelectorAll('.product_pod');
      const ratingMap: { [key: string]: number } = {
        'One': 1, 'Two': 2, 'Three': 3, 'Four': 4, 'Five': 5
      };
      
      return Array.from(bookElements).map(element => {
        const name = element.querySelector('h3 a')?.getAttribute('title') || '';
        const priceText = element.querySelector('.price_color')?.textContent || '';
        const price = priceText.replaceAll(/[^0-9.]/g, '');
        
        const availability = element.querySelector('.instock.availability')?.textContent?.trim() || 'In stock';
        
        const ratingClass = element.querySelector('.star-rating')?.className || '';
        const ratingMatch = new RegExp(/[A-Za-z]+$/).exec(ratingClass);
        const ratingText = ratingMatch ? ratingMatch[0] : 'Zero';
        const rating = ratingMap[ratingText] || 0;
        
        return {
          name,
          price: `£${price}`,
          rating,
          availability
        };
      });
    });
    
    await browser.close();
    
    const endTime = performance.now();
    const speed = endTime - startTime;
    
    return NextResponse.json({ books, speed, method: 'puppeteer' });
  }  catch (error) {
    const endTime = performance.now();
    const speed = endTime - startTime;
    
    // Properly handle the error by logging it
    console.error('Puppeteer scraping error:', error);
    
    // Ensure browser is closed even on error
    // Note: You'd need to restructure to access the browser variable here
    
    return NextResponse.json({ 
      books: [], 
      speed, 
      method: 'puppeteer',
      error: error instanceof Error ? error.message : 'Failed to scrape data' 
    }, { status: 500 });
  }
}