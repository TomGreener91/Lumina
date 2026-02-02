import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDocs } from '../contexts/DocContext';

// Escape regex special characters
function escapeRegExp(string: string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export const AutoLinkText = ({ text, currentDocId }: { text: string; currentDocId: string }) => {
  const { manifest } = useDocs();
  
  // Memoize the Regex Pattern generation so we don't recalculate on every render
  const { pattern, termMap } = useMemo(() => {
      const map = new Map<string, string>();
      
      if (!manifest || manifest.length === 0) return { pattern: null, termMap: map };

      manifest.forEach(doc => {
        map.set(doc.title.toLowerCase(), doc.id);
        // Also map cleaned titles (removing 'Standards', 'Guidelines') for better matching
        if (doc.id !== doc.title.toLowerCase()) {
            map.set(doc.title.replace(/ Standards| Guidelines/i, '').toLowerCase(), doc.id);
        }
      });

      const sortedTerms = Array.from(map.keys()).sort((a, b) => b.length - a.length);
      const pat = new RegExp(`\\b(${sortedTerms.map(escapeRegExp).join('|')})\\b`, 'gi');
      
      return { pattern: pat, termMap: map };
  }, [manifest]);

  // If no text or no manifest yet, return text
  if (!text || !pattern) return <>{text}</>;

  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, index) => {
        const lowerPart = part.toLowerCase();
        
        // Check if this part is a keyword in our map
        if (termMap.has(lowerPart)) {
          const targetId = termMap.get(lowerPart)!;
          
          // Don't link to the current page
          if (targetId === currentDocId) {
            return <strong key={index} className="font-semibold text-slate-800">{part}</strong>;
          }

          return (
            <Link
              key={index}
              to={`/docs/${targetId}`}
              className="text-brand-600 hover:text-brand-800 hover:underline font-medium decoration-brand-300 underline-offset-2 transition-colors duration-200 bg-brand-50 px-0.5 rounded -mx-0.5"
              title={`Go to ${part} documentation`}
            >
              {part}
            </Link>
          );
        }
        
        // Regular text
        return <span key={index}>{part}</span>;
      })}
    </>
  );
};