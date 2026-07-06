'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, MapPin, Users, CheckCircle, ArrowRight, Info } from 'lucide-react';
import CardImage from '@/components/ui/CardImage';

const categoryList = [
  { name: 'All Needs', value: 'all' },
  { name: 'Community', value: 'Community' },
  { name: 'Celebration', value: 'Celebration' },
  { name: 'Music/Creative', value: 'Music/Creative' },
  { name: 'Veterans', value: 'Veterans' },
  { name: 'Medical', value: 'Medical' },
  { name: 'Disaster', value: 'Disaster' },
  { name: 'Education', value: 'Education' },
  { name: 'Sports', value: 'Sports' },
  { name: 'Charity', value: 'Charity' },
  { name: 'Startups', value: 'Startups' },
  { name: 'Animals', value: 'Animals' },
  { name: 'Group Projects', value: 'Group Projects' },
  { name: 'Family Support', value: 'Family Support' },
  { name: 'Environmental', value: 'Environmental' },
];

function ExploreContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const showMyCampaigns = searchParams.get('my-campaigns') === 'true';

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortOrder, setSortOrder] = useState('trending');

  const [campaignsList, setCampaignsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (searchParams.get('category')) {
      setActiveCategory(searchParams.get('category') || 'all');
    }
  }, [searchParams]);

  useEffect(() => {
    async function loadCampaigns() {
      try {
        setLoading(true);
        const queryParams = new URLSearchParams({
          category: activeCategory,
          search: searchQuery,
          type: filterType
        });
        const res = await fetch(`/api/campaigns?${queryParams.toString()}`);
        const result = await res.json();
        if (result.success) {
          setCampaignsList(result.data);
        }
      } catch (err) {
        console.error('Error fetching campaigns:', err);
      } finally {
        setLoading(false);
      }
    }
    loadCampaigns();
  }, [activeCategory, searchQuery, filterType]);

  const filteredCampaigns = campaignsList;

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      
      {/* Header and intro */}
      <div className="space-y-4 text-center md:text-left">
        <h1 className="text-3xl font-black text-dark-navy">
          {showMyCampaigns ? 'Manage My Campaigns' : 'Explore Fundraising Campaigns'}
        </h1>
        <p className="text-sm font-semibold text-slate-gray max-w-xl">
          {showMyCampaigns 
            ? 'Track contributions, configure milestone payouts, or withdraw funds directly from your campaigns.' 
            : 'Find and support causes all around the globe. From local road pavement to creative vinyl albums and wedding registries.'}
        </p>
      </div>

      {/* Control panel: search, filters, sorting */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
        {/* Search */}
        <div className="relative md:col-span-6">
          <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-gray" />
          <input
            type="text"
            placeholder="Search campaigns, causes, or locations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-12 w-full rounded-2xl border border-border-color bg-white pl-11 pr-4 text-sm outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green"
          />
        </div>

        {/* Filter type */}
        <div className="md:col-span-3">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="h-12 w-full rounded-2xl border border-border-color bg-white px-4 text-sm font-bold text-dark-navy outline-none focus:border-brand-green"
          >
            <option value="all">All Campaign Types</option>
            <option value="solo">Solo Fundraisers</option>
            <option value="group">Group / Squad</option>
            <option value="nominee">On Behalf of Hero</option>
          </select>
        </div>

        {/* Sorting */}
        <div className="md:col-span-3">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="h-12 w-full rounded-2xl border border-border-color bg-white px-4 text-sm font-bold text-dark-navy outline-none focus:border-brand-green"
          >
            <option value="trending">Trending First</option>
            <option value="newest">Newest Campaigns</option>
            <option value="closing">Closing Soon</option>
          </select>
        </div>
      </div>

      {/* Categories Horizontal Scrolling tabs */}
      <div className="mt-8 overflow-x-auto pb-2 no-scrollbar">
        <div className="flex gap-2.5">
          {categoryList.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`h-10 rounded-xl px-5 text-xs font-bold transition-all whitespace-nowrap border ${
                activeCategory === cat.value
                  ? 'bg-brand-green text-dark-navy border-brand-green'
                  : 'bg-white text-slate-gray border-border-color hover:border-slate-300'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Standout feature alert block */}
      <div className="mt-8 flex items-start gap-3 rounded-2xl bg-brand-green-light border border-brand-green/20 p-4 text-xs text-brand-green-dark">
        <Info className="h-4 w-4 shrink-0 mt-0.5" />
        <div>
          <span className="font-extrabold">Escrow Milestone Payout Protection enabled:</span> These campaigns utilize milestone roadmaps. Funds are released in tranches as progress is verified, securing transparency for every hero donor.
        </div>
      </div>

      {/* Campaigns Grid */}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredCampaigns.map((camp) => {
          const progressPercent = Math.round((Number(camp.raisedAmount || 0) / Number(camp.targetGoal || 1)) * 100);
          return (
            <div
              key={camp.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border-color bg-white shadow-premium shadow-card-hover"
            >
              {/* Header Cover Image */}
              <div className="relative h-48 w-full bg-slate-100">
                <CardImage
                  src={camp.image}
                  alt={camp.title}
                  category={camp.category}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Category & Type badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="rounded-lg bg-white/95 px-2.5 py-1 text-5xs font-black uppercase tracking-wider text-brand-green-dark shadow-sm">
                    {camp.category}
                  </span>
                  <span className={`rounded-lg px-2.5 py-1 text-5xs font-black uppercase tracking-wider text-white shadow-sm ${
                    camp.type === 'Group' ? 'bg-indigo-600' : camp.type === 'Nominee' ? 'bg-amber-600' : 'bg-dark-navy'
                  }`}>
                    {camp.type}
                  </span>
                </div>
              </div>

              {/* Body Content */}
              <div className="flex flex-1 flex-col p-6 space-y-4">
                <div className="space-y-1.5">
                  <h3 className="text-base font-black text-dark-navy line-clamp-1 group-hover:text-brand-green-dark">
                    {camp.title}
                  </h3>
                  
                  {/* Metadata Row */}
                  <div className="flex flex-wrap items-center gap-3 text-4xs font-bold text-slate-gray">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {camp.location}
                    </span>
                    {camp.type === 'Group' && (
                      <span className="flex items-center gap-1 text-indigo-600">
                        <Users className="h-3 w-3" />
                        {camp.hostsCount} Hosts
                      </span>
                    )}
                    {camp.nominee && (
                      <span className="flex items-center gap-1 text-amber-600">
                        <CheckCircle className="h-3 w-3" />
                        Behalf of Hero
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs font-semibold leading-relaxed text-slate-gray line-clamp-3">
                  {camp.description}
                </p>

                {/* Progress bar info */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-xs font-extrabold text-dark-navy">
                    <span>${Number(camp.raisedAmount || 0).toLocaleString()} raised</span>
                    <span className="text-slate-gray">of ${Number(camp.targetGoal || 0).toLocaleString()}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-light-gray overflow-hidden">
                    <div
                      className="h-full bg-brand-green"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-5xs font-bold text-slate-gray">
                    <span>{progressPercent}% raised</span>
                    <span>Roadmap: {camp.milestones}</span>
                  </div>
                </div>

                {/* Nominee Warning / Info */}
                {camp.nominee && (
                  <div className="rounded-lg bg-amber-50 border border-amber-200/50 p-2.5 text-4xs font-bold text-amber-800 leading-tight">
                    Nominee: {camp.nominee}. Funds held in secure escrow vault pending claim.
                  </div>
                )}

                {/* Button Action */}
                <div className="pt-4 mt-auto">
                  <Link
                    href={`/campaigns/${camp.id}`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-light-gray py-3 text-xs font-bold text-dark-navy transition-all hover:bg-brand-green hover:text-dark-navy"
                  >
                    <span>View Campaign details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredCampaigns.length === 0 && (
        <div className="mt-16 text-center py-20 bg-white rounded-3xl border border-border-color">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-light-gray text-slate-gray">
            <Search className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-dark-navy">No campaigns found</h3>
          <p className="mt-2 text-xs text-slate-gray">
            Try adjusting your category filter, sorting, or search query.
          </p>
        </div>
      )}

    </div>
  );
}

export default function Explore() {
  return (
    <Suspense fallback={
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-green border-t-transparent" />
      </div>
    }>
      <ExploreContent />
    </Suspense>
  );
}
