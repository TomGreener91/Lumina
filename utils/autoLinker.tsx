
import React, { useMemo, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useDocs } from '../contexts/DocContext';
import { BookOpen } from 'lucide-react';
import { glossaryTerms } from '../data/glossary';

const GlossaryTooltip: React.FC<{ term: string, description: string, path: string, children: React.ReactNode }> = ({ term, description, path, children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const show = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setIsVisible(true);
  };

  const hide = () => {
    timeoutRef.current = window.setTimeout(() => setIsVisible(false), 200);
  };

  return (
    <span className="relative inline-block group">
      <Link 
        to={`/docs/${path}`}
        onMouseEnter={show}
        onMouseLeave={hide}
        className="cursor-help border-b-2 border-dotted border-blue-400 dark:border-blue-500 font-medium px-0.5 rounded transition-all hover:bg-blue-50 dark:hover:bg-blue-900/30 text-slate-800 dark:text-slate-200"
      >
        {children}
      </Link>
      {isVisible && (
        <span 
          onMouseEnter={show}
          onMouseLeave={hide}
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 p-4 rounded-xl border shadow-xl backdrop-blur-md z-[100] animate-in fade-in zoom-in-95 duration-200 origin-bottom bg-blue-50/95 dark:bg-slate-900/95 border-blue-200 dark:border-blue-500/30 text-blue-900 dark:text-blue-100 block"
        >
          <span className="flex items-center gap-2 mb-2 text-blue-700 dark:text-blue-400">
            <BookOpen className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Glossary</span>
          </span>
          <span className="text-sm leading-relaxed font-normal block">
            {description}
          </span>
          <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 rotate-45 border-r border-b backdrop-blur-md bg-blue-50/95 dark:bg-slate-900/95 border-blue-200 dark:border-blue-500/30 block" />
        </span>
      )}
    </span>
  );
};

// Escape regex special characters
function escapeRegExp(string: string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Fixed: Update to React.FC to allow 'key' prop when rendered as part of a list
export const AutoLinkText: React.FC<{ text: string; currentDocId: string }> = ({ text, currentDocId }) => {
  const { manifest } = useDocs();
  
  // Memoize the Regex Pattern generation so we don't recalculate on every render
  const { pattern, termMap } = useMemo(() => {
      const map = new Map<string, { type: 'link' | 'glossary', data: any }>();
      
      // Load Glossary Terms
      glossaryTerms.forEach(item => {
        if (!item.term) return;
        map.set(item.term.toLowerCase(), { type: 'glossary', data: item });
      });

      if (manifest && manifest.length > 0) {
        manifest.forEach(doc => {
          if (!doc.title) return;
          // Only add page link if it's not already a glossary term
          if (!map.has(doc.title.toLowerCase())) {
            map.set(doc.title.toLowerCase(), { type: 'link', data: doc.id });
          }
          const cleanedTitle = doc.title.replace(/ Standards| Guidelines/i, '').toLowerCase();
          if (doc.id !== doc.title.toLowerCase() && !map.has(cleanedTitle)) {
              map.set(cleanedTitle, { type: 'link', data: doc.id });
          }
        });
      }

      if (map.size === 0) return { pattern: null, termMap: map };

      const sortedTerms = Array.from(map.keys()).sort((a, b) => b.length - a.length);
      const pat = new RegExp(`\\b(${sortedTerms.map(escapeRegExp).join('|')})\\b`, 'gi');
      
      return { pattern: pat, termMap: map };
  }, [manifest]);

  // If no text or no terms yet, return text
  if (!text || !pattern) return <>{text}</>;

  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, index) => {
        const lowerPart = part.toLowerCase();
        
        // Check if this part is a keyword in our map
        if (termMap.has(lowerPart)) {
          const target = termMap.get(lowerPart)!;
          
          if (target.type === 'glossary') {
            return (
              <GlossaryTooltip key={index} term={target.data.term} description={target.data.description} path={target.data.path}>
                {part}
              </GlossaryTooltip>
            );
          } else {
            const targetId = target.data;
            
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
        }
        
        // Regular text
        return <span key={index}>{part}</span>;
      })}
    </>
  );
};