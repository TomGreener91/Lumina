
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
