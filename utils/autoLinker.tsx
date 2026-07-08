
import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDocs } from '../contexts/DocContext';

// Escape regex special characters
function escapeRegExp(string: string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Fixed: Update to React.FC to allow 'key' prop when rendered as part of a list
export const AutoLinkText: React.FC<{ text: string; currentDocId: string }> = ({ text, currentDocId }) => {
  const { manifest } = useDocs();
  
  // Memoize the Regex Pattern generation so we don't recalculate on every render
  const { pattern, termMap } = useMemo(() => {
      const map = new Map<string, string>();
      
      if (!manifest || manifest.length === 0) return { pattern: null, termMap: map };

      manifest.forEach(doc => {
        if (!doc.title) return;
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
            return <strong key={index} className="font-semibold text-slate-800 dark:text-white">{part}</strong>;
          }

          return (
            <Link
              key={index}
              to={`/docs/${targetId}`}
              className="text-brand-600 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 hover:underline font-semibold decoration-brand-300/50 dark:decoration-brand-500/50 underline-offset-2 transition-all duration-200 bg-brand-50 dark:bg-brand-500/15 px-1 rounded mx-0.5 border border-transparent dark:border-brand-500/10"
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