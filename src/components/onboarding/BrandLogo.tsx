import React from 'react';
import { Code2, GitMerge } from 'lucide-react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md' }) => {
  const containerSizes = {
    sm: 'w-8 h-8 rounded text-sm',
    md: 'w-10 h-10 rounded-md text-lg',
    lg: 'w-12 h-12 rounded-lg text-2xl',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      <div
        className={`${containerSizes[size]} bg-dark-800 flex items-center justify-center border border-dark-700`}
      >
        <Code2 className={`${iconSizes[size]} text-dark-200`} />
      </div>
      <div className="absolute -bottom-1 -right-1 bg-dark-900 rounded-sm p-0.5 border border-dark-700">
        <GitMerge className="w-3 h-3 text-dark-300" />
      </div>
    </div>
  );
};
