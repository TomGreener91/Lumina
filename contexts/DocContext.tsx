import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { DocPage, DocManifestItem, SearchResult } from '../types';
import { DocService } from '../services/DocService';

interface DocContextType {
  manifest: DocManifestItem[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  searchResults: SearchResult[];
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isLoading: boolean;
}

const DocContext = createContext<DocContextType | undefined>(undefined);

export const DocProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [manifest, setManifest] = useState<DocManifestItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load Manifest on Mount (Lightweight)
  useEffect(() => {
    DocService.getManifest().then(data => {
      setManifest(data);
      setIsLoading(false);
    });
  }, []);

  // Handle Search
  useEffect(() => {
    const timer = setTimeout(() => {
        if (searchQuery) {
            DocService.searchDocs(searchQuery).then(setSearchResults);
        } else {
            setSearchResults([]);
        }
    }, 150); // Debounce
    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <DocContext.Provider value={{ 
      manifest, 
      searchQuery, 
      setSearchQuery, 
      searchResults,
      isSearchOpen,
      setIsSearchOpen,
      isLoading
    }}>
      {children}
    </DocContext.Provider>
  );
};

export const useDocs = () => {
  const context = useContext(DocContext);
  if (!context) throw new Error("useDocs must be used within DocProvider");
  return context;
};