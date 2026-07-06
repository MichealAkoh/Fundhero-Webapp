'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Wallet, ShieldCheck, ArrowUpRight, CheckCircle, Clock, Bell, Settings, FileText, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function ProfileDashboard() {
  const [activeTab, setActiveTab] = useState<'wallet' | 'nominee' | 'campaigns' | 'notifications'>('wallet');

  // Dynamic user data states
  const [profileName, setProfileName] = useState('Marcus Dutra');
  const [profilePersona, setProfilePersona] = useState('donor');
  const [profileCategories, setProfileCategories] = useState<string[]>(['Community', 'Veterans']);

  React.useEffect(() => {
    const savedName = localStorage.getItem('fundhero_name');
    const savedPersona = localStorage.getItem('fundhero_persona');
    const savedCats = localStorage.getItem('fundhero_categories');
    
    if (savedName) setProfileName(savedName);
    if (savedPersona) setProfilePersona(savedPersona);
    if (savedCats) {
      try {
        setProfileCategories(JSON.parse(savedCats));
      } catch (e) {
        console.error('Error parsing categories:', e);
      }
    }
  }, []);

  // Wallet State
  const [walletBalance, setWalletBalance] = useState(28400);
  const [withdrawModal, setWithdrawModal] = useState(false);
  const [withdrawalAmount, setWithdrawalAmount] = useState('');
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);
  const [transactions, setTransactions] = useState([
    { id: 'tx-01', date: 'June 01, 22:15', desc: 'Campaign Release (Pave Rural Highway)', type: 'credit', amt: 12400 },
    { id: 'tx-02', date: 'May 28, 14:30', desc: 'Campaign Release (English for Kids)', type: 'credit', amt: 16000 },
    { id: 'tx-03', date: 'May 25, 09:12', desc: 'Bank Wire Withdrawal (Completed)', type: 'debit', amt: 8000 }
  ]);

  // Nominee Claims state (Standout Behalf Of feature)
  const [claims, setClaims] = useState([
    {
      id: 'claim-01',
      campaignTitle: 'Sgt. Abraham Miller\'s Medical Rehabilitation',
      creator: 'Lt. James Vance (Platoon Leader)',
      escrowLockedAmt: 12800,
      claimed: false,
    }
  ]);

  const handleWithdrawSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(withdrawalAmount);
    if (isNaN(amt) || amt <= 0 || amt > walletBalance) return;

    try {
      const res = await fetch('/api/payouts/withdraw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: amt, userId: 'marcus-dutra' })
      });
      const data = await res.json();
      if (data.success) {
        setWalletBalance(prev => prev - amt);
        setTransactions(prev => [
          { id: data.data.id || `tx-${Date.now()}`, date: 'Just now', desc: 'Bank Wire Payout (Requested)', type: 'debit', amt },
          ...prev
        ]);
        setWithdrawModal(false);
        setWithdrawSuccess(true);
      } else {
        alert('Failed to process withdrawal: ' + data.error);
      }
    } catch (err) {
      console.error(err);
      alert('Error requesting payout.');
    }
  };

  const handleClaimApprove = async (claimId: string, amount: number) => {
    try {
      const res = await fetch(`/api/campaigns/sgt-miller/claim`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nomineeId: 'marcus-dutra' })
      });
      const data = await res.json();
      if (data.success) {
        setClaims(claims.map(c => c.id === claimId ? { ...c, claimed: true } : c));
        setWalletBalance(prev => prev + amount);
        setTransactions(prev => [
          { id: `tx-${Date.now()}`, date: 'Just now', desc: 'Claim Approved & Released (Sgt. Miller Rehab)', type: 'credit', amt: amount },
          ...prev
        ]);
      } else {
        alert('Failed to claim nomination: ' + data.error);
      }
    } catch (err) {
      console.error(err);
      alert('Error approving claim.');
    }
  };

  const activeCampaigns = [
    { id: 'road-paving', title: 'Pave the Rural Highway linking Odo-Otin villages', category: 'Community', status: 'Active', target: 50000, raised: 28400 },
    { id: 'cats-shelter', title: 'Safe Haven Cats & Dogs Clinic Upgrades', category: 'Animals', status: 'Drafting', target: 25000, raised: 0 }
  ];

  const notifications = [
    { id: 'not-01', time: '14 mins ago', text: 'Adebayo O. donated $50 to "Pave the Rural Highway"', category: 'donation' },
    { id: 'not-02', time: '1 hour ago', text: 'Camelia Smith approved you as co-host on "Pave the Rural Highway"', category: 'squad' },
    { id: 'not-03', time: '1 day ago', text: 'Milestone 2 grading verification proof was approved by Escrow Validator', category: 'escrow' }
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      
      {/* Profile Header Card */}
      <div className="rounded-3xl border border-border-color bg-white p-6 md:p-8 shadow-premium">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left md:justify-between">
          
          <div className="flex flex-col items-center gap-5 md:flex-row">
            {/* Avatar */}
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-green text-dark-navy text-3xl font-black border-2 border-white shadow-md uppercase">
                {profileName ? profileName[0] : 'M'}
              </div>
              <span className="absolute bottom-0 right-0 h-5 w-5 rounded-full border-4 border-white bg-green-500" />
            </div>

            {/* Profile Info */}
            <div className="space-y-1">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <h1 className="text-xl font-black text-dark-navy">{profileName}</h1>
                <span className="rounded bg-brand-green-light px-2 py-0.5 text-5xs font-black text-brand-green-dark">
                  Verified Hero
                </span>
              </div>
              <p className="text-4xs font-bold text-slate-gray">Active Contributor &middot; Level 8 Champion</p>
              
              {/* Badges */}
              <div className="flex flex-wrap gap-2 pt-2 justify-center md:justify-start">
                {/* Persona Badge */}
                {profilePersona === 'donor' && (
                  <span className="inline-flex items-center gap-1 rounded bg-brand-green-light border border-brand-green/20 px-2 py-0.5 text-5xs font-black text-brand-green-dark">
                    <Award className="h-3 w-3" /> Donor Hero
                  </span>
                )}
                {profilePersona === 'leader' && (
                  <span className="inline-flex items-center gap-1 rounded bg-indigo-50 border border-indigo-200 px-2 py-0.5 text-5xs font-black text-indigo-700">
                    <Award className="h-3 w-3" /> Squad Leader
                  </span>
                )}
                {profilePersona === 'ally' && (
                  <span className="inline-flex items-center gap-1 rounded bg-amber-50 border border-amber-200 px-2 py-0.5 text-5xs font-black text-amber-700">
                    <Award className="h-3 w-3" /> Trust Ally
                  </span>
                )}

                {/* Category Interests Badges */}
                {profileCategories.map((cat, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1 rounded bg-slate-100 border border-border-color px-2 py-0.5 text-5xs font-black text-slate-gray">
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-color text-slate-gray hover:bg-light-gray">
              <Settings className="h-5 w-5" />
            </button>
            <button className="flex h-11 items-center gap-2 rounded-xl bg-brand-green px-5 text-xs font-black text-dark-navy hover:bg-brand-green-hover">
              <FileText className="h-4 w-4" />
              <span>Edit Profile</span>
            </button>
          </div>

        </div>
      </div>

      {/* Tabs Layout navigation */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        
        {/* TAB CONTROLS */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
          {[
            { id: 'wallet', name: 'Wallet & Withdrawals', icon: Wallet },
            { id: 'nominee', name: 'Nominee Claims', icon: ShieldCheck, count: claims.filter(c => !c.claimed).length },
            { id: 'campaigns', name: 'My Campaigns', icon: FileText },
            { id: 'notifications', name: 'Notifications Feed', icon: Bell, count: notifications.length }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center justify-between gap-3 min-w-[180px] lg:w-full rounded-2xl p-4 text-xs font-bold transition-all border text-left ${
                activeTab === tab.id
                  ? 'bg-dark-navy text-white border-dark-navy shadow-sm'
                  : 'bg-white text-slate-gray border-border-color hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <tab.icon className={`h-4.5 w-4.5 ${activeTab === tab.id ? 'text-brand-green' : 'text-slate-gray'}`} />
                <span>{tab.name}</span>
              </div>
              {tab.count !== undefined && tab.count > 0 && (
                <span className={`rounded-full px-2 py-0.5 text-5xs font-black ${
                  activeTab === tab.id ? 'bg-brand-green text-dark-navy' : 'bg-red-100 text-red-700'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* TAB CONTENT PANELS */}
        <div className="lg:col-span-9 bg-white border border-border-color p-6 md:p-8 rounded-3xl shadow-premium">
          
          {/* TAB 1: WALLET & PAYOUTS */}
          {activeTab === 'wallet' && (
            <div className="space-y-8 animate-fade-in-up">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between bg-light-gray/40 border border-border-color/50 p-6 rounded-2xl">
                <div className="space-y-1.5">
                  <span className="text-4xs font-black text-slate-gray uppercase tracking-wider">AVAILABLE LEDGER BALANCE</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-dark-navy">${walletBalance.toLocaleString()}</span>
                    <span className="text-xs font-bold text-slate-gray">USD</span>
                  </div>
                </div>
                
                <button
                  onClick={() => setWithdrawModal(true)}
                  disabled={walletBalance <= 0}
                  className="flex items-center justify-center gap-2 rounded-xl bg-brand-green px-6 py-4 text-xs font-black text-dark-navy hover:bg-brand-green-hover disabled:bg-light-gray disabled:text-slate-gray"
                >
                  <Wallet className="h-4.5 w-4.5" />
                  <span>Withdraw Balance</span>
                </button>
              </div>

              {/* Transactions list */}
              <div className="space-y-4">
                <h3 className="text-sm font-black text-dark-navy uppercase tracking-wider">Transaction Ledger History</h3>
                <div className="space-y-3.5">
                  {transactions.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between border-b border-border-color/40 pb-3 last:border-0 last:pb-0">
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-dark-navy">{tx.desc}</h4>
                        <p className="text-4xs font-semibold text-slate-gray">{tx.date}</p>
                      </div>
                      <div className="text-right">
                        <span className={`text-xs font-extrabold ${tx.type === 'credit' ? 'text-green-600' : 'text-dark-navy'}`}>
                          {tx.type === 'credit' ? '+' : '-'}${tx.amt.toLocaleString()}
                        </span>
                        <p className="text-4xs font-bold text-slate-gray uppercase">{tx.id}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: NOMINEE CLAIMS */}
          {activeTab === 'nominee' && (
            <div className="space-y-6 animate-fade-in-up">
              <div className="space-y-1">
                <h3 className="text-sm font-black text-dark-navy uppercase tracking-wider">Behalf-Of Nominations Portal</h3>
                <p className="text-xs font-semibold text-slate-gray">
                  These campaigns were set up by other members of the community on your behalf. Review and approve to connect your payout details.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                {claims.map((claim) => (
                  <div key={claim.id} className="rounded-2xl border border-border-color p-5 bg-light-gray/25 flex flex-col md:flex-row md:items-center justify-between gap-5">
                    <div className="space-y-1">
                      <h4 className="text-xs font-black text-dark-navy leading-tight">{claim.campaignTitle}</h4>
                      <p className="text-4xs font-bold text-slate-gray">Initiated by {claim.creator}</p>
                      <div className="flex items-center gap-1.5 pt-2">
                        <span className="rounded bg-brand-green-light px-2 py-0.5 text-5xs font-black text-brand-green-dark">
                          ${claim.escrowLockedAmt.toLocaleString()} Escrow Vault Locked
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {claim.claimed ? (
                        <span className="flex items-center gap-1.5 text-xs font-bold text-green-600">
                          <CheckCircle className="h-4.5 w-4.5" />
                          <span>Approved & Claimed</span>
                        </span>
                      ) : (
                        <button
                          onClick={() => handleClaimApprove(claim.id, claim.escrowLockedAmt)}
                          className="flex items-center justify-center gap-2 rounded-xl bg-brand-green px-5 py-2.5 text-xs font-black text-dark-navy hover:bg-brand-green-hover"
                        >
                          <CheckCircle className="h-4 w-4" />
                          <span>Claim & Verify Payout</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: MY CAMPAIGNS */}
          {activeTab === 'campaigns' && (
            <div className="space-y-6 animate-fade-in-up">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-dark-navy uppercase tracking-wider">My Active & Draft Campaigns</h3>
                <Link href="/campaigns/create" className="rounded-lg bg-dark-navy text-white px-3 py-1.5 text-5xs font-black uppercase">
                  New Campaign
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {activeCampaigns.map((camp) => (
                  <div key={camp.id} className="rounded-2xl border border-border-color p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-1">
                      <div className="flex justify-between items-start">
                        <span className="rounded bg-light-gray px-1.5 py-0.5 text-5xs font-extrabold text-slate-gray uppercase">
                          {camp.category}
                        </span>
                        <span className={`text-4xs font-black uppercase ${
                          camp.status === 'Active' ? 'text-green-600' : 'text-slate-gray'
                        }`}>
                          {camp.status}
                        </span>
                      </div>
                      <h4 className="text-xs font-black text-dark-navy line-clamp-1">{camp.title}</h4>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-5xs font-bold text-slate-gray">
                        <span>Goal: ${camp.target.toLocaleString()}</span>
                        <span>Raised: ${camp.raised.toLocaleString()}</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-light-gray overflow-hidden">
                        <div className="h-full bg-brand-green" style={{ width: `${(camp.raised / camp.target) * 100}%` }} />
                      </div>
                    </div>

                    <Link
                      href={`/campaigns/${camp.id}`}
                      className="flex items-center justify-center gap-1.5 rounded-lg bg-light-gray py-2 text-4xs font-extrabold text-dark-navy hover:bg-brand-green"
                    >
                      <span>Manage Milestones</span>
                      <ChevronRight className="h-3 w-3" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: NOTIFICATIONS FEED */}
          {activeTab === 'notifications' && (
            <div className="space-y-6 animate-fade-in-up">
              <h3 className="text-sm font-black text-dark-navy uppercase tracking-wider">System Feed Alerts</h3>
              
              <div className="space-y-4 pt-2">
                {notifications.map((not) => (
                  <div key={not.id} className="flex gap-4 items-start border-b border-border-color/30 pb-4 last:border-0 last:pb-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-light-gray shrink-0 text-slate-gray">
                      <Bell className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-dark-navy leading-normal">{not.text}</h4>
                      <div className="flex items-center gap-2 pt-1 text-5xs font-bold text-slate-gray">
                        <Clock className="h-3 w-3" />
                        <span>{not.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Withdraw Balance Modal */}
      {withdrawModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-navy/60 backdrop-blur-sm animate-fade-in">
          <div className="max-w-md w-full bg-white p-6 rounded-3xl border border-border-color space-y-6 m-4">
            
            <div className="flex justify-between items-center border-b border-border-color pb-3">
              <h3 className="text-base font-black text-dark-navy">Direct Wallet Payout Withdrawal</h3>
              <button onClick={() => setWithdrawModal(false)} className="text-xs font-bold text-slate-gray hover:text-dark-navy">
                Cancel
              </button>
            </div>

            <form onSubmit={handleWithdrawSubmit} className="space-y-4">
              <div className="rounded-xl bg-indigo-50 border border-indigo-200/50 p-4 text-4xs font-bold text-indigo-800 leading-normal">
                Connecting Bank Account: **Chase Wire Payouts Ending in (*4901)** is connected as default destination.
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-5xs font-black text-dark-navy uppercase">
                  <span>Withdrawal Amount ($ USD)</span>
                  <span className="text-slate-gray">Max: ${walletBalance.toLocaleString()}</span>
                </div>
                <input
                  type="number"
                  required
                  max={walletBalance}
                  min="1"
                  placeholder="Enter amount to withdraw"
                  value={withdrawalAmount}
                  onChange={(e) => setWithdrawalAmount(e.target.value)}
                  className="h-11 rounded-xl border border-border-color bg-light-gray px-4 text-xs text-dark-navy outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-1.5 rounded-2xl bg-brand-green py-3.5 text-xs font-black text-dark-navy hover:bg-brand-green-hover"
              >
                <ArrowUpRight className="h-4.5 w-4.5" />
                <span>Confirm Bank Wire Transfer</span>
              </button>
            </form>

          </div>
        </div>
      )}

      {/* Withdrawal Success Dialog */}
      {withdrawSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-navy/60 backdrop-blur-sm animate-fade-in">
          <div className="max-w-sm w-full bg-white p-6 rounded-3xl border border-border-color text-center space-y-5 m-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-green text-dark-navy">
              <CheckCircle className="h-6 w-6 stroke-[3]" />
            </div>
            
            <div className="space-y-1.5">
              <h3 className="text-lg font-black text-dark-navy">Payout Request Dispatched</h3>
              <p className="text-xs font-semibold text-slate-gray text-center leading-relaxed">
                Your wire request has been received. Payouts are safely routed via direct bank wires and will settle in 1-2 business days.
              </p>
            </div>

            <button
              onClick={() => setWithdrawSuccess(false)}
              className="w-full rounded-xl bg-dark-navy py-3 text-xs font-extrabold text-white hover:bg-slate-800"
            >
              Done
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
