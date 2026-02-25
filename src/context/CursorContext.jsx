'use client';
import { createContext, useContext, useState } from 'react';

const CursorContext = createContext();

export const CursorProvider = ({ children }) => {
  const [latchedElement, setLatchedElement] = useState(null);

  return (
    <CursorContext.Provider value={{ latchedElement, setLatchedElement }}>
      {children}
    </CursorContext.Provider>
  );
};

export const useCursor = () => useContext(CursorContext);