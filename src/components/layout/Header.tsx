'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, PlusCircle, Bell, Settings, Menu, X, ShieldAlert, Award, LogOut } from 'lucide-react';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroPoints, setHeroPoints] = useState(150);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Hook to simulate real-time updates for donor hero points
  useEffect(() => {
    const handlePointsUpdate = (e: CustomEvent) => {
      setHeroPoints(prev => prev + e.detail);
    };

    const checkLoginStatus = () => {
      const onboarded = localStorage.getItem('fundhero_onboarded');
      const loggedIn = localStorage.getItem('fundhero_logged_in');
      setIsLoggedIn(!!onboarded || !!loggedIn);
    };

    checkLoginStatus();

    window.addEventListener('update-hero-points', handlePointsUpdate as EventListener);
    window.addEventListener('storage', checkLoginStatus);
    window.addEventListener('fundhero-auth-change', checkLoginStatus);
    
    return () => {
      window.removeEventListener('update-hero-points', handlePointsUpdate as EventListener);
      window.removeEventListener('storage', checkLoginStatus);
      window.removeEventListener('fundhero-auth-change', checkLoginStatus);
    };
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem('fundhero_onboarded');
    localStorage.removeItem('fundhero_logged_in');
    localStorage.removeItem('fundhero_persona');
    localStorage.removeItem('fundhero_categories');
    setIsLoggedIn(false);
    window.dispatchEvent(new Event('fundhero-auth-change'));
    router.push('/');
  };

  const navLinks = isLoggedIn
    ? [
        { name: 'Home', href: '/' },
        { name: 'Explore', href: '/explore' },
        { name: 'Campaigns', href: '/explore?my-campaigns=true' },
        { name: 'Profile', href: '/profile' }
      ]
    : [
        { name: 'Home', href: '/' },
        { name: 'Explore', href: '/explore' }
      ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-color bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-green/10">
            {/* Custom SVG logo mimicking the mockup icon */}
            <svg width="22" height="18" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 3H16M2 9H20M2 15H14" stroke="#7ED321" strokeWidth="3.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-xl font-black tracking-tight text-dark-navy">
            FUND<span className="text-brand-green">HERO</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold tracking-wide transition-colors ${
                  isActive 
                    ? 'text-brand-green border-b-2 border-brand-green pb-1.5' 
                    : 'text-slate-gray hover:text-dark-navy'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-5">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-gray/60" />
            <input
              type="text"
              placeholder="Search"
              className="h-10 w-48 rounded-xl border border-border-color bg-light-gray pl-10 pr-4 text-sm text-dark-navy outline-none transition-all focus:w-60 focus:border-brand-green focus:bg-white"
            />
          </div>

          {isLoggedIn ? (
            <>
              {/* Create Campaign Plus icon */}
              <Link
                href="/campaigns/create"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-color text-slate-gray transition-all hover:border-brand-green hover:bg-brand-green/10 hover:text-brand-green"
                title="Create Campaign"
              >
                <PlusCircle className="h-5 w-5" />
              </Link>

              {/* Gamified Hero Points Display */}
              <div 
                className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-green-light rounded-xl border border-brand-green/20 text-brand-green-dark"
                title="Your Hero Points - Earned by donating and supporting causes!"
              >
                <Award className="h-4 w-4 text-brand-green" />
                <span className="text-xs font-black tracking-wide">{heroPoints} HP</span>
              </div>

              {/* Settings Icon */}
              <Link
                href="/profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-color text-slate-gray transition-all hover:bg-light-gray"
                title="Settings"
              >
                <Settings className="h-5 w-5" />
              </Link>

              {/* User Profile Avatar */}
              <Link href="/profile" className="relative group">
                <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-brand-green bg-slate-200 transition-transform group-hover:scale-105">
                  {/* Fallback avatar design */}
                  <div className="flex h-full w-full items-center justify-center bg-brand-green text-dark-navy font-bold">
                    M
                  </div>
                </div>
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
              </Link>

              {/* Sign Out Button */}
              <button
                onClick={handleSignOut}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-color text-slate-gray transition-all hover:border-red-500 hover:bg-red-50 hover:text-red-500 cursor-pointer"
                title="Sign Out"
              >
                <LogOut className="h-4.5 w-4.5" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-bold text-dark-navy hover:text-brand-green-dark transition-colors px-3 py-2"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="btn-hero btn-hero-primary px-5 py-2.5 text-xs font-black shadow-sm"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Gamified HP display on mobile */}
          {isLoggedIn && (
            <div className="flex items-center gap-1 px-2.5 py-1 bg-brand-green-light rounded-lg text-brand-green-dark">
              <Award className="h-3.5 w-3.5 text-brand-green" />
              <span className="text-2xs font-extrabold">{heroPoints} HP</span>
            </div>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-dark-navy hover:bg-light-gray"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Nav Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border-color bg-white px-6 py-4 md:hidden animate-fade-in-up">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-bold transition-colors ${
                    isActive ? 'text-brand-green' : 'text-slate-gray'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="h-[1px] w-full bg-border-color my-2" />
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-gray">Search Campaigns</span>
              <div className="relative">
                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-gray" />
                <input
                  type="text"
                  placeholder="Explore..."
                  className="h-10 w-40 rounded-xl border border-border-color bg-light-gray pl-9 text-sm text-dark-navy outline-none"
                />
              </div>
            </div>

            {isLoggedIn ? (
              <>
                <Link
                  href="/campaigns/create"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-brand-green px-4 py-3 text-sm font-bold text-dark-navy"
                >
                  <PlusCircle className="h-5 w-5" />
                  Create a Campaign
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleSignOut();
                  }}
                  className="mt-1 flex items-center justify-center gap-2 rounded-xl border border-red-250 bg-red-50 text-red-650 px-4 py-3 text-sm font-bold cursor-pointer"
                >
                  <LogOut className="h-4.5 w-4.5" />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-border-color bg-light-gray px-4 py-3 text-sm font-bold text-dark-navy"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-brand-green px-4 py-3 text-sm font-bold text-dark-navy"
                >
                  Get Started
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
