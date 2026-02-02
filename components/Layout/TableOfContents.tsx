import React, { useEffect, useState } from 'react';
import { DocPage } from '../../types';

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

    doc.sections.forEach((section) => {
      const element = document.getElementById(section.id);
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

  return (
    <div className="hidden xl:block w-64 flex-shrink-0">
      <div className="sticky top-24 pr-4">
        <h5 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <span className="w-1 h-4 bg-brand-500 rounded-full"></span>
          On this page
        </h5>
        <ul className="space-y-1 relative border-l border-slate-200">
          {/* Active Indicator Line */}
          {/* Note: Implementing a moving active indicator line is complex with variable heights, using simple border-l styles instead */}
          
          {doc.sections.map((section) => {
             const isActive = activeId === section.id;
             return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(e) => handleClick(e, section.id)}
                  className={`
                    block pl-4 py-1.5 text-sm transition-colors duration-200 border-l-2 -ml-[1px]
                    ${isActive 
                      ? 'border-brand-500 text-brand-600 font-medium' 
                      : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'}
                  `}
                >
                  {section.title}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Action Buttons */}
        <div className="mt-8 pt-6 border-t border-slate-100 space-y-3">
            <button className="flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit this page
            </button>
            <button className="flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Report an issue
            </button>
        </div>
      </div>
    </div>
  );
};