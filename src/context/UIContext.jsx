import { createContext, useContext, useState, useCallback } from 'react';

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [modal, setModal] = useState(null); // 'login' | 'register' | null

  const openModal = useCallback((type) => {
    if (type === 'login' || type === 'register') {
      setModal(type);
    }
  }, []);

  const closeModal = useCallback(() => {
    setModal(null);
  }, []);

  const switchModal = useCallback((type) => {
    if (type === 'login' || type === 'register') {
      setModal(type);
    }
  }, []);

  return (
    <UIContext.Provider value={{ modal, openModal, closeModal, switchModal }}>
      {children}
    </UIContext.Provider>
  );
}

export const useUI = () => {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be inside a UIProvider');
  return ctx;
};