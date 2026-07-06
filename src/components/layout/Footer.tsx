'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-border-color bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Navigation Grid */}
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          
          {/* Column 1: Home */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider text-dark-navy uppercase">Home</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/" className="text-sm font-medium text-slate-gray hover:text-brand-green">
                  My favorites
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm font-medium text-slate-gray hover:text-brand-green">
                  Recents
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Explore */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider text-dark-navy uppercase">Explore</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/explore" className="text-sm font-medium text-slate-gray hover:text-brand-green">
                  Lists
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <Link href="/explore" className="text-sm font-medium text-slate-gray hover:text-brand-green">
                  Maps
                </Link>
                <span className="rounded bg-brand-green-light px-1.5 py-0.5 text-3xs font-bold text-brand-green-dark">
                  New
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Campaigns */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider text-dark-navy uppercase">Campaigns</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/explore" className="text-sm font-medium text-slate-gray hover:text-brand-green">
                  Home
                </Link>
              </li>
              <li className="flex items-center justify-between pr-4">
                <Link href="/explore" className="text-sm font-medium text-slate-gray hover:text-brand-green">
                  Campaigns
                </Link>
                <span className="rounded bg-brand-green-light px-1.5 py-0.5 text-3xs font-extrabold text-brand-green-dark">
                  12
                </span>
              </li>
              <li className="flex items-center justify-between pr-4">
                <Link href="/profile" className="text-sm font-medium text-slate-gray hover:text-brand-green">
                  Donations
                </Link>
                <span className="rounded bg-brand-green-light px-1.5 py-0.5 text-3xs font-extrabold text-brand-green-dark">
                  4
                </span>
              </li>
              <li>
                <Link href="/profile" className="text-sm font-medium text-slate-gray hover:text-brand-green">
                  Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Profile */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider text-dark-navy uppercase">Profile</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/profile" className="text-sm font-medium text-slate-gray hover:text-brand-green">
                  Settings
                </Link>
              </li>
              <li className="flex items-center justify-between pr-4">
                <Link href="/profile" className="text-sm font-medium text-slate-gray hover:text-brand-green">
                  Notifications
                </Link>
                <span className="rounded bg-brand-green-light px-1.5 py-0.5 text-3xs font-extrabold text-brand-green-dark">
                  10
                </span>
              </li>
            </ul>
          </div>

          {/* Column 5: Resources */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider text-dark-navy uppercase">Resources</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/" className="text-sm font-medium text-slate-gray hover:text-brand-green">
                  How to use FundHero
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm font-medium text-slate-gray hover:text-brand-green">
                  Docs
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm font-medium text-slate-gray hover:text-brand-green">
                  Legal Terms
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm font-medium text-slate-gray hover:text-brand-green">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm font-medium text-slate-gray hover:text-brand-green">
                  Merch
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Separator line */}
        <div className="h-[1px] w-full bg-border-color my-12" />

        {/* Footer Brand Info and Copyright */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-green/10">
              <svg width="15" height="12" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 3H16M2 9H20M2 15H14" stroke="#7ED321" strokeWidth="3.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-base font-black tracking-tight text-dark-navy">
              FUND<span className="text-brand-green">HERO</span>
            </span>
          </div>
          
          <span className="text-xs font-semibold text-slate-gray">
            © 2077 Mainnet Design. All rights reserved.
          </span>
        </div>

      </div>
    </footer>
  );
}
