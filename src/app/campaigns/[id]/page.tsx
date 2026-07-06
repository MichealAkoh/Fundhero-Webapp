'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Heart, Share2, ShieldCheck, Check, Calendar, Users, Award, MessageSquare, AlertCircle } from 'lucide-react';
import CardImage from '@/components/ui/CardImage';

const campaignsDetailsMap: Record<string, any> = {
  'road-paving': {
    id: 'road-paving',
    category: 'Community',
    title: 'Pave the Rural Highway linking Odo-Otin villages',
    type: 'Group',
    location: 'Odo-Otin, Nigeria',
    raised: 28400,
    target: 50000,
    description: 'The road connecting Odo-Otin to surrounding farm networks has deteriorated into mud, halting agricultural distribution. By paving this 5-mile segment, farmers can transport yams, cassava, and cocoa safely to nearby city markets. This is a collaborative community effort backed by local youth representatives.',
    image: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=1200',
    hosts: [
      { name: 'Mateus Rodrigues', role: 'Lead Coordinator', raised: 12400 },
      { name: 'Camelia Smith', role: 'Publicity Liaison', raised: 8200 },
      { name: 'John Doe', role: 'Treasury Admin', raised: 7800 }
    ],
    milestones: [
      { name: 'Survey and grading the path', pct: 20, done: true, evidence: 'Verified: Topographic Survey PDF uploaded.' },
      { name: 'Paving stones and gravel purchase', pct: 30, done: true, evidence: 'Verified: Materials Invoice #0492 available.' },
      { name: 'Paving main segment', pct: 30, done: false, evidence: 'Pending progress report.' },
      { name: 'Side drainages and lane marks', pct: 20, done: false, evidence: 'Pending final inspections.' }
    ],
    comments: [
      { name: 'Adebayo O.', amount: 50, message: 'We need this road urgently! Keep up the good work.' },
      { name: 'Sarah Connor', amount: 120, message: 'Supporting agricultural resilience. Happy to help.' }
    ]
  },
  'wedding-emma': {
    id: 'wedding-emma',
    category: 'Celebration',
    title: 'Emma & Daniel\'s Honeymoon & Home Fund',
    type: 'Solo',
    location: 'San Jose, California',
    raised: 4200,
    target: 10000,
    description: 'We are starting our life journey together. Since we are moving into a small apartment, we don\'t have space for traditional physical wedding gifts. In place of gifts, we\'ve created this fund to help us support our honeymoon trip and purchase home kitchen appliances.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
    hosts: [{ name: 'Emma Watson', role: 'Bride', raised: 4200 }],
    milestones: [
      { name: 'Flight bookings', pct: 40, done: true, evidence: 'Receipts verified.' },
      { name: 'Apartment items registry payout', pct: 60, done: false, evidence: 'Awaiting wedding day completion.' }
    ],
    comments: [
      { name: 'Aunt Margaret', amount: 200, message: 'Congratulations Emma! So happy for you two.' }
    ]
  },
  'sgt-miller': {
    id: 'sgt-miller',
    category: 'Veterans',
    title: 'Sgt. Abraham Miller\'s Medical Rehabilitation',
    type: 'Nominee',
    location: 'Austin, Texas',
    raised: 12800,
    target: 15000,
    description: 'Sgt. Abraham Miller served honorably and suffered injuries that restrict his mobility. His friends and platoon members launched this fund to purchase a high-tech prosthetic knee rehabilitation device. The device is custom-tailored to help him walk independently.',
    image: 'https://images.unsplash.com/photo-1508847154043-be12a3bc4b1a?auto=format&fit=crop&q=80&w=1200',
    nominee: 'Abraham Miller (Approved)',
    hosts: [
      { name: 'Lt. James Vance', role: 'Campaign Host', raised: 7500 },
      { name: 'Cpl. David Miller', role: 'Family Contact', raised: 5300 }
    ],
    milestones: [
      { name: 'Device order confirmation deposit', pct: 50, done: true, evidence: 'Deposit receipt #VA-092 confirmed.' },
      { name: 'Delivery and physical therapy sessions', pct: 50, done: false, evidence: 'Pending delivery date.' }
    ],
    comments: [
      { name: 'Col. Vance', amount: 500, message: 'Semper Fi Abraham. Wishing you a swift recovery.' }
    ]
  }
};

export default function CampaignDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  const [campaign, setCampaign] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [raised, setRaised] = useState<number>(0);
  const [comments, setComments] = useState<Array<{ name: string; amount: number; message: string }>>([]);
  const [milestones, setMilestones] = useState<any[]>([]);
  const [hosts, setHosts] = useState<any[]>([]);

  const [selectedAmount, setSelectedAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donorName, setDonorName] = useState('');
  const [supportMessage, setSupportMessage] = useState('');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isSubscription, setIsSubscription] = useState(false);

  React.useEffect(() => {
    async function loadCampaignDetails() {
      try {
        setLoading(true);
        const res = await fetch(`/api/campaigns/${id}`);
        const result = await res.json();
        if (result.success) {
          const data = result.data;
          setCampaign(data);
          setRaised(Number(data.raisedAmount));
          setComments(data.comments || []);
          setMilestones(data.milestones || []);
          setHosts(data.hosts || []);
        }
      } catch (err) {
        console.error('Error loading campaign:', err);
      } finally {
        setLoading(false);
      }
    }
    loadCampaignDetails();
  }, [id]);

  const handleDonateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmount = customAmount ? parseFloat(customAmount) : selectedAmount;
    try {
      const res = await fetch(`/api/campaigns/${id}/donate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          donorName,
          amount: finalAmount,
          message: supportMessage,
          isSubscription
        })
      });
      const data = await res.json();
      if (data.success) {
        setRaised(prev => prev + finalAmount);
        setComments(prev => [
          { name: donorName || 'Anonymous Hero', amount: finalAmount, message: supportMessage || 'Supported this cause!' },
          ...prev
        ]);
        setCheckoutOpen(false);
        setSuccess(true);

        // Add points for making a donation (gamification)
        const pointsAwarded = Math.round(finalAmount * 0.5) || 10;
        const event = new CustomEvent('update-hero-points', { detail: pointsAwarded });
        window.dispatchEvent(event);
      } else {
        alert('Failed to process donation: ' + data.error);
      }
    } catch (err) {
      console.error(err);
      alert('Error processing donation.');
    }
  };

  if (loading || !campaign) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-green border-t-transparent" />
      </div>
    );
  }

  const progressPercent = Math.round((raised / campaign.targetGoal) * 100);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      
      {/* Back button */}
      <Link href="/explore" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-gray hover:text-dark-navy mb-8">
        <ArrowLeft className="h-4 w-4" />
        <span>Back to browse</span>
      </Link>

      {/* Grid details */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        
        {/* LEFT COLUMN: STORY & DATA */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* Main Campaign info */}
          <div className="space-y-4">
            <div className="flex gap-2">
              <span className="rounded bg-brand-green-light px-2.5 py-1 text-5xs font-black uppercase tracking-wider text-brand-green-dark">
                {campaign.category}
              </span>
              <span className="rounded bg-dark-navy px-2.5 py-1 text-5xs font-black uppercase tracking-wider text-white">
                {campaign.type} Fundraiser
              </span>
            </div>
            
            <h1 className="text-2xl md:text-4xl font-black text-dark-navy leading-tight">
              {campaign.title}
            </h1>
            
            <div className="flex items-center gap-2 text-xs font-bold text-slate-gray">
              <span className="text-dark-navy">{campaign.location}</span>
              <span>&middot;</span>
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" /> Launched recently
              </span>
            </div>
          </div>

          {/* Banner Image */}
          <div className="relative h-[360px] md:h-[450px] w-full overflow-hidden rounded-3xl border border-border-color bg-zinc-100">
            <CardImage src={campaign.image} alt={campaign.title} category={campaign.category} />
          </div>

          {/* Detailed Story */}
          <div className="space-y-4">
            <h2 className="text-lg font-black text-dark-navy">Campaign Story</h2>
            <p className="text-sm font-semibold leading-relaxed text-slate-gray">
              {campaign.description}
            </p>
          </div>

          {/* Group Team Leaderboard if type Group */}
          {campaign.type === 'Group' && (
            <div className="space-y-4 rounded-3xl border border-border-color bg-white p-6 shadow-sm">
              <h2 className="text-base font-black text-dark-navy flex items-center gap-1.5">
                <Users className="h-5 w-5 text-indigo-600" />
                Co-Heroes Squad Payout Share
              </h2>
              
              <div className="space-y-3">
                {hosts.map((host: any, idx: number) => (
                  <div key={idx} className="flex items-center justify-between border-b border-border-color/50 pb-2.5 last:border-b-0 last:pb-0">
                    <div className="flex items-center gap-3">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                        {host.name ? host.name[0] : 'U'}
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-dark-navy">{host.name || host.userEmail}</h4>
                        <p className="text-4xs font-bold text-slate-gray">{host.role || 'Co-Host'}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-black text-dark-navy">${host.raisedAmount ? host.raisedAmount.toLocaleString() : '0'}</span>
                      <p className="text-4xs font-bold text-slate-gray">raised individually</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Nominee Warning */}
          {campaign.nominee && (
            <div className="flex items-start gap-3 rounded-2xl bg-amber-50 border border-amber-200/50 p-4 text-xs text-amber-800">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <div>
                <span className="font-extrabold">Beneficiary Nominee Escrow Safeguard:</span> Funds raised are held in a decentralized vault on behalf of <span className="font-black underline">{campaign.nominee}</span>. Only the nominee can unlock and withdraw.
              </div>
            </div>
          )}

          {/* Escrow Roadmap Checklists */}
          <div className="space-y-4 rounded-3xl border border-border-color bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-dark-navy flex items-center gap-1.5">
                <ShieldCheck className="h-5 w-5 text-brand-green-dark" />
                Escrow Payout Roadmap
              </h2>
              <span className="rounded bg-brand-green-light px-2 py-0.5 text-4xs font-black text-brand-green-dark">
                Safe Escrow Active
              </span>
            </div>

            <div className="space-y-4 pt-2">
              {milestones.map((stone: any, idx: number) => (
                <div key={idx} className="flex gap-3 items-start">
                  <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-4xs font-black transition-all ${
                    stone.completed 
                      ? 'bg-brand-green text-dark-navy border-brand-green' 
                      : 'bg-white text-slate-gray border-border-color'
                  }`}>
                    {stone.completed ? <Check className="h-3 w-3 stroke-[3]" /> : idx + 1}
                  </div>
                  <div>
                    <h4 className={`text-xs font-bold ${stone.completed ? 'text-dark-navy line-through' : 'text-slate-gray'}`}>
                      {stone.stepName} <span className="text-4xs font-black text-slate-gray">({stone.percentAllocation}%)</span>
                    </h4>
                    <p className="text-4xs font-semibold text-slate-gray mt-0.5">
                      {stone.evidenceUrl}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Words of Support Feed */}
          <div className="space-y-4">
            <h2 className="text-lg font-black text-dark-navy flex items-center gap-1.5">
              <MessageSquare className="h-5 w-5 text-slate-gray" />
              Words of Support ({comments.length})
            </h2>

            <div className="space-y-3.5">
              {comments.map((comment: any, idx: number) => (
                <div key={idx} className="rounded-2xl border border-border-color bg-white p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-extrabold text-dark-navy">
                    <span>{comment.name}</span>
                    <span className="rounded bg-brand-green-light px-2 py-0.5 text-5xs font-black text-brand-green-dark">
                      Donated ${comment.amount}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-gray leading-relaxed">
                    {comment.message}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: DONATION WIDGET CARD */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            
            {/* Main Widget */}
            <div className="rounded-3xl border border-border-color bg-white p-6 shadow-premium">
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-3xl font-black text-dark-navy">${raised.toLocaleString()}</span>
                  <p className="text-xs font-bold text-slate-gray">
                    raised of <span className="text-dark-navy font-extrabold">${Number(campaign.targetGoal || 0).toLocaleString()}</span> goal
                  </p>
                </div>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="h-2.5 w-full rounded-full bg-light-gray overflow-hidden">
                    <div
                      className="h-full bg-brand-green transition-all duration-500 ease-out"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-4xs font-bold text-slate-gray">
                    <span>{progressPercent}% target reached</span>
                    <span>{comments.length} donations</span>
                  </div>
                </div>

                <div className="h-[1px] w-full bg-border-color my-4" />

                {/* Main CTA trigger */}
                <button
                  onClick={() => setCheckoutOpen(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-green py-4 text-sm font-black text-dark-navy hover:bg-brand-green-hover shadow-md shadow-brand-green/20"
                >
                  <Heart className="h-5 w-5 fill-dark-navy stroke-[1.5]" />
                  <span>Donate to this Campaign</span>
                </button>

                <button className="flex w-full items-center justify-center gap-2 rounded-2xl border border-border-color bg-white py-3.5 text-xs font-bold text-slate-gray hover:bg-light-gray">
                  <Share2 className="h-4 w-4" />
                  <span>Share Campaign</span>
                </button>
              </div>
            </div>

            {/* Standout feature visual info */}
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/30 p-4 space-y-2">
              <span className="text-4xs font-black text-indigo-700 uppercase tracking-widest">Co-Hero Program</span>
              <p className="text-5xs font-semibold leading-relaxed text-indigo-800">
                Did someone invite you? Support this campaign to earn bonus **Hero Points** and badge achievements, showcased directly in your global donor dashboard profile.
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* Checkout Sliding Dialog Modal */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-navy/60 backdrop-blur-sm animate-fade-in">
          <div className="max-w-md w-full bg-white p-6 rounded-3xl border border-border-color space-y-6 m-4">
            
            <div className="flex justify-between items-center border-b border-border-color pb-3">
              <h3 className="text-base font-black text-dark-navy">Confirm Donation Support</h3>
              <button onClick={() => setCheckoutOpen(false)} className="text-xs font-bold text-slate-gray hover:text-dark-navy">
                Cancel
              </button>
            </div>

            <form onSubmit={handleDonateSubmit} className="space-y-4">
              
              {/* Select amount pills */}
              <div className="space-y-1.5">
                <label className="text-5xs font-black text-dark-navy uppercase">Select Support Amount</label>
                <div className="grid grid-cols-4 gap-2">
                  {[10, 25, 50, 100].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => { setSelectedAmount(amt); setCustomAmount(''); }}
                      className={`h-10 rounded-xl text-xs font-black transition-all ${
                        selectedAmount === amt && !customAmount
                          ? 'bg-brand-green text-dark-navy border border-brand-green'
                          : 'bg-light-gray text-dark-navy hover:bg-slate-200'
                      }`}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom amount */}
              <div className="flex flex-col gap-1.5">
                <label className="text-5xs font-black text-dark-navy uppercase">Or Custom Amount ($ USD)</label>
                <input
                  type="number"
                  placeholder="Enter other amount"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="h-10 rounded-xl border border-border-color bg-light-gray px-3 text-xs text-dark-navy outline-none"
                />
              </div>

              {/* Donor Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-5xs font-black text-dark-navy uppercase">Your Name (Optional)</label>
                <input
                  type="text"
                  placeholder="Anonymous Hero"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="h-10 rounded-xl border border-border-color bg-light-gray px-3 text-xs text-dark-navy outline-none"
                />
              </div>

              {/* Words of Support */}
              <div className="flex flex-col gap-1.5">
                <label className="text-5xs font-black text-dark-navy uppercase">Words of Support (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. You can do this! Good luck!"
                  value={supportMessage}
                  onChange={(e) => setSupportMessage(e.target.value)}
                  className="h-10 rounded-xl border border-border-color bg-light-gray px-3 text-xs text-dark-navy outline-none"
                />
              </div>

              {/* Checkboxes: subscription giving */}
              <div className="space-y-2 pt-2">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isSubscription}
                    onChange={(e) => setIsSubscription(e.target.checked)}
                    className="h-4 w-4 rounded border-border-color text-brand-green focus:ring-brand-green"
                  />
                  <span className="text-4xs font-bold text-slate-gray">
                    Make this a recurring monthly micro-donation ($1, $3, or $5/month)
                  </span>
                </label>
              </div>

              {/* Checkout Button CTA */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-1.5 rounded-2xl bg-brand-green py-3.5 text-xs font-black text-dark-navy hover:bg-brand-green-hover"
              >
                <span>Complete Mock Payment</span>
                <Heart className="h-4 w-4 fill-dark-navy stroke-none" />
              </button>

            </form>
          </div>
        </div>
      )}

      {/* Success Confirmation Modal */}
      {success && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-navy/60 backdrop-blur-sm animate-fade-in">
          <div className="max-w-sm w-full bg-white p-6 rounded-3xl border border-border-color text-center space-y-5 m-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-green text-dark-navy">
              <Award className="h-6 w-6" />
            </div>
            
            <div className="space-y-1.5">
              <h3 className="text-lg font-black text-dark-navy">Donation Complete!</h3>
              <p className="text-xs font-semibold text-slate-gray">
                Thank you! You are a registered hero donor. You have been awarded <span className="text-brand-green-dark font-black">HP points</span> on your profile.
              </p>
            </div>

            <button
              onClick={() => { setSuccess(false); setDonorName(''); setSupportMessage(''); }}
              className="w-full rounded-xl bg-dark-navy py-3 text-xs font-extrabold text-white hover:bg-slate-800"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
