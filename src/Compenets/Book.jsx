// Books.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Books = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('self help');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${searchTerm}`);
        const data = await res.json();
        setBooks(data.items || []);
      } catch (err) {
        console.error("Error fetching books:", err);
      } finally {
        setLoading(false);
      }
    };

    const delay = setTimeout(() => {
      if (searchTerm.trim() !== "") fetchBooks();
    }, 500);

    return () => clearTimeout(delay);
  }, [searchTerm]);

  return (
    <div className="main">
      <div className="main1">
        <h2 style={{ textAlign: "center", color: "#f5f3f2ff" }}>📚 Books to Read</h2>

        <input
          type="text"
          placeholder="Search for a book..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "8px",
            width: "90%",
            borderRadius: "5px",
            margin: "15px auto",
            display: "block",
            border: "1px solid #caa472",
            outline: "none",
          }}
        />

        {loading ? (
          <p style={{ textAlign: "center", color: "#7B3F00" }}>Loading books...</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {books.length > 0 ? (
              books.slice(0, 5).map((book, index) => (  
                <li
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "15px",
                    background: "rgba(255, 255, 240, 0.95)",
                    borderRadius: "8px",
                    padding: "10px",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                  }}
                >
                  {book.volumeInfo.imageLinks?.thumbnail && (
                    <img
                      src={book.volumeInfo.imageLinks.thumbnail}
                      alt={book.volumeInfo.title}
                      style={{
                        width: "60px",
                        height: "90px",
                        borderRadius: "4px",
                        objectFit: "cover",
                      }}
                    />
                  )}

                  <div style={{ flex: 1 }}>
                    <strong style={{ color: "#4e3629" }}>
                      {book.volumeInfo.title}
                    </strong>
                    <p style={{ margin: "3px 0", fontSize: "14px", color: "#6b4a2b" }}>
                      {book.volumeInfo.authors?.join(", ")}
                    </p>

                    <a
                      href={book.volumeInfo.previewLink}
                      className="btn1"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Read Here
                    </a>

                    <a
                      href={`https://www.amazon.in/s?k=${encodeURIComponent(
                        book.volumeInfo.title
                      )}`}
                      className="btn1"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ marginLeft: "10px" }}
                    >
                      Buy Here
                    </a>
                  </div>
                </li>
              ))
            ) : (
              <p style={{ textAlign: "center", color: "#7B3F00" }}>No books found.</p>
            )}
          </ul>
        )}

        <div style={{ textAlign: "center", marginTop: "15px" }}>
          <button onClick={() => navigate('/')} className="btn1">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Books;
