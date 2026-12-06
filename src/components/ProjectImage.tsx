import React, { useState } from 'react';
import { Waves } from 'lucide-react';

interface ProjectImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  label?: string;
}

export const ProjectImage: React.FC<ProjectImageProps> = ({
  src,
  alt,
  className = '',
  imageClassName = '',
  label,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F2460] to-[#1B75A5] text-white p-6 text-center ${className}`}
      >
        <Waves className="w-8 h-8 text-[#4DA6D9] mb-2" />
        <p className="text-xs font-medium text-slate-200 max-w-[220px]">
          {label || alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#0F2460]/5 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${imageClassName}`}
      />
    </div>
  );
};
