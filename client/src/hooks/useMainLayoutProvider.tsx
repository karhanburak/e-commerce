import React, { createContext, useState, useEffect, useContext, useCallback, useMemo } from 'react';

// Define the shape of the context value
interface MainLayoutContextType {
  isScrolled: boolean;
  isSearchShow: boolean;
  handleSearch: () => void;
  isDialogShow: boolean;
  handleDialog: () => void;
}

// Create the context with default values
const MainLayoutContext = createContext<MainLayoutContextType>({
  isScrolled: false,
  isSearchShow: false,
  handleSearch: () => {},
  isDialogShow: false,
  handleDialog: () => {},
});

// Props for the MainLayoutProvider component
interface MainLayoutProviderProps {
  children: React.ReactNode;
}

// MainLayoutProvider component to manage layout state
export const MainLayoutProvider: React.FC<MainLayoutProviderProps> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [isDialogShow, setIsDialogShow] = useState(false);

  // Handle scroll event to update isScrolled state
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup the event listener on unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Toggle search visibility
  const handleSearch = useCallback(() => {
    setIsSearchShow((prev) => !prev);
  }, []);

  // Toggle dialog visibility
  const handleDialog = useCallback(() => {
    setIsDialogShow((prev) => !prev);
  }, []);

  // Memoize the context value to prevent unnecessary re-renders
  const contextValue = useMemo(
    () => ({
      isScrolled,
      isSearchShow,
      handleSearch,
      isDialogShow,
      handleDialog,
    }),
    [isScrolled, isSearchShow, isDialogShow, handleSearch, handleDialog]
  );

  return (
    <MainLayoutContext.Provider value={contextValue}>
      {children}
    </MainLayoutContext.Provider>
  );
};

// Custom hook to consume the MainLayoutContext
export const useMainLayoutProvider = () => {
  return useContext(MainLayoutContext);
};