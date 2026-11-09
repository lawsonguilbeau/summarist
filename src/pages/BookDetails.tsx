import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AiOutlineStar, AiOutlineAudio, AiOutlineBulb } from "react-icons/ai";
import { BsBookmark, BsBookmarkFill, BsClock } from "react-icons/bs";
import { FaPlay, FaBookOpen } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useModal } from "../context/ModalContext";
import { useLibrary } from "../context/LibraryContext";

interface Book {
  id: string;
  title: string;
  subTitle: string;
  author: string;
  averageRating: number;
  totalRating: number;
  keyIdeas: number;
  type: string;
  subscriptionRequired: boolean;
  tags: string[];
  bookDescription: string;
  authorDescription: string;
  imageLink: string;
  audioLink: string;
}

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [duration, setDuration] = useState<string>("03:23");
  const { user } = useAuth();
  const { openAuthModal } = useModal();
  const { toggleBookmark, isBookSaved } = useLibrary();
  const navigate = useNavigate();

  const isSaved = book ? isBookSaved(book.id) : false;

  useEffect(() => {
    async function fetchBookDetails() {
      try {
        const res = await fetch(
          `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`,
        );
        const data = await res.json();
        setBook(data);

        if (data.audioLink) {
          const audio = new Audio(data.audioLink);
          audio.onloadedmetadata = () => {
            const mins = Math.floor(audio.duration / 60);
            const secs = Math.floor(audio.duration % 60);
            setDuration(
              `${String(mins).padStart(2, "0")} mins ${String(secs).padStart(2, "0")} secs`,
            );
          };
        }
      } catch (err) {
        console.error("Failed to fetch book details", err);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchBookDetails();
    }
  }, [id]);

  const handleActionClick = () => {
    if (!user) {
      openAuthModal("login");
      return;
    }

    if (
      book?.subscriptionRequired &&
      !user?.isSubscribed &&
      user?.subscriptionPlan !== "premium"
    ) {
      navigate("/choose-plan");
    } else {
      navigate(`/player/${book?.id}`);
    }
  };

  const handleBookmarkToggle = () => {
    if (!user) {
      openAuthModal("login");
      return;
    }
    if (book) {
      toggleBookmark(book);
    }
  };

  if (loading) {
    return (
      <div className="wrapper">
        <div className="container" style={{ padding: "24px 16px" }}>
          <div className="row">
            <div style={{ display: "flex", gap: "64px", paddingTop: "40px" }}>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div
                  className="skeleton"
                  style={{ width: "80%", height: "36px" }}
                ></div>
                <div
                  className="skeleton"
                  style={{ width: "60%", height: "24px" }}
                ></div>
                <div
                  className="skeleton"
                  style={{ width: "40%", height: "20px", marginBottom: "16px" }}
                ></div>
                <div
                  className="skeleton"
                  style={{ width: "100%", height: "100px" }}
                ></div>
                <div
                  className="skeleton"
                  style={{ width: "100%", height: "150px" }}
                ></div>
              </div>
              <div
                className="skeleton"
                style={{ width: "300px", height: "450px", borderRadius: "8px" }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="wrapper">
        <div className="container flex items-center justify-center min-h-[60vh]">
          <p className="text-gray-500 font-medium">Book not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="wrapper">
      <div className="container" style={{ padding: "24px 16px" }}>
        <div className="row">
          <div className="inner__wrapper">
            <div className="inner__book">
              <h1 className="inner-book__title">
                {book.title} {book.subscriptionRequired && "(Premium)"}
              </h1>
              <p className="inner-book__sub--title">{book.subTitle}</p>
              <p className="inner-book__author">{book.author}</p>

              <div className="inner-book__wrapper">
                <div className="flex items-center gap-1.5">
                  <AiOutlineStar className="text-lg text-amber-500 fill-current" />
                  <span className="font-semibold text-[#032b41]">
                    {book.averageRating}
                  </span>
                  <span className="text-gray-500">
                    ({book.totalRating} ratings)
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <BsClock className="text-lg text-gray-600" />
                  <span className="text-gray-700">{duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <AiOutlineBulb className="text-lg text-gray-600" />
                  <span className="text-gray-700">
                    {book.keyIdeas} Key ideas
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <AiOutlineAudio className="text-lg text-gray-600" />
                  <span className="text-gray-700">{book.type}</span>
                </div>
              </div>

              {/* Read & Listen Action Buttons */}
              <div className="inner-book__read--btn-wrapper">
                <button
                  onClick={handleActionClick}
                  className="inner-book__read--btn"
                >
                  <div className="inner-book__read--icon">
                    <FaBookOpen />
                  </div>
                  <span>Read</span>
                </button>
                <button
                  onClick={handleActionClick}
                  className="inner-book__read--btn"
                >
                  <div className="inner-book__read--icon">
                    <FaPlay />
                  </div>
                  <span>Listen</span>
                </button>
              </div>

              {/* Bookmark Toggle */}
              <div
                onClick={handleBookmarkToggle}
                className="inner-book__bookmark"
                style={{ cursor: "pointer" }}
              >
                <div className="inner-book__bookmark--icon">
                  {isSaved ? <BsBookmarkFill /> : <BsBookmark />}
                </div>
                <span>
                  {isSaved
                    ? "Saved in your library"
                    : "Add title to My Library"}
                </span>
              </div>

              {/* What's it about? / Tags */}
              <div className="mb-8">
                <h3 className="inner-book__secondary--title">
                  What's it about?
                </h3>
                <div className="inner-book__tags--wrapper">
                  {book.tags?.map((tag, index) => (
                    <div key={index} className="inner-book__tag">
                      {tag}
                    </div>
                  ))}
                </div>
                <p className="inner-book__book--description">
                  {book.bookDescription}
                </p>
              </div>

              {/* About the Author */}
              <div>
                <h3 className="inner-book__author--title">About the author</h3>
                <p className="inner-book__author--description">
                  {book.authorDescription}
                </p>
              </div>
            </div>

            <div className="inner-book--img-wrapper">
              <img
                src={book.imageLink}
                alt={book.title}
                className="inner-book__img"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
