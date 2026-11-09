import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

export interface Book {
  id: string;
  title: string;
  subTitle: string;
  author: string;
  imageLink: string;
  averageRating: number;
  totalRating?: number;
  audioLink?: string;
}

interface LibraryContextType {
  savedBooks: Book[];
  finishedBooks: Book[];
  toggleBookmark: (book: Book) => void;
  isBookSaved: (id: string) => boolean;
  markAsFinished: (book: Book) => void;
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [savedBooks, setSavedBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem("summarist_saved_books");
    return saved ? JSON.parse(saved) : [];
  });

  const [finishedBooks, setFinishedBooks] = useState<Book[]>(() => {
    const finished = localStorage.getItem("summarist_finished_books");
    return finished ? JSON.parse(finished) : [];
  });

  useEffect(() => {
    localStorage.setItem("summarist_saved_books", JSON.stringify(savedBooks));
  }, [savedBooks]);

  useEffect(() => {
    localStorage.setItem(
      "summarist_finished_books",
      JSON.stringify(finishedBooks),
    );
  }, [finishedBooks]);

  const toggleBookmark = (book: Book) => {
    setSavedBooks((prev) => {
      const exists = prev.some((b) => b.id === book.id);
      if (exists) {
        return prev.filter((b) => b.id !== book.id);
      } else {
        return [...prev, book];
      }
    });
  };

  const isBookSaved = (id: string) => {
    return savedBooks.some((b) => b.id === id);
  };

  const markAsFinished = (book: Book) => {
    setFinishedBooks((prev) => {
      if (!prev.some((b) => b.id === book.id)) {
        return [...prev, book];
      }
      return prev;
    });
  };

  return (
    <LibraryContext.Provider
      value={{
        savedBooks,
        finishedBooks,
        toggleBookmark,
        isBookSaved,
        markAsFinished,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error("useLibrary must be used within a LibraryProvider");
  }
  return context;
}
