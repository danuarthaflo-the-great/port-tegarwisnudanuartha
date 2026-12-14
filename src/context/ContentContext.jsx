import { useState } from 'react';
import { defaultContent } from '../data/defaultContent';
import { ContentContext } from './contentStore';

const LOCAL_STORAGE_KEY = 'twd-portfolio-content-v2';

export const ContentProvider = ({ children }) => {
  const [content, setContent] = useState(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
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
