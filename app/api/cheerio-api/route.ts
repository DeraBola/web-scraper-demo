import { NextResponse } from "next/server";
import axios from "axios";
import * as cheerio from "cheerio";
import { Book } from "@/types/book";

export async function GET() {
  const startTime = performance.now();

  try {
    const url =
      "https://books.toscrape.com/catalogue/category/books/philosophy_7/index.html";
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    const books: Book[] = [];

    $(".product_pod").each((_, element) => {
      const name = $(element).find("h3 a").attr("title") || "";
      const priceText = $(element).find(".price_color").text();
      const price = priceText.replaceAll(/[^0-9.]/g, "");

      const availability =
        $(element).find(".instock.availability").text().trim() || "In stock";

      const ratingClass = $(element).find(".star-rating").attr("class") || "";
      const ratingMatch = new RegExp(/[A-Za-z]+$/).exec(ratingClass);
      const ratingText = ratingMatch ? ratingMatch[0] : "Zero";

      const ratingMap: { [key: string]: number } = {
        One: 1,
        Two: 2,
        Three: 3,
        Four: 4,
        Five: 5,
        Zero: 0,
      };
      const rating = ratingMap[ratingText] || 0;

      books.push({
        name,
        price: `£${price}`,
        rating,
        availability,
      });
    });

    const endTime = performance.now();
    const speed = endTime - startTime;

    return NextResponse.json({ books, speed, method: "axios" });
  } catch (error) {
    const endTime = performance.now();
    const speed = endTime - startTime;

    // Log the actual error for debugging
    console.error("Scraping error:", error);

    return NextResponse.json(
      {
        books: [],
        speed,
        method: "axios",
        error: error instanceof Error ? error.message : "Failed to scrape data",
      },
      { status: 500 },
    );
  }
}
