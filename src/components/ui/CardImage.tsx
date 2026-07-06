'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Compass, Heart, Music, Award, Stethoscope, AlertTriangle, GraduationCap, Trophy, Globe, Briefcase, Dog, Users, Home, Trees, Film } from 'lucide-react';

interface CardImageProps {
  src?: string | null;
  alt: string;
  category: string;
  className?: string;
}

export default function CardImage({ src, alt, category, className = '' }: CardImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // If src is missing or empty, trigger error placeholder immediately
  useEffect(() => {
    if (!src) {
      setHasError(true);
    } else {
      setHasError(false);
    }
  }, [src]);

  // Map category to Lucide icons and theme gradients
  const categoryThemes: Record<string, { gradient: string; icon: React.ReactNode }> = {
    'Community': {
      gradient: 'from-blue-600 to-emerald-500',
      icon: <Trees className="h-10 w-10 text-white" />
    },
    'Celebration': {
      gradient: 'from-rose-500 to-amber-400',
      icon: <Home className="h-10 w-10 text-white" />
    },
    'Music/Creative': {
      gradient: 'from-purple-600 to-pink-500',
      icon: <Music className="h-10 w-10 text-white" />
    },
    'Veterans': {
      gradient: 'from-slate-700 to-amber-500',
      icon: <Award className="h-10 w-10 text-white" />
    },
    'Medical': {
      gradient: 'from-teal-500 to-cyan-500',
      icon: <Stethoscope className="h-10 w-10 text-white" />
    },
    'Disaster': {
      gradient: 'from-red-600 to-orange-500',
      icon: <AlertTriangle className="h-10 w-10 text-white" />
    },
    'Education': {
      gradient: 'from-indigo-600 to-purple-500',
      icon: <GraduationCap className="h-10 w-10 text-white" />
    },
    'Sports': {
      gradient: 'from-emerald-600 to-cyan-500',
      icon: <Trophy className="h-10 w-10 text-white" />
    },
    'Charity': {
      gradient: 'from-emerald-500 to-teal-400',
      icon: <Heart className="h-10 w-10 text-white" />
    },
    'Startups': {
      gradient: 'from-blue-700 to-indigo-500',
      icon: <Briefcase className="h-10 w-10 text-white" />
    },
    'Animals': {
      gradient: 'from-amber-500 to-orange-400',
      icon: <Dog className="h-10 w-10 text-white" />
    },
    'Group Projects': {
      gradient: 'from-indigo-700 to-blue-500',
      icon: <Users className="h-10 w-10 text-white" />
    },
    'Family Support': {
      gradient: 'from-rose-400 to-pink-500',
      icon: <Heart className="h-10 w-10 text-white" />
    },
    'Environmental': {
      gradient: 'from-green-600 to-emerald-500',
      icon: <Trees className="h-10 w-10 text-white" />
    },
    'Creator Support': {
      gradient: 'from-fuchsia-600 to-pink-500',
      icon: <Film className="h-10 w-10 text-white" />
    }
  };

  const theme = categoryThemes[category] || {
    gradient: 'from-brand-green-dark to-brand-green',
    icon: <Compass className="h-10 w-10 text-white" />
  };

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      
      {/* Loading Skeleton */}
      {isLoading && !hasError && (
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-light-gray to-border-color animate-pulse flex items-center justify-center">
          <div className="h-6 w-6 rounded-full border-2 border-brand-green border-t-transparent animate-spin" />
        </div>
      )}

      {/* Render Fallback Category Gradient if there is an error or no src */}
      {hasError ? (
        <div className={`absolute inset-0 bg-gradient-to-tr ${theme.gradient} flex flex-col items-center justify-center p-4`}>
          <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-sm animate-float-medium">
            {theme.icon}
          </div>
          <span className="text-3xs font-black uppercase tracking-widest text-white/80 mt-3.5">
            {category} Campaign
          </span>
        </div>
      ) : (
        <Image
          src={src || ''}
          alt={alt}
          fill
          sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
          className={`object-cover object-center transition-all duration-700 ease-in-out ${
            isLoading ? 'scale-105 blur-md' : 'scale-100 blur-0'
          }`}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setHasError(true);
            setIsLoading(false);
          }}
          unoptimized={true} // Bypasses un-whitelisted image scaling issues to ensure image rendering works
        />
      )}
    </div>
  );
}
