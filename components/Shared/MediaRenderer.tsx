import React, { useState } from 'react';
import { Image as ImageIcon, Film, AlertCircle } from 'lucide-react';

interface MediaRendererProps {
  src: string;
  alt: string;
}

export const MediaRenderer: React.FC<MediaRendererProps> = ({ src, alt }) => {
  const [error, setError] = useState(false);
  const isVideo = src.match(/\.(mp4|webm|ogg)$/i);

  if (error) {
    return (
      <div className="w-full h-48 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-slate-400 my-6">
        <AlertCircle className="w-8 h-8 mb-2" />
        <span className="text-sm font-medium">Failed to load media</span>
        <span className="text-xs">{src}</span>
      </div>
    );
  }

  return (
    <figure className="my-8 group">
      <div className="relative rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm">
        {isVideo ? (
          <video 
            controls 
            className="w-full h-auto max-h-[600px] object-contain"
            onError={() => setError(true)}
          >
            <source src={src} type={`video/${src.split('.').pop()}`} />
            Your browser does not support the video tag.
          </video>
        ) : (
          <img 
            src={src} 
            alt={alt}
            className="w-full h-auto max-h-[600px] object-contain"
            onError={() => setError(true)}
            loading="lazy"
          />
        )}
        
        {/* Type Badge */}
        <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md text-white px-2 py-1 rounded text-xs font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {isVideo ? <Film className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}
          {isVideo ? 'Video' : 'Image'}
        </div>
      </div>
      
      {alt && (
        <figcaption className="mt-3 text-center text-sm text-slate-500 italic">
          {alt}
        </figcaption>
      )}
    </figure>
  );
};