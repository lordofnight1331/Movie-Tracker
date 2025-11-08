import React, { createContext, useState, useEffect } from 'react';

export const WatchlistContext = createContext();

export const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);

  // Load watchlist from localStorage on mount
  useEffect(() => {
    const savedWatchlist = localStorage.getItem('watchlist');
    if (savedWatchlist) {
      setWatchlist(JSON.parse(savedWatchlist));
    }
  }, []);

  // Save watchlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  const addToWatchlist = (item) => {
    setWatchlist((prevWatchlist) => {
      // Check if item already exists
      const exists = prevWatchlist.some((i) => i.id === item.id && i.media_type === item.media_type);
      if (exists) {
        return prevWatchlist;
      }
      return [...prevWatchlist, item];
    });
  };

  const removeFromWatchlist = (id, mediaType) => {
    setWatchlist((prevWatchlist) =>
      prevWatchlist.filter((item) => !(item.id === id && item.media_type === mediaType))
    );
  };

  const isInWatchlist = (id, mediaType) => {
    return watchlist.some((item) => item.id === id && item.media_type === mediaType);
  };

  const clearWatchlist = () => {
    setWatchlist([]);
    localStorage.removeItem('watchlist');
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
        clearWatchlist,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};
