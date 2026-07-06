'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, ShieldCheck, Heart, Sparkles, Mail, Lock, ArrowLeft } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    
    // Simulate API Auth Request
    setTimeout(() => {
      setLoading(false);
      localStorage.setItem('fundhero_name', 'Marcus Dutra');
      localStorage.setItem('fundhero_logged_in', 'true');
      window.dispatchEvent(new Event('fundhero-auth-change'));
      // Redirect to onboarding on first login simulation
      router.push('/onboarding');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row font-sans">
      
      {/* LEFT PANEL: Ambient Copywriting & Brand Stats (Hidden on Mobile) */}
      <div className="relative hidden lg:flex lg:w-1/2 bg-dark-navy p-16 flex-col justify-between overflow-hidden">
        
        {/* Decorative dynamic ambient glow */}
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-brand-green/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-500/10 rounded-full blur-[100px]" />

        {/* Header logo/back link */}
        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors text-xs font-bold">
            <ArrowLeft className="h-4 w-4 text-brand-green" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Brand Core Value Copy */}
        <div className="relative z-10 my-auto max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-green/20 px-3.5 py-1 text-5xs font-black tracking-widest text-brand-green border border-brand-green/30 uppercase">
            <Sparkles className="h-3 w-3" />
            <span>FundHero Auth Gateway</span>
          </div>
          
          <h1 className="text-4xl xl:text-5xl font-black text-white leading-tight">
            Empower causes <br />
            that matter to <span className="text-brand-green">you.</span>
          </h1>
          
          <p className="text-sm font-semibold text-slate-300 leading-relaxed">
            Access your secure wallet, claim campaigns created on your behalf, manage milestone escrow releases, or support your favorite squads.
          </p>

          {/* Testimonial / feature preview card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green text-dark-navy font-bold">
                JD
              </div>
              <div>
                <h4 className="text-xs font-black text-white">John Davis</h4>
                <p className="text-5xs font-bold text-slate-400">On Behalf of Veteran Allies Organization</p>
              </div>
            </div>
            <p className="text-xs font-semibold text-slate-300 leading-relaxed italic">
              "Being able to raise funds as a team for our veterans, and withdraw directly to our group escrow wallet made this the most transparent app we have ever used."
            </p>
          </motion.div>
        </div>

        {/* Trust Badging Footer */}
        <div className="relative z-10 flex items-center gap-6 text-4xs font-black text-slate-400 uppercase tracking-widest border-t border-white/10 pt-8">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-4.5 w-4.5 text-brand-green" />
            <span>Escrow Guaranteed</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Heart className="h-4.5 w-4.5 text-brand-green" />
            <span>Community Driven</span>
          </div>
        </div>

      </div>

      {/* RIGHT PANEL: Auth Card Form */}
      <div className="flex-1 flex flex-col justify-center px-6 md:px-16 py-12 lg:px-24 bg-background">
        
        {/* Small header for mobile only */}
        <div className="flex lg:hidden items-center justify-between mb-10">
          <Link href="/" className="flex items-center gap-2 text-dark-navy font-black text-sm">
            <span className="text-brand-green text-xl font-black">⚡</span>
            <span>FundHero</span>
          </Link>
          <Link href="/" className="inline-flex items-center gap-1 text-slate-gray font-bold text-2xs hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
        </div>

        <div className="mx-auto w-full max-w-md space-y-8">
          
          {/* Headline block */}
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-black text-dark-navy tracking-tight">
              Welcome back, Hero
            </h2>
            <p className="text-xs font-semibold text-slate-gray">
              Don't have an account?{' '}
              <Link href="/signup" className="font-extrabold text-brand-green-dark hover:underline">
                Sign up for free
              </Link>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            
            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 p-3.5 text-2xs font-bold text-red-700">
                {error}
              </div>
            )}

            {/* Email Input */}
            <div className="space-y-1.5">
              <label className="text-3xs font-extrabold text-dark-navy uppercase tracking-wider block">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-slate-gray" />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 w-full rounded-xl border border-border-color bg-white pl-12 pr-4 text-xs font-semibold outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green transition-all"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-3xs font-extrabold text-dark-navy uppercase tracking-wider block">
                  Password
                </label>
                <a href="#" className="text-3xs font-extrabold text-slate-gray hover:underline">
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-slate-gray" />
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 w-full rounded-xl border border-border-color bg-white pl-12 pr-4 text-xs font-semibold outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green transition-all"
                />
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center">
              <input
                id="remember-me"
                type="checkbox"
                className="h-4 w-4 rounded border-border-color text-brand-green focus:ring-brand-green"
              />
              <label htmlFor="remember-me" className="ml-2 text-2xs font-semibold text-slate-gray">
                Keep me signed in on this device
              </label>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={loading}
              className="btn-hero btn-hero-primary h-12 w-full mt-2 font-black text-xs relative overflow-hidden shadow-lg shadow-brand-green/20"
            >
              {loading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-dark-navy border-t-transparent" />
              ) : (
                <span className="flex items-center gap-1.5 justify-center">
                  <span>Sign In</span>
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </button>
          </form>

          {/* Social Logins */}
          <div className="space-y-4 pt-4 border-t border-border-color">
            <div className="relative flex justify-center text-4xs font-bold uppercase tracking-widest text-slate-gray">
              <span className="bg-background px-3 z-10">Or continue with</span>
              <div className="absolute top-1/2 left-0 right-0 h-px bg-border-color" />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <button 
                type="button" 
                onClick={() => {
                  localStorage.setItem('fundhero_logged_in', 'true');
                  window.dispatchEvent(new Event('fundhero-auth-change'));
                  router.push('/onboarding');
                }}
                className="flex items-center justify-center h-11 rounded-xl border border-border-color bg-white hover:bg-light-gray transition-colors text-2xs font-extrabold text-dark-navy"
              >
                Google
              </button>
              <button 
                type="button" 
                onClick={() => {
                  localStorage.setItem('fundhero_logged_in', 'true');
                  window.dispatchEvent(new Event('fundhero-auth-change'));
                  router.push('/onboarding');
                }}
                className="flex items-center justify-center h-11 rounded-xl border border-border-color bg-white hover:bg-light-gray transition-colors text-2xs font-extrabold text-dark-navy"
              >
                Apple
              </button>
              <button 
                type="button" 
                onClick={() => {
                  localStorage.setItem('fundhero_logged_in', 'true');
                  window.dispatchEvent(new Event('fundhero-auth-change'));
                  router.push('/onboarding');
                }}
                className="flex items-center justify-center h-11 rounded-xl border border-border-color bg-white hover:bg-light-gray transition-colors text-2xs font-extrabold text-dark-navy"
              >
                GitHub
              </button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
