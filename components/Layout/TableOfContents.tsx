
import React, { useEffect, useState } from 'react';
import { DocPage } from '../../types';
import { Edit, AlertCircle } from 'lucide-react';

export const TableOfContents = ({ doc }: { doc: DocPage }) => {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '0px 0px -80% 0px' }
    );

    // Observe all TOC items
    doc.toc.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [doc]);

  const handleClick = (e: React.MouseEvent, id: string) => {
      e.preventDefault();
      const element = document.getElementById(id);
      if(element) {
          element.scrollIntoView({ behavior: 'smooth' });
          window.history.pushState(null, '', `#${id}`);
      }
  };

  // Determine indentation based on header level
  const getIndentClass = (level: number) => {
      switch (level) {
          case 3: return 'pl-7';
          case 4: return 'pl-10';
          default: return 'pl-4'; // Level 2 (H2) or 1 (H1)
      }
  };

  return (
    <div className="hidden xl:block w-64 flex-shrink-0">
      <div className="sticky top-24 pr-4">
        <h5 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <span className="w-1 h-4 bg-brand-500 rounded-full"></span>
          On this page
        </h5>
        <ul className="space-y-1 relative border-l border-slate-200">
          
          {doc.toc.map((item) => {
             // Skip H1 (usually the page title) in the side nav if desired, 
             // but if user manually added an H1 in content, it will show up.
             // Generally filtering out 'overview' or main title duplication is good,
             // but let's just show everything found for now.
             
             const isActive = activeId === item.id;
             return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleClick(e, item.id)}
                  className={`
                    block py-1.5 text-sm transition-colors duration-200 border-l-2 -ml-[1px]
                    ${getIndentClass(item.level)}
                    ${isActive 
                      ? 'border-brand-500 text-brand-600 font-medium' 
                      : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'}
                  `}
                >
                  {item.text}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Action Buttons */}
        <div className="mt-8 pt-6 border-t border-slate-100 space-y-3">
            <button className="flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors group">
                <Edit className="w-4 h-4 group-hover:text-brand-600 transition-colors" />
                Edit this page
            </button>
            <button className="flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors group">
                <AlertCircle className="w-4 h-4 group-hover:text-red-500 transition-colors" />
                Report an issue
            </button>
        </div>
      </div>
    </div>
  );
};
