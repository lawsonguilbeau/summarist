import React, { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type ModalType = "login" | "register" | "reset" | null;

interface ModalContextType {
  modalType: ModalType;
  openAuthModal: (type?: ModalType) => void;
  closeAuthModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [modalType, setModalType] = useState<ModalType>(null);

  const openAuthModal = (type: ModalType = "login") => setModalType(type);
  const closeAuthModal = () => setModalType(null);

  return (
    <ModalContext.Provider value={{ modalType, openAuthModal, closeAuthModal }}>
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) throw new Error("useModal must be used within a ModalProvider");
  return context;
};
