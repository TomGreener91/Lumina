
import React, { useEffect, useState } from 'react';
import { DocPage } from '../../types';
import { Edit, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface TableOfContentsProps {
  doc: DocPage;
  scrollContainer: React.RefObject<HTMLDivElement | null>;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({ doc, scrollContainer }) => {
  const [activeId, setActiveId] = useState<string>('');
  const navigate = useNavigate();
  const { canEdit } = useAuth();

  useEffect(() => {
    const container = scrollContainer.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { 
        root: container,
        rootMargin: '0px 0px -60% 0px' 
      }
    );

    // Observe all TOC items
    doc.toc.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [doc, scrollContainer]);

  const handleClick = (e: React.MouseEvent, id: string) => {
      e.preventDefault();
      const element = document.getElementById(id);
      if(element) {
          element.scrollIntoView({ behavior: 'smooth' });
          window.history.replaceState(null, '', `#${id}`);
      }
  };

  const getIndentClass = (level: number) => {
      switch (level) {
          case 3: return 'pl-7';
          case 4: return 'pl-10';
          default: return 'pl-4';
      }
  };

  return (
    <div className="h-full flex flex-col px-6 py-8">
      {/* Scrollable TOC List */}
      <div className="flex-none mb-4">
        <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <span className="w-1 h-4 bg-brand-500 rounded-full"></span>
          On this page
        </h5>
      </div>
      
      <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar -ml-1 pr-2">
        <ul className="space-y-1 relative border-l border-slate-100 dark:border-slate-800">
          {doc.toc.map((item) => {
             const isActive = activeId === item.id;
             return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleClick(e, item.id)}
                  className={`
                    block py-1.5 text-sm transition-all duration-200 border-l-2 -ml-[1px]
                    ${getIndentClass(item.level)}
                    ${isActive 
                      ? 'border-brand-500 text-brand-600 dark:text-brand-400 font-bold bg-brand-50/30 dark:bg-brand-900/10' 
                      : 'border-transparent text-slate-500 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-200 dark:hover:border-slate-700'}
                  `}
                >
                  {item.text}
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Persistent Bottom Action Buttons */}
      <div className="flex-none mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
          {canEdit && (
            <button 
              onClick={() => navigate(`/edit/${doc.id}`)}
              className="flex items-center gap-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors group w-full text-left"
            >
                <div className="p-1.5 rounded-md bg-slate-50 dark:bg-slate-900 group-hover:bg-brand-50 dark:group-hover:bg-brand-900/20 transition-colors">
                  <Edit className="w-3.5 h-3.5 group-hover:text-brand-600 transition-colors" />
                </div>
                Edit this page
            </button>
          )}
          <button className="flex items-center gap-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-red-500 transition-colors group w-full text-left">
              <div className="p-1.5 rounded-md bg-slate-50 dark:bg-slate-900 group-hover:bg-red-50 dark:group-hover:bg-red-900/20 transition-colors">
                <AlertCircle className="w-3.5 h-3.5 group-hover:text-red-500 transition-colors" />
              </div>
              Report an issue
          </button>
      </div>
    </div>
  );
};
