import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BsStarFill, BsClock } from "react-icons/bs";
import { FaPlay } from "react-icons/fa";

interface Book {
  id: string;
  author: string;
  title: string;
  subTitle: string;
  imageLink: string;
  audioLink: string;
  totalRating: number;
  averageRating: number;
  keyIdeas: number;
  type: string;
  status: string;
  subscriptionRequired: boolean;
  summary: string;
  tags: string[];
  bookDescription: string;
  authorDescription: string;
}

// Helper component or hook to fetch and display dynamic audio duration
function BookDuration({ audioLink }: { audioLink: string }) {
  const [duration, setDuration] = useState<string>("03:24");

  useEffect(() => {
    if (!audioLink) return;
    const audio = new Audio(audioLink);
    audio.onloadedmetadata = () => {
      const mins = Math.floor(audio.duration / 60);
      const secs = Math.floor(audio.duration % 60);
      setDuration(
        `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`,
      );
    };
  }, [audioLink]);

  return <span>{duration}</span>;
}

export default function ForYou() {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [recommendedBooks, setRecommendedBooks] = useState<Book[]>([]);
  const [suggestedBooks, setSuggestedBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchBooks() {
      try {
        const [selectedRes, recommendedRes, suggestedRes] = await Promise.all([
          fetch(
            "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=selected",
          ),
          fetch(
            "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=recommended",
          ),
          fetch(
            "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=suggested",
          ),
        ]);

        const selectedData = await selectedRes.json();
        const recommendedData = await recommendedRes.json();
        const suggestedData = await suggestedRes.json();

        setSelectedBook(
          Array.isArray(selectedData) ? selectedData[0] : selectedData,
        );
        setRecommendedBooks(recommendedData);
        setSuggestedBooks(suggestedData);
      } catch (err) {
        console.error("Failed to fetch books for ForYou page", err);
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  if (loading) {
    return (
      <div className="wrapper">
        <div className="container" style={{ padding: "24px 16px" }}>
          <div className="row">
            <div className="for-you" style={{ marginBottom: "40px" }}>
              <div
                className="skeleton"
                style={{ width: "200px", height: "24px", marginBottom: "16px" }}
              ></div>
              <div
                className="skeleton"
                style={{ width: "100%", height: "230px", borderRadius: "4px" }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wrapper">
      <div className="container" style={{ padding: "24px 16px" }}>
        <div className="row">
          {/* Selected Just For You Section */}
          <div className="for-you" style={{ marginBottom: "40px" }}>
            <div
              className="for-you__title"
              style={{
                fontSize: "22px",
                fontWeight: "700",
                color: "#032b41",
                marginBottom: "16px",
              }}
            >
              Selected just for you
            </div>
            {selectedBook && (
              <div
                onClick={() => navigate(`/book/${selectedBook.id}`)}
                style={{
                  cursor: "pointer",
                  backgroundColor: "#faefcc",
                  borderRadius: "12px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
                }}
              >
                <div
                  style={{
                    fontSize: "15px",
                    color: "#394547",
                    lineHeight: "1.5",
                    fontWeight: "500",
                  }}
                >
                  {selectedBook.subTitle}
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "24px",
                    flexWrap: "wrap",
                  }}
                >
                  {selectedBook.imageLink && (
                    <div
                      style={{
                        position: "relative",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "flex-end",
                        minWidth: "120px",
                        paddingBottom: "10px",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          bottom: 0,
                          width: "110px",
                          height: "45px",
                          backgroundColor: "#9ac2d5",
                          borderTopLeftRadius: "60px",
                          borderTopRightRadius: "60px",
                          zIndex: 1,
                        }}
                      ></div>
                      <img
                        src={selectedBook.imageLink}
                        alt={selectedBook.title}
                        style={{
                          width: "100px",
                          height: "145px",
                          objectFit: "cover",
                          borderRadius: "4px",
                          boxShadow: "0 6px 12px rgba(0,0,0,0.15)",
                          position: "relative",
                          zIndex: 2,
                        }}
                      />
                    </div>
                  )}

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      flex: 1,
                      minWidth: "180px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "20px",
                        fontWeight: "700",
                        color: "#032b41",
                        lineHeight: "1.3",
                      }}
                    >
                      {selectedBook.title}
                    </div>
                    <div style={{ fontSize: "14px", color: "#394547" }}>
                      {selectedBook.author}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        fontSize: "14px",
                        color: "#032b41",
                        marginTop: "12px",
                        fontWeight: "700",
                      }}
                    >
                      <div
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          backgroundColor: "#000",
                          color: "#fff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "12px",
                        }}
                      >
                        <FaPlay style={{ marginLeft: "2px" }} />
                      </div>
                      <BookDuration audioLink={selectedBook.audioLink} />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Recommended For You Section */}
          <div className="for-you" style={{ marginBottom: "40px" }}>
            <div
              className="for-you__title"
              style={{ fontSize: "22px", fontWeight: "700", color: "#032b41" }}
            >
              Recommended For You
            </div>
            <div
              className="for-you__sub--title"
              style={{
                fontSize: "14px",
                color: "#6b757b",
                marginBottom: "16px",
              }}
            >
              We think you'll like these
            </div>
            <div
              className="for-you__recommended--books"
              style={{
                display: "flex",
                gap: "24px",
                overflowX: "auto",
                paddingBottom: "12px",
                scrollSnapType: "x mandatory",
              }}
            >
              {recommendedBooks.map((book) => (
                <div
                  key={book.id}
                  onClick={() => navigate(`/book/${book.id}`)}
                  className="for-you__recommended--books-link"
                  style={{
                    cursor: "pointer",
                    position: "relative",
                    minWidth: "170px",
                    maxWidth: "170px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    flexShrink: 0,
                  }}
                >
                  {book.subscriptionRequired && (
                    <div className="book__pill">Premium</div>
                  )}
                  <div
                    className="recommended__book--img-mask"
                    style={{
                      width: "100%",
                      height: "230px",
                      borderRadius: "6px",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={book.imageLink}
                      alt={book.title}
                      className="recommended__book--img"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                  <div
                    className="recommended__book--title"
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
                  <div
                    className="recommended__book--author"
                    style={{ fontSize: "13px", color: "#6b757b" }}
                  >
                    {book.author}
                  </div>
                  <div
                    className="recommended__book--sub-title"
                    style={{
                      fontSize: "13px",
                      color: "#394547",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {book.subTitle}
                  </div>
                  <div
                    className="recommended__book--details-wrapper"
                    style={{
                      display: "flex",
                      gap: "12px",
                      fontSize: "12px",
                      color: "#6b757b",
                      marginTop: "4px",
                    }}
                  >
                    <div
                      className="recommended__book--details"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <div className="recommended__book--details-icon">
                        <BsClock />
                      </div>
                      <BookDuration audioLink={book.audioLink} />
                    </div>
                    <div
                      className="recommended__book--details"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <div className="recommended__book--details-icon">
                        <BsStarFill style={{ fill: "#f5a623" }} />
                      </div>
                      <span>{book.averageRating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Suggested Books Section */}
          <div className="for-you">
            <div
              className="for-you__title"
              style={{ fontSize: "22px", fontWeight: "700", color: "#032b41" }}
            >
              Suggested Books
            </div>
            <div
              className="for-you__sub--title"
              style={{
                fontSize: "14px",
                color: "#6b757b",
                marginBottom: "16px",
              }}
            >
              Browse those books
            </div>
            <div
              className="for-you__recommended--books"
              style={{
                display: "flex",
                gap: "24px",
                overflowX: "auto",
                paddingBottom: "12px",
                scrollSnapType: "x mandatory",
              }}
            >
              {suggestedBooks.map((book) => (
                <div
                  key={book.id}
                  onClick={() => navigate(`/book/${book.id}`)}
                  className="for-you__recommended--books-link"
                  style={{
                    cursor: "pointer",
                    position: "relative",
                    minWidth: "170px",
                    maxWidth: "170px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    flexShrink: 0,
                  }}
                >
                  {book.subscriptionRequired && (
                    <div className="book__pill">Premium</div>
                  )}
                  <div
                    className="recommended__book--img-mask"
                    style={{
                      width: "100%",
                      height: "230px",
                      borderRadius: "6px",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={book.imageLink}
                      alt={book.title}
                      className="recommended__book--img"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                  <div
                    className="recommended__book--title"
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
                  <div
                    className="recommended__book--author"
                    style={{ fontSize: "13px", color: "#6b757b" }}
                  >
                    {book.author}
                  </div>
                  <div
                    className="recommended__book--sub-title"
                    style={{
                      fontSize: "13px",
                      color: "#394547",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {book.subTitle}
                  </div>
                  <div
                    className="recommended__book--details-wrapper"
                    style={{
                      display: "flex",
                      gap: "12px",
                      fontSize: "12px",
                      color: "#6b757b",
                      marginTop: "4px",
                    }}
                  >
                    <div
                      className="recommended__book--details"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <div className="recommended__book--details-icon">
                        <BsClock />
                      </div>
                      <BookDuration audioLink={book.audioLink} />
                    </div>
                    <div
                      className="recommended__book--details"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <div className="recommended__book--details-icon">
                        <BsStarFill style={{ fill: "#f5a623" }} />
                      </div>
                      <span>{book.averageRating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
