import React from 'react';
import { Cpu } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl',
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Cpu className="text-primary-400 animate-pulse-slow" size={size === 'sm' ? 20 : size === 'md' ? 24 : 32} />
      <span className={`font-display font-bold ${sizeClasses[size]} bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-tech-400`}>
        NEXT<span className="opacity-90 text-orange-500">TECH</span><span className="text-white">VERSE</span>
      </span>
    </div>
  );
};

export default Logo;