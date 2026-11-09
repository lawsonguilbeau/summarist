import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BsClock, BsStarFill } from "react-icons/bs";
import { useLibrary } from "../context/LibraryContext";

export default function Library() {
  const { savedBooks, finishedBooks } = useLibrary();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="wrapper">
        <div className="container" style={{ padding: "24px 16px" }}>
          <div className="row">
            <div
              className="skeleton"
              style={{ width: "180px", height: "24px", marginBottom: "8px" }}
            ></div>
            <div
              className="skeleton"
              style={{ width: "60px", height: "16px", marginBottom: "24px" }}
            ></div>
            <div
              className="skeleton"
              style={{ width: "100%", height: "150px", borderRadius: "8px" }}
            ></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wrapper">
      <div className="container" style={{ padding: "24px 16px" }}>
        <div className="row">
          {/* Saved Books Section */}
          <div className="library__section" style={{ marginBottom: "48px" }}>
            <div
              className="section__title page__title"
              style={{ marginBottom: "8px" }}
            >
              Saved Books
            </div>
            <div
              className="library__sub--title"
              style={{ color: "#6b757b", marginBottom: "24px" }}
            >
              {savedBooks.length} {savedBooks.length === 1 ? "item" : "items"}
            </div>

            {savedBooks.length > 0 ? (
              <div
                className="for-you__recommended--books"
                style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}
              >
                {savedBooks.map((book) => (
                  <div
                    key={book.id}
                    onClick={() => navigate(`/book/${book.id}`)}
                    className="for-you__recommended--books-link"
                    style={{
                      cursor: "pointer",
                      position: "relative",
                      width: "170px",
                    }}
                  >
                    <div
                      className="recommended__book--img-mask"
                      style={{ marginBottom: "12px" }}
                    >
                      <img
                        src={book.imageLink}
                        alt={book.title}
                        className="recommended__book--img"
                      />
                    </div>
                    <div className="recommended__book--title">{book.title}</div>
                    <div className="recommended__book--author">
                      {book.author}
                    </div>
                    <div
                      className="recommended__book--sub-title"
                      style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        fontSize: "13px",
                        color: "#6b757b",
                        marginBottom: "12px",
                      }}
                    >
                      {book.subTitle}
                    </div>
                    <div className="recommended__book--details-wrapper">
                      <div className="recommended__book--details">
                        <div className="recommended__book--details-icon">
                          <BsClock />
                        </div>
                        <span>04:52</span>
                      </div>
                      <div className="recommended__book--details">
                        <div className="recommended__book--details-icon">
                          <BsStarFill style={{ fill: "#f5a623" }} />
                        </div>
                        <span>{book.averageRating || 4.5}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: "#f1f6f4",
                  padding: "32px",
                  borderRadius: "8px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontWeight: 600,
                    color: "#032b41",
                    marginBottom: "8px",
                  }}
                >
                  Save your favorite books!
                </div>
                <div style={{ color: "#6b757b", fontSize: "14px" }}>
                  When you save a book, you can find it here later.
                </div>
              </div>
            )}
          </div>

          {/* Finished Books Section */}
          <div className="library__section">
            <div
              className="section__title page__title"
              style={{ marginBottom: "8px" }}
            >
              Finished
            </div>
            <div
              className="library__sub--title"
              style={{ color: "#6b757b", marginBottom: "24px" }}
            >
              {finishedBooks.length}{" "}
              {finishedBooks.length === 1 ? "item" : "items"}
            </div>

            {finishedBooks.length > 0 ? (
              <div
                className="for-you__recommended--books"
                style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}
              >
                {finishedBooks.map((book) => (
                  <div
                    key={book.id}
                    onClick={() => navigate(`/book/${book.id}`)}
                    className="for-you__recommended--books-link"
                    style={{
                      cursor: "pointer",
                      position: "relative",
                      width: "170px",
                    }}
                  >
                    <div
                      className="recommended__book--img-mask"
                      style={{ marginBottom: "12px" }}
                    >
                      <img
                        src={book.imageLink}
                        alt={book.title}
                        className="recommended__book--img"
                      />
                    </div>
                    <div className="recommended__book--title">{book.title}</div>
                    <div className="recommended__book--author">
                      {book.author}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: "#f1f6f4",
                  padding: "32px",
                  borderRadius: "8px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontWeight: 600,
                    color: "#032b41",
                    marginBottom: "8px",
                  }}
                >
                  Done and dusted!
                </div>
                <div style={{ color: "#6b757b", fontSize: "14px" }}>
                  When you finish a book, you can find it here later.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
