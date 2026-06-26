import React, { createContext, useContext, useState, useEffect } from 'react';
import { defaultContent } from '../data/defaultContent';

const ContentContext = createContext(null);

const LOCAL_STORAGE_KEY = 'twd-portfolio-content';

export const ContentProvider = ({ children }) => {
  const [content, setContent] = useState(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        // Deep merge or parsing stored content
        const parsed = JSON.parse(stored);
        // Ensure default structure is preserved if fields are missing in stored localStorage
        return { ...defaultContent, ...parsed };
      }
    } catch (e) {
      console.error('Failed to parse portfolio content from localStorage:', e);
    }
    return defaultContent;
  });

  const updateContent = (section, sectionData) => {
    setContent((prev) => {
      const updated = {
        ...prev,
        [section]: {
          ...prev[section],
          ...sectionData,
        },
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const updateWholeContent = (newContent) => {
    setContent(newContent);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newContent));
  };

  const resetContent = () => {
    setContent(defaultContent);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  return (
    <ContentContext.Provider value={{ content, updateContent, updateWholeContent, resetContent }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};
