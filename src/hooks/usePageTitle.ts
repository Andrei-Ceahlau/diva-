import { useEffect } from 'react';

export const usePageTitle = (title: string) => {
  useEffect(() => {
    const originalTitle = document.title;
    document.title = `${title} - Florăria Diva Suceava`;
    
    return () => {
      document.title = originalTitle;
    };
  }, [title]);
};