import { useMemo, useState } from 'react';
import { useSelector, shallowEqual } from 'react-redux';
import { FaStar } from 'react-icons/fa';
import BookModal from './BookModal';

const BookCard = ({ book }) => {
  const [isOpen, setIsOpen] = useState(false);
  const reviews = useSelector(
    (state) => state.reviews.reviews.filter((r) => r.bookId === book.id),
    shallowEqual
  );

  const { avg, count } = useMemo(() => {
    if (!reviews.length) return { avg: 0, count: 0 };
    const sum = reviews.reduce((s, r) => s + r.rating, 0);
    return { avg: sum / reviews.length, count: reviews.length };
  }, [reviews]);

  return (
    <>
      <article
        className="book-card discover-card"
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen(true);
          }
        }}
      >
        <div className="book-cover-stage">
          {book.cover ? (
            <img src={book.cover} alt={book.title} />
          ) : (
            <div className="cover-placeholder">{book.title.slice(0, 1)}</div>
          )}
        </div>
        <div className="book-card-body">
          <div className="book-card-meta">
            <p className="book-genre">{book.category}</p>
            <h3>{book.title}</h3>
            <p className="book-author">{book.author}</p>
            <p className="book-desc">{book.description}</p>
            <p className="book-rating">
              <FaStar /> {avg ? avg.toFixed(1) : '—'} / 5
              <span>
                {' '}
                • {count} {count === 1 ? 'review' : 'reviews'}
              </span>
            </p>
          </div>
        </div>
      </article>

      {/* Outside the article, so clicks in the modal don't bubble to the card */}
      {isOpen && (
        <BookModal
          book={book}
          avg={avg}
          count={count}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default BookCard;