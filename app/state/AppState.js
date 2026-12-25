import { createContext, useContext, useState } from 'react';

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [underage, setUnderage] = useState(false);
  const [mode, setMode] = useState('nearby');
  const [radius, setRadius] = useState(25);
  const [city, setCity] = useState('Brooklyn, NY');
  const [profileIndex, setProfileIndex] = useState(0);
  const [likedIds, setLikedIds] = useState([]);
  const [locationVisible, setLocationVisible] = useState(true);

  return (
    <AppStateContext.Provider
      value={{
        ageConfirmed,
        setAgeConfirmed,
        underage,
        setUnderage,
        mode,
        setMode,
        radius,
        setRadius,
        city,
        setCity,
        profileIndex,
        setProfileIndex,
        likedIds,
        setLikedIds,
        locationVisible,
        setLocationVisible,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const state = useContext(AppStateContext);
  if (!state) throw new Error('useAppState must be used within AppStateProvider');
  return state;
}
