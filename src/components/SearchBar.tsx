import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { BsClock, BsStarFill } from "react-icons/bs";
import { IoClose } from "react-icons/io5";

interface Book {
  id: string;
  title: string;
  author: string;
  imageLink: string;
  subTitle?: string;
  averageRating?: number;
}

export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState("");
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setBooks([]);
      setIsOpen(false);
      return;
    }

    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const { data } = await axios.get(
          `https://us-central1-summaristt.cloudfunctions.net/getBooksByAuthorOrTitle?search=${encodeURIComponent(
            searchTerm,
          )}`,
        );
        setBooks(Array.isArray(data) ? data : []);
        setIsOpen(true);
      } catch (error) {
        console.error("Error fetching search results:", error);
        setBooks([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} style={{ position: "relative", width: "100%" }}>
      {/* Search Bar Input Container */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          backgroundColor: "#f1f6f4",
          border: "1px solid #e1e7ec",
          borderRadius: "8px",
          padding: "8px 16px",
          gap: "12px",
          width: "100%",
        }}
      >
        <input
          type="text"
          placeholder="Search for books"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => {
            if (searchTerm.trim()) setIsOpen(true);
          }}
          style={{
            border: "none",
            outline: "none",
            background: "transparent",
            fontSize: "15px",
            color: "#394547",
            width: "100%",
          }}
        />
        {searchTerm && (
          <button
            onClick={() => {
              setSearchTerm("");
              setBooks([]);
              setIsOpen(false);
            }}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#6b757b",
              display: "flex",
              alignItems: "center",
              fontSize: "18px",
              padding: 0,
            }}
          >
            <IoClose />
          </button>
        )}
        <svg
          stroke="currentColor"
          fill="currentColor"
          strokeWidth="0"
          viewBox="0 0 512 512"
          height="1em"
          width="1em"
          xmlns="http://www.w3.org/2000/svg"
          style={{ color: "#032b41", fontSize: "16px", flexShrink: 0 }}
        >
          <path d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.3-128-128s57.3-128 128-128 128 57.3 128 128-57.3 128-128 128z"></path>
        </svg>
      </div>

      {/* Nicely Styled Search Results Dropdown */}
      {isOpen && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            left: 0,
            right: 0,
            backgroundColor: "#fff",
            border: "1px solid #e1e7ec",
            borderRadius: "8px",
            boxShadow: "0 8px 24px rgba(3, 43, 65, 0.12)",
            maxHeight: "420px",
            overflowY: "auto",
            zIndex: 1000,
          }}
        >
          {loading ? (
            <div
              style={{
                padding: "20px",
                textAlign: "center",
                color: "#6b757b",
                fontSize: "14px",
              }}
            >
              Loading...
            </div>
          ) : books.length > 0 ? (
            books.map((book) => (
              <Link
                key={book.id || book.title}
                to={`/book/${book.id}`}
                onClick={() => {
                  setIsOpen(false);
                  setSearchTerm("");
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  padding: "16px 20px",
                  borderBottom: "1px solid #f1f6f4",
                  textDecoration: "none",
                  transition: "background-color 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#f8faf9")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#fff")
                }
              >
                {/* Book Thumbnail */}
                <div
                  style={{
                    width: "48px",
                    height: "70px",
                    flexShrink: 0,
                    borderRadius: "4px",
                    overflow: "hidden",
                    backgroundColor: "#e1e7ec",
                  }}
                >
                  <img
                    src={book.imageLink}
                    alt={book.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>

                {/* Book Details */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <div
                    style={{
                      fontSize: "15px",
                      fontWeight: "700",
                      color: "#032b41",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {book.title}
                  </div>
                  <div style={{ fontSize: "13px", color: "#6b757b" }}>
                    {book.author}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      fontSize: "12px",
                      color: "#6b757b",
                      marginTop: "2px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <BsClock />
                      <span>03:24</span>
                    </div>
                    {book.averageRating && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        <BsStarFill style={{ fill: "#f5a623" }} />
                        <span>{book.averageRating}</span>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div
              style={{
                padding: "24px",
                textAlign: "center",
                color: "#6b757b",
                fontSize: "14px",
              }}
            >
              No books found
            </div>
          )}
        </div>
      )}
    </div>
  );
}
