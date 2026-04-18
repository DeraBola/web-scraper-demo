import { Book } from '@/types/book';

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  const renderStars = (rating: number) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };
  
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow bg-white text-black">
      <h3 className="font-semibold text-lg mb-2 line-clamp-2">{book.name}</h3>
      <p className="text-2xl font-bold text-green-600 mb-2">{book.price}</p>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-yellow-500">{renderStars(book.rating)}</span>
        <span className="text-sm text-gray-600">({book.rating}/5)</span>
      </div>
      <p className={`text-sm ${book.availability.includes('In stock') ? 'text-green-600' : 'text-red-600'}`}>
        {book.availability}
      </p>
    </div>
  );
}