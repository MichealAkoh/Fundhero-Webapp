'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ArrowRight, Heart, Share2, Compass, Smartphone, Laptop, Users, TrendingUp, ShieldCheck, HeartHandshake, Bell, Key, Sparkles, UserPlus } from 'lucide-react';
import CardImage from '@/components/ui/CardImage';

export default function Home() {
  const [viewMode, setViewMode] = useState<'desktop' | 'dual' | 'mobile'>('dual');
  
  // Simulated State for the main Hero campaign
  const [heroRaised, setHeroRaised] = useState(4533);
  const heroGoal = 9000;
  const [hasDonatedHero, setHasDonatedHero] = useState(false);

  const handleHeroDonate = () => {
    if (hasDonatedHero) return;
    setHeroRaised(prev => prev + 1);
    setHasDonatedHero(true);
    
    // Dispatch event to update points in Header
    const event = new CustomEvent('update-hero-points', { detail: 50 });
    window.dispatchEvent(event);
  };

  const urgentCampaigns = [
    {
      id: 'cancer-heal',
      category: 'Medical',
      title: 'Hope and Healing for Cancer Patients',
      author: 'Camelia Smith',
      location: 'Manhattan, New York',
      raised: 50000,
      target: 100000,
      timeLeft: '12h left',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600',
    },
    {
      id: 'clean-water',
      category: 'Disaster',
      title: 'Clean Water for All',
      author: 'Pure Water Initiative',
      location: 'Jakarta, Indonesia',
      raised: 7500,
      target: 10000,
      timeLeft: '19h left',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600',
    }
  ];

  const categories = [
    { name: 'Community', icon: '🛣️', count: 12 },
    { name: 'Celebration', icon: '🎉', count: 8 },
    { name: 'Music/Creative', icon: '🎵', count: 15 },
    { name: 'Veterans', icon: '🎖️', count: 9 },
    { name: 'Medical', icon: '🏥', count: 22 },
    { name: 'Disaster', icon: '🌪️', count: 6 },
    { name: 'Education', icon: '📚', count: 14 },
    { name: 'Sports', icon: '⚽', count: 7 },
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      
      {/* Interactive view toggles */}
      <div className="border-b border-border-color bg-white py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-gray">
            <TrendingUp className="h-4 w-4 text-brand-green" />
            <span>Interactive Simulator:</span>
          </div>
          <div className="flex rounded-xl bg-light-gray p-1 border border-border-color">
            <button
              onClick={() => setViewMode('desktop')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                viewMode === 'desktop' ? 'bg-white text-dark-navy shadow-sm' : 'text-slate-gray hover:text-dark-navy'
              }`}
            >
              <Laptop className="h-3.5 w-3.5" />
              <span>Desktop Web</span>
            </button>
            <button
              onClick={() => setViewMode('dual')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                viewMode === 'dual' ? 'bg-white text-dark-navy shadow-sm' : 'text-slate-gray hover:text-dark-navy'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Dual-App View</span>
            </button>
            <button
              onClick={() => setViewMode('mobile')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                viewMode === 'mobile' ? 'bg-white text-dark-navy shadow-sm' : 'text-slate-gray hover:text-dark-navy'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Mobile App</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT SECTION: DESKTOP APP VIEW */}
          {(viewMode === 'desktop' || viewMode === 'dual') && (
            <div className={`${viewMode === 'desktop' ? 'lg:col-span-12' : 'lg:col-span-8'} space-y-12`}>
              
              {/* Premium Redesigned Hero Banner */}
              <div className="relative overflow-hidden rounded-3xl border border-border-color bg-white shadow-premium">
                
                {/* Banner backdrop image */}
                <div className="relative h-[500px] w-full bg-slate-950">
                  <div className="absolute inset-0 z-0">
                    <CardImage
                      src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1600"
                      alt="FundHero Community Background"
                      category="Community"
                    />
                  </div>
                  {/* Gradients to shade image */}
                  <div className="absolute inset-0 bg-gradient-to-r from-dark-navy/95 via-dark-navy/80 to-transparent z-10" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-navy via-transparent to-transparent z-10" />
                  
                  {/* Hero Copy overlay */}
                  <div className="absolute inset-0 flex flex-col items-start justify-center p-8 md:p-12 z-20">
                    <div className="inline-flex items-center gap-2 rounded-full bg-brand-green/20 px-4 py-1.5 text-xs font-black tracking-wider text-brand-green border border-brand-green/30 backdrop-blur-md mb-6 uppercase">
                      <Sparkles className="h-4 w-4" />
                      <span>Every donor is a hero</span>
                    </div>
                    
                    <h1 className="max-w-2xl text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.1] font-sans">
                      Solve problems all <br />
                      <span className="text-brand-green">around the world</span>
                    </h1>
                    
                    <p className="mt-4 max-w-md text-xs md:text-sm font-semibold text-slate-300 leading-relaxed">
                      FundHero is more than a crowdfunding platform. It is a community toolkit built for everyday needs—from paving village roads to celebrating weddings, releasing music albums, and aiding veterans.
                    </p>

                    {/* Action gate links */}
                    <div className="mt-8 flex flex-wrap gap-4">
                      <Link href="/onboarding" className="flex items-center gap-2 rounded-xl bg-brand-green hover:bg-brand-green-hover text-dark-navy px-6 py-3.5 text-xs font-black shadow-lg shadow-brand-green/20">
                        <UserPlus className="h-4.5 w-4.5" />
                        <span>Start Onboarding</span>
                      </Link>
                      <Link href="/login" className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-white px-6 py-3.5 text-xs font-bold backdrop-blur-sm transition-all">
                        <Key className="h-4.5 w-4.5 text-brand-green" />
                        <span>Sign In</span>
                      </Link>
                    </div>
                  </div>

                  {/* Floating Donation Bubble Badges with micro-animations */}
                  <div className="absolute top-20 left-12 animate-float-slow z-20 hidden md:block">
                    <span className="rounded-full bg-brand-green px-3 py-1.5 text-xs font-black text-dark-navy shadow-lg border border-white/25">
                      +$23.42
                    </span>
                  </div>
                  <div className="absolute top-16 right-16 animate-float-medium z-20 hidden md:block">
                    <span className="rounded-full bg-brand-green px-3 py-1.5 text-xs font-black text-dark-navy shadow-lg border border-white/25">
                      +$53.88
                    </span>
                  </div>
                  <div className="absolute bottom-32 right-12 animate-float-fast z-20 hidden md:block">
                    <span className="rounded-full bg-brand-green px-3 py-1.5 text-xs font-black text-dark-navy shadow-lg border border-white/25">
                      +$51.21
                    </span>
                  </div>
                </div>

                {/* Overlay Active Card mirroring Image 1 */}
                <div className="relative -mt-24 mx-auto max-w-xl p-4 md:p-6 z-30">
                  <div className="rounded-2xl border border-border-color bg-white p-6 shadow-xl">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-green text-dark-navy font-black text-lg">
                        MR
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-dark-navy leading-tight">
                          Help us Teach English for Kids on China Countryside
                        </h3>
                        <p className="text-4xs font-bold text-slate-gray mt-0.5">
                          By <span className="text-dark-navy font-bold">Mateus Rodrigues</span> &middot; São Paulo, Brazil
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-xs font-semibold leading-relaxed text-slate-gray">
                      I need about <span className="font-bold text-dark-navy">9,000 signatures</span> to deliver to my mayor in two weeks and get that grant! Check our progress and support if you believe in rural education accessibility.
                    </p>

                    {/* Progress Slider bar */}
                    <div className="mt-5 space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-bold text-dark-navy">
                        <span>Progress: {heroRaised.toLocaleString()} / {heroGoal.toLocaleString()} Supports</span>
                        <span className="text-brand-green-dark">{Math.round((heroRaised / heroGoal) * 100)}%</span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-light-gray overflow-hidden">
                        <div
                          className="h-full bg-brand-green transition-all duration-500 ease-out"
                          style={{ width: `${(heroRaised / heroGoal) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* Interaction Button */}
                    <div className="mt-6 flex items-center justify-between">
                      <div className="flex -space-x-2 overflow-hidden">
                        {[1, 2, 3, 4, 5].map((idx) => (
                          <div key={idx} className="inline-block h-6 w-6 rounded-full border-2 border-white bg-slate-200">
                            <img
                              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=donor${idx}`}
                              alt="donor"
                              className="h-full w-full rounded-full"
                            />
                          </div>
                        ))}
                        <span className="flex h-6 w-8 items-center justify-center rounded-full border-2 border-white bg-light-gray text-4xs font-bold text-dark-navy">
                          +99
                        </span>
                      </div>

                      <button
                        onClick={handleHeroDonate}
                        disabled={hasDonatedHero}
                        className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-extrabold shadow-sm transition-all ${
                          hasDonatedHero
                            ? 'bg-light-gray text-slate-gray cursor-default'
                            : 'bg-brand-green text-dark-navy hover:bg-brand-green-hover'
                        }`}
                      >
                        <Heart className={`h-4 w-4 ${hasDonatedHero ? 'fill-slate-500 text-slate-500' : 'text-dark-navy'}`} />
                        <span>{hasDonatedHero ? 'Signed Campaign' : 'Sign Campaign'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Banner bottom spacer */}
                <div className="h-6" />
              </div>

              {/* Redesigned Dashboard Statistics counters */}
              <div className="grid grid-cols-3 gap-6 rounded-3xl border border-border-color bg-white p-6 shadow-premium text-center">
                <div className="space-y-1 border-r border-border-color">
                  <span className="text-2xl md:text-3xl font-black text-dark-navy">$12.4M</span>
                  <p className="text-4xs font-bold uppercase tracking-wider text-slate-gray">Total Funds Contributed</p>
                </div>
                <div className="space-y-1 border-r border-border-color">
                  <span className="text-2xl md:text-3xl font-black text-dark-navy">1.2M</span>
                  <p className="text-4xs font-bold uppercase tracking-wider text-slate-gray">Active Co-Heroes</p>
                </div>
                <div className="space-y-1">
                  <span className="text-2xl md:text-3xl font-black text-dark-navy">234</span>
                  <p className="text-4xs font-bold uppercase tracking-wider text-slate-gray">Countries Impacted</p>
                </div>
              </div>

              {/* Extended Categories Scroll Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-black text-dark-navy">Explore Everyday Needs</h2>
                  <Link href="/explore" className="text-xs font-bold text-brand-green-dark hover:underline">
                    View All Categories
                  </Link>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                  {categories.map((cat) => (
                    <Link
                      key={cat.name}
                      href={`/explore?category=${cat.name}`}
                      className="flex min-w-[140px] flex-col items-center justify-center rounded-2xl border border-border-color bg-white p-5 text-center shadow-sm shadow-card-hover"
                    >
                      <span className="text-2xl">{cat.icon}</span>
                      <span className="mt-3 text-xs font-bold text-dark-navy">{cat.name}</span>
                      <span className="mt-1 rounded-full bg-light-gray px-2 py-0.5 text-4xs font-black text-slate-gray">
                        {cat.count} Live
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* RIGHT SECTION: SMARTPHONE PWA SIMULATOR VIEW WITH OPTIMIZED CARD IMAGE */}
          {(viewMode === 'mobile' || viewMode === 'dual') && (
            <div className={`${viewMode === 'mobile' ? 'lg:col-span-12' : 'lg:col-span-4'} flex justify-center`}>
              
              {/* Phone shell wrapper */}
              <div className="relative h-[780px] w-[360px] overflow-hidden rounded-[40px] border-[12px] border-dark-navy bg-light-gray shadow-2xl">
                
                {/* Speaker Notch */}
                <div className="absolute top-0 left-1/2 z-40 h-6 w-36 -translate-x-1/2 rounded-b-2xl bg-dark-navy">
                  <div className="absolute top-1 left-1/2 h-1 w-12 -translate-x-1/2 rounded-full bg-zinc-700" />
                </div>
                
                {/* Scrollable Mobile App container */}
                <div className="h-full w-full overflow-y-auto bg-white px-5 pt-7 pb-6 no-scrollbar">
                  
                  {/* iOS Status Bar */}
                  <div className="flex items-center justify-between py-1 text-2xs font-extrabold text-dark-navy">
                    <span>9:41</span>
                    <div className="flex items-center gap-1.5">
                      <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M2 11.5a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5z"/>
                      </svg>
                      <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M15.384 6.115a.485.485 0 0 0-.047-.736A12.444 12.444 0 0 0 8 3 12.44 12.44 0 0 0 .663 5.379a.485.485 0 0 0-.048.736.518.518 0 0 0 .668.05A11.448 11.448 0 0 1 8 4c2.507 0 4.827.802 6.716 2.164.205.148.49.13.668-.049z"/>
                      </svg>
                      <div className="h-2.5 w-5 rounded-sm border border-dark-navy p-0.5 flex items-center">
                        <div className="h-full w-3 bg-dark-navy rounded-2xs" />
                      </div>
                    </div>
                  </div>

                  {/* Header info */}
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 overflow-hidden rounded-full border border-brand-green bg-zinc-200">
                        <img
                          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Camelia"
                          alt="Camelia"
                          className="h-full w-full"
                        />
                      </div>
                      <div>
                        <h4 className="text-2xs font-extrabold text-slate-gray">Hi, Camelia</h4>
                        <div className="flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                          <span className="text-3xs font-extrabold text-dark-navy">Manhattan, New York</span>
                        </div>
                      </div>
                    </div>
                    
                    <button className="relative flex h-8 w-8 items-center justify-center rounded-full bg-light-gray text-dark-navy">
                      <Bell className="h-4 w-4" />
                      <span className="absolute top-1 right-1.5 h-2 w-2 rounded-full bg-brand-green" />
                    </button>
                  </div>

                  {/* Onboarding & Auth gateway links on Mobile Simulator */}
                  <div className="mt-4 grid grid-cols-2 gap-2 bg-light-gray/40 border border-border-color p-2 rounded-2xl">
                    <Link href="/onboarding" className="flex items-center justify-center py-2.5 bg-white text-5xs font-black text-dark-navy rounded-xl border border-border-color">
                      Onboarding
                    </Link>
                    <Link href="/login" className="flex items-center justify-center py-2.5 bg-brand-green text-5xs font-black text-dark-navy rounded-xl">
                      Sign In
                    </Link>
                  </div>

                  {/* Urgent Campaign List with Optimized CardImage fallbacks */}
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-black text-dark-navy font-sans">Urgent Campaigns</h4>
                      <Link href="/explore" className="text-4xs font-bold text-brand-green-dark hover:underline">
                        See All
                      </Link>
                    </div>

                    {/* Featured mobile cards */}
                    {urgentCampaigns.map((camp) => (
                      <div key={camp.id} className="overflow-hidden rounded-2xl border border-border-color bg-white shadow-sm">
                        
                        {/* Optimized CardImage boundary with fallback gradients */}
                        <div className="relative h-28 w-full bg-zinc-100">
                          <CardImage src={camp.image} alt={camp.title} category={camp.category} />
                          <span className="absolute top-2 left-2 rounded-md bg-white/95 backdrop-blur-sm px-2 py-0.5 text-5xs font-black uppercase text-brand-green-dark shadow-sm">
                            {camp.category}
                          </span>
                        </div>

                        <div className="p-3.5 space-y-2">
                          <h5 className="text-xs font-black text-dark-navy leading-tight line-clamp-1">{camp.title}</h5>
                          <div className="flex justify-between text-5xs font-bold text-slate-gray">
                            <span>Raised: ${camp.raised.toLocaleString()}</span>
                            <span>Target: ${camp.target.toLocaleString()}</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-light-gray overflow-hidden">
                            <div
                              className="h-full bg-brand-green"
                              style={{ width: `${(camp.raised / camp.target) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
