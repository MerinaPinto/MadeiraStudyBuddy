'use client';

import { createContext, useContext, useState } from 'react';

const ModContext = createContext();

export function ModProvider({ children }) {
  const [selectedMod, setSelectedMod] = useState(null);

  const value = {
    selectedMod,
    setSelectedMod,
  };

  return <ModContext.Provider value={value}>{children}</ModContext.Provider>;
}

export function useMod() {
  return useContext(ModContext);
}