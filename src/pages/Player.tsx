import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { FaPlay, FaPause } from "react-icons/fa";
import { useFont } from "../context/FontContext";
import { useLibrary } from "../context/LibraryContext";
import SearchBar from "../components/SearchBar";

export default function Player() {
  const { id } = useParams();
  const [book, setBook] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const { fontSize } = useFont();
  const { markAsFinished } = useLibrary();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    async function fetchBook() {
      try {
        const res = await fetch(
          `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`,
        );
        const data = await res.json();
        setBook(data);
      } catch (err) {
        console.error("Failed to fetch book for player", err);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchBook();
    }
  }, [id]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const skipTime = (seconds: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime += seconds;
    }
  };

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds)) return "00:00";
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
    if (book) {
      markAsFinished(book);
    }
  };

  if (loading) {
    return (
      <div className="wrapper">
        <div className="search__background">
          <div className="search__wrapper">
            <div className="search__content"></div>
            <SearchBar />
          </div>
        </div>
        <div className="container flex items-center justify-center min-h-[60vh]">
          <p className="text-gray-500 font-medium">Loading audio summary...</p>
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
    <div className="summary">
      {book.audioLink && (
        <audio
          ref={audioRef}
          src={book.audioLink}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleAudioEnded}
        />
      )}

      <div className="audio__book--summary">
        <h2 className="audio__book--summary-title">{book.title}</h2>
        <div
          className="audio__book--summary-text"
          style={{
            fontSize,
            lineHeight: "1.7",
            whiteSpace: "pre-line",
          }}
        >
          {book.summary}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .audio__wrapper {
            padding: 0 12px !important;
            gap: 12px !important;
          }
          .audio__track--details-wrapper {
            max-width: 120px !important;
          }
          .audio__progress--bar {
            width: 80px !important;
          }
        }
      `}</style>

      <div className="audio__wrapper">
        <div className="audio__track--wrapper">
          <div className="audio__track--image-mask">
            <img
              src={book.imageLink}
              alt={book.title}
              className="audio__track--image"
            />
          </div>
          <div className="audio__track--details-wrapper">
            <span className="font-semibold text-white truncate max-w-[200px]">
              {book.title}
            </span>
            <span className="audio__track--author truncate max-w-[200px]">
              {book.author}
            </span>
          </div>
        </div>

        <div className="audio__controls">
          <button
            onClick={() => skipTime(-10)}
            className="audio__controls--btn"
            title="Rewind 10 seconds"
          >
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 24 24"
              height="28px"
              width="28px"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                d="M3.11111111,7.55555556 C4.66955145,4.26701301 8.0700311,2 12,2 C17.5228475,2 22,6.4771525 22,12 C22,17.5228475 17.5228475,22 12,22 L12,22 C6.4771525,22 2,17.5228475 2,12 M2,4 L2,8 L6,8 M9,16 L9,9 L7,9.53333333 M17,12 C17,10 15.9999999,8.5 14.5,8.5 C13.0000001,8.5 12,10 12,12 C12,14 13,15.5000001 14.5,15.5 C16,15.4999999 17,14 17,12 Z M14.5,8.5 C16.9253741,8.5 17,11 17,12 C17,13 17,15.5 14.5,15.5 C12,15.5 12,13 12,12 C12,11 12.059,8.5 14.5,8.5 Z"
              ></path>
            </svg>
          </button>

          <button
            onClick={togglePlay}
            className="audio__controls--btn audio__controls--btn-play"
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <FaPause
                size={14}
                style={{ color: "#042330", fill: "#042330" }}
              />
            ) : (
              <FaPlay
                size={14}
                className="audio__controls--play-icon"
                style={{ color: "#042330", fill: "#042330" }}
              />
            )}
          </button>

          <button
            onClick={() => skipTime(10)}
            className="audio__controls--btn"
            title="Forward 10 seconds"
          >
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 24 24"
              height="28px"
              width="28px"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                d="M20.8888889,7.55555556 C19.3304485,4.26701301 15.9299689,2 12,2 C6.4771525,2 2,6.4771525 2,12 C2,17.5228475 6.4771525,22 12,22 L12,22 C17.5228475,22 22,17.5228475 22,12 M22,4 L22,8 L18,8 M9,16 L9,9 L7,9.53333333 M17,12 C17,10 15.9999999,8.5 14.5,8.5 C13.0000001,8.5 12,10 12,12 C12,14 13,15.5000001 14.5,15.5 C16,15.4999999 17,14 17,12 Z M14.5,8.5 C16.9253741,8.5 17,11 17,12 C17,13 17,15.5 14.5,15.5 C12,15.5 12,13 12,12 C12,11 12.059,8.5 14.5,8.5 Z"
              ></path>
            </svg>
          </button>
        </div>

        <div className="audio__progress--wrapper">
          <span className="audio__time">{formatTime(currentTime)}</span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="audio__progress--bar"
          />
          <span className="audio__time">{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
}
