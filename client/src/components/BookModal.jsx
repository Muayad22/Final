import { useEffect, useId, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaStar, FaTimes } from 'react-icons/fa';
import {useSelector} from 'react-redux';
//import './BookModal.css';

const BookModal = ({ book, avg, count, onClose }) => {
  const navigate = useNavigate();
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  const close = () => dialogRef.current.close();

  const formatPublished=(value)=>{
    if(value==null || value==='') return '';
    const str=String(value);
    if(/^\d{4}-\d{2}-\d{2}$/.test(str)){
        const date=new Date(`${str}T00:00:00`);
        if(!Number.isNaN(date.getTime())){
            return date.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
        }
    }
    return str;
};
  
const books=useSelector((state)=>state.books.books);
  return (
    <dialog
      ref={dialogRef}
      className="book-modal"
      aria-labelledby={titleId}
      onClose={onClose} // also fires when Escape is pressed
      onClick={(e) => {
        if (e.target === e.currentTarget) close(); // backdrop click
      }}
    >
      <div className="book-modal-content">
        <button
          type="button"
          className="book-modal-close"
          onClick={close}
          aria-label="Close"
        >
          <FaTimes />
        </button>
              <section className="detail-card">
                  <h2>Synopsis</h2>
                  <p>{book.synopsis || book.description}</p>
                  <p className="book-meta-line">
                      Published {book.year} · {book.pages} pages · {book.language}
                  </p>
              </section>
      </div>
    </dialog>
  );
};

export default BookModal;