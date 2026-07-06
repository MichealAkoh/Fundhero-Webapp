'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowLeft, ArrowRight, ShieldCheck, Plus, Trash, AlertTriangle, Users } from 'lucide-react';
import Link from 'next/link';

export default function CreateCampaign() {
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);

  // Form State
  const [campaignStyle, setCampaignStyle] = useState('donation'); // donation, petition, team, nominee
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Community');
  const [target, setTarget] = useState('5000');
  const [deadline, setDeadline] = useState('');
  const [nomineeName, setNomineeName] = useState('');
  const [nomineeEmail, setNomineeEmail] = useState('');
  
  // Co-hosts list for team campaigns
  const [coHosts, setCoHosts] = useState<string[]>(['']);
  
  // Milestones list for Escrow Roadmaps
  const [milestones, setMilestones] = useState<{ id: string; name: string; amount: string }[]>([
    { id: '1', name: 'Initial Setup & Materials', amount: '40' },
    { id: '2', name: 'Core Construction Phase', amount: '40' },
    { id: '3', name: 'Final Inspection & Polish', amount: '20' }
  ]);

  const addCoHost = () => setCoHosts([...coHosts, '']);
  const removeCoHost = (index: number) => {
    const updated = coHosts.filter((_, i) => i !== index);
    setCoHosts(updated);
  };
  const handleCoHostChange = (val: string, index: number) => {
    const updated = [...coHosts];
    updated[index] = val;
    setCoHosts(updated);
  };

  const addMilestone = () => {
    const newId = (milestones.length + 1).toString();
    setMilestones([...milestones, { id: newId, name: '', amount: '10' }]);
  };
  const removeMilestone = (id: string) => {
    setMilestones(milestones.filter(m => m.id !== id));
  };
  const handleMilestoneChange = (id: string, field: 'name' | 'amount', val: string) => {
    const updated = milestones.map(m => {
      if (m.id === id) {
        return { ...m, [field]: val };
      }
      return m;
    });
    setMilestones(updated);
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          category,
          targetGoal: target,
          deadline,
          type: campaignStyle === 'donation' ? 'Solo' : campaignStyle === 'team' ? 'Group' : campaignStyle === 'nominee' ? 'Nominee' : 'Petition',
          nomineeName,
          nomineeEmail,
          milestones,
          coHosts
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        // Add points for campaign creation
        const event = new CustomEvent('update-hero-points', { detail: 100 });
        window.dispatchEvent(event);
      } else {
        alert('Failed to launch campaign: ' + data.error);
      }
    } catch (err) {
      console.error(err);
      alert('Error launching campaign.');
    }
  };

  const categories = [
    'Community', 'Celebration', 'Music/Creative', 'Veterans', 'Medical',
    'Disaster', 'Education', 'Sports', 'Charity', 'Startups', 'Animals',
    'Group Projects', 'Family Support', 'Environmental', 'Creator Support'
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      
      {/* Back link */}
      <Link href="/explore" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-gray hover:text-dark-navy mb-8">
        <ArrowLeft className="h-4 w-4" />
        <span>Back to explore</span>
      </Link>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        
        {/* LEFT COLUMN: MULTI-STEP FORM */}
        <div className="lg:col-span-7 space-y-8 bg-white border border-border-color p-8 rounded-3xl shadow-premium">
          
          {/* Progress Indicators */}
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((num) => (
              <div key={num} className="flex flex-1 items-center">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-black transition-all ${
                  step === num 
                    ? 'bg-brand-green text-dark-navy' 
                    : step > num 
                      ? 'bg-brand-green-light text-brand-green-dark' 
                      : 'bg-light-gray text-slate-gray'
                }`}>
                  {step > num ? <Check className="h-4 w-4" /> : num}
                </div>
                <span className={`ml-2 text-xs font-extrabold hidden md:inline ${
                  step === num ? 'text-dark-navy' : 'text-slate-gray'
                }`}>
                  {num === 1 ? 'Campaign Style' : num === 2 ? 'Tell the Story' : 'Set the Milestones'}
                </span>
                {num < 3 && <div className="h-0.5 flex-1 bg-border-color mx-4 hidden md:block" />}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 pt-4">
            
            {/* STEP 1: CAMPAIGN STYLE SELECTION */}
            {step === 1 && (
              <div className="space-y-6 animate-fade-in-up">
                <div className="space-y-2">
                  <h2 className="text-xl font-black text-dark-navy">1. Choose your campaign style</h2>
                  <p className="text-xs font-semibold text-slate-gray">
                    Select the fundraising structure that best fits your purpose.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Style Option 1: Solo */}
                  <label className={`relative flex cursor-pointer flex-col rounded-2xl border p-5 transition-all outline-none ${
                    campaignStyle === 'donation' ? 'border-brand-green bg-brand-green-light/20 shadow-sm' : 'border-border-color hover:border-slate-300'
                  }`}>
                    <input
                      type="radio"
                      name="style"
                      value="donation"
                      checked={campaignStyle === 'donation'}
                      onChange={() => setCampaignStyle('donation')}
                      className="sr-only"
                    />
                    <span className="text-lg font-bold text-dark-navy">Solo Campaign</span>
                    <span className="mt-1 text-2xs font-semibold text-slate-gray leading-relaxed">
                      Raise funds individually for your own projects, medical needs, or creative endeavors.
                    </span>
                  </label>

                  {/* Style Option 2: Team/Group */}
                  <label className={`relative flex cursor-pointer flex-col rounded-2xl border p-5 transition-all outline-none ${
                    campaignStyle === 'team' ? 'border-brand-green bg-brand-green-light/20 shadow-sm' : 'border-border-color hover:border-slate-300'
                  }`}>
                    <input
                      type="radio"
                      name="style"
                      value="team"
                      checked={campaignStyle === 'team'}
                      onChange={() => setCampaignStyle('team')}
                      className="sr-only"
                    />
                    <span className="text-lg font-bold text-dark-navy flex items-center gap-1.5">
                      Group / Squad
                      <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-4xs font-black text-indigo-700 uppercase">Standout</span>
                    </span>
                    <span className="mt-1 text-2xs font-semibold text-slate-gray leading-relaxed">
                      Collaborative team fundraiser. Invite co-hosts to run, coordinate, and track split efforts.
                    </span>
                  </label>

                  {/* Style Option 3: Nominee */}
                  <label className={`relative flex cursor-pointer flex-col rounded-2xl border p-5 transition-all outline-none ${
                    campaignStyle === 'nominee' ? 'border-brand-green bg-brand-green-light/20 shadow-sm' : 'border-border-color hover:border-slate-300'
                  }`}>
                    <input
                      type="radio"
                      name="style"
                      value="nominee"
                      checked={campaignStyle === 'nominee'}
                      onChange={() => setCampaignStyle('nominee')}
                      className="sr-only"
                    />
                    <span className="text-lg font-bold text-dark-navy flex items-center gap-1.5">
                      On Behalf of Hero
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-4xs font-black text-amber-700 uppercase">Standout</span>
                    </span>
                    <span className="mt-1 text-2xs font-semibold text-slate-gray leading-relaxed">
                      Fundraise for a beneficiary nominee (e.g. veteran, local hero). They securely claim payouts.
                    </span>
                  </label>

                  {/* Style Option 4: Petition */}
                  <label className={`relative flex cursor-pointer flex-col rounded-2xl border p-5 transition-all outline-none ${
                    campaignStyle === 'petition' ? 'border-brand-green bg-brand-green-light/20 shadow-sm' : 'border-border-color hover:border-slate-300'
                  }`}>
                    <input
                      type="radio"
                      name="style"
                      value="petition"
                      checked={campaignStyle === 'petition'}
                      onChange={() => setCampaignStyle('petition')}
                      className="sr-only"
                    />
                    <span className="text-lg font-bold text-dark-navy">Petition & Signature</span>
                    <span className="mt-1 text-2xs font-semibold text-slate-gray leading-relaxed">
                      Collect verified signatures alongside funding to advocate for community or civic projects.
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* STEP 2: STORY DETAILS */}
            {step === 2 && (
              <div className="space-y-6 animate-fade-in-up">
                <div className="space-y-2">
                  <h2 className="text-xl font-black text-dark-navy">2. Tell more about your campaign</h2>
                  <p className="text-xs font-semibold text-slate-gray">
                    Describe your project clearly so donors understand who they are supporting.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Campaign Title */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-black text-dark-navy uppercase">Campaign Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Help me Fight Cancer / Pave the village main road"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="h-11 rounded-xl border border-border-color bg-light-gray px-4 text-xs text-dark-navy outline-none focus:bg-white focus:border-brand-green"
                    />
                  </div>

                  {/* Story Description */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-black text-dark-navy uppercase">The Story / Description *</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Share your story details. Why is this fundraiser needed? How will funds be used?"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="rounded-xl border border-border-color bg-light-gray p-4 text-xs text-dark-navy outline-none focus:bg-white focus:border-brand-green resize-none"
                    />
                  </div>

                  {/* Category and Target */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-black text-dark-navy uppercase">Category *</label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="h-11 rounded-xl border border-border-color bg-light-gray px-4 text-xs text-dark-navy outline-none focus:bg-white focus:border-brand-green"
                      >
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-black text-dark-navy uppercase">Funding Goal ($ USD) *</label>
                      <input
                        type="number"
                        required
                        min="1"
                        placeholder="e.g. 5000"
                        value={target}
                        onChange={(e) => setTarget(e.target.value)}
                        className="h-11 rounded-xl border border-border-color bg-light-gray px-4 text-xs text-dark-navy outline-none focus:bg-white focus:border-brand-green"
                      />
                    </div>
                  </div>

                  {/* Nominee Setup if nominee style */}
                  {campaignStyle === 'nominee' && (
                    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 space-y-4">
                      <div className="flex gap-2 text-amber-800 text-xs font-extrabold">
                        <AlertTriangle className="h-4 w-4 shrink-0" />
                        <span>Beneficiary Nominee Profile Setup</span>
                      </div>
                      
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="flex flex-col gap-1">
                          <label className="text-5xs font-black text-amber-800 uppercase">Nominee Full Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Sgt. Abraham Miller"
                            value={nomineeName}
                            onChange={(e) => setNomineeName(e.target.value)}
                            className="h-10 rounded-xl border border-amber-200 bg-white px-3 text-xs text-dark-navy outline-none"
                          />
                        </div>
                        
                        <div className="flex flex-col gap-1">
                          <label className="text-5xs font-black text-amber-800 uppercase">Nominee Email Address *</label>
                          <input
                            type="email"
                            required
                            placeholder="e.g. abraham@veteranmail.org"
                            value={nomineeEmail}
                            onChange={(e) => setNomineeEmail(e.target.value)}
                            className="h-10 rounded-xl border border-amber-200 bg-white px-3 text-xs text-dark-navy outline-none"
                          />
                        </div>
                      </div>
                      <p className="text-4xs font-semibold text-amber-700 leading-relaxed">
                        Note: Once published, the nominee receives an email to connect their bank account. Payouts are locked until they verify.
                      </p>
                    </div>
                  )}

                  {/* Co-hosts lists if team style */}
                  {campaignStyle === 'team' && (
                    <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 space-y-4">
                      <div className="flex justify-between items-center text-indigo-800 text-xs font-extrabold">
                        <span className="flex items-center gap-1.5">
                          <Users className="h-4 w-4" />
                          Co-Heroes Squad Setup
                        </span>
                        <button
                          type="button"
                          onClick={addCoHost}
                          className="flex items-center gap-1 rounded bg-indigo-600 px-2 py-1 text-5xs font-extrabold text-white"
                        >
                          <Plus className="h-3 w-3" />
                          Add Member
                        </button>
                      </div>

                      {coHosts.map((host, idx) => (
                        <div key={idx} className="flex gap-2 items-center">
                          <input
                            type="email"
                            placeholder="cohost@email.com"
                            value={host}
                            onChange={(e) => handleCoHostChange(e.target.value, idx)}
                            className="h-9 flex-1 rounded-lg border border-indigo-200 bg-white px-3 text-xs text-dark-navy outline-none"
                          />
                          {coHosts.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeCoHost(idx)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                            >
                              <Trash className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              </div>
            )}

            {/* STEP 3: MILESTONES SETUP */}
            {step === 3 && (
              <div className="space-y-6 animate-fade-in-up">
                <div className="space-y-2">
                  <h2 className="text-xl font-black text-dark-navy">3. Set up Escrow Roadmap Milestones</h2>
                  <p className="text-xs font-semibold text-slate-gray">
                    Divide your goal into verifiable tranches. Donors will release funds as you complete each step.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl bg-brand-green-light border border-brand-green/20 p-4 flex gap-2.5 text-xs text-brand-green-dark">
                    <ShieldCheck className="h-5 w-5 shrink-0" />
                    <div>
                      <span className="font-extrabold">Escrow Trust Protocol:</span> Sum of milestone allocation must equal 100%. Payouts are safely dispatched directly to your wallet as evidence is uploaded.
                    </div>
                  </div>

                  <div className="space-y-3.5">
                    {milestones.map((m, index) => (
                      <div key={m.id} className="flex flex-col sm:flex-row gap-3 items-center rounded-xl border border-border-color p-4 bg-light-gray/30">
                        <span className="h-6 w-6 rounded-full bg-dark-navy text-white text-5xs font-black flex items-center justify-center shrink-0">
                          {index + 1}
                        </span>
                        
                        <div className="flex-1 w-full">
                          <input
                            type="text"
                            required
                            placeholder="e.g. Buy paving stones / Purchase studio gear"
                            value={m.name}
                            onChange={(e) => handleMilestoneChange(m.id, 'name', e.target.value)}
                            className="h-9 w-full rounded-lg border border-border-color bg-white px-3 text-xs text-dark-navy outline-none"
                          />
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <input
                            type="number"
                            required
                            max="100"
                            min="5"
                            placeholder="40"
                            value={m.amount}
                            onChange={(e) => handleMilestoneChange(m.id, 'amount', e.target.value)}
                            className="h-9 w-16 text-center rounded-lg border border-border-color bg-white text-xs font-bold text-dark-navy outline-none"
                          />
                          <span className="text-xs font-bold text-slate-gray">%</span>

                          {milestones.length > 2 && (
                            <button
                              type="button"
                              onClick={() => removeMilestone(m.id)}
                              className="p-1.5 text-red-500 hover:bg-red-50 rounded"
                            >
                              <Trash className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={addMilestone}
                    className="flex items-center gap-1 text-xs font-bold text-brand-green-dark hover:underline"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add custom milestone step</span>
                  </button>
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex justify-between pt-6 border-t border-border-color">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex items-center gap-1.5 text-xs font-bold text-slate-gray hover:text-dark-navy"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center gap-1.5 rounded-xl bg-dark-navy text-white px-6 py-3 text-xs font-extrabold hover:bg-slate-800"
                >
                  <span>Next Step</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="flex items-center gap-1.5 rounded-xl bg-brand-green text-dark-navy px-8 py-3 text-xs font-black hover:bg-brand-green-hover shadow-md shadow-brand-green/20"
                >
                  <span>Launch Campaign</span>
                  <Check className="h-4 w-4" />
                </button>
              )}
            </div>

          </form>

        </div>

        {/* RIGHT COLUMN: LIVE DESKTOP PREVIEW */}
        <div className="lg:col-span-5 space-y-6">
          <div className="sticky top-28 space-y-4">
            <h4 className="text-xs font-black text-slate-gray uppercase tracking-wider">Live Preview Card</h4>
            
            {/* Live Campaign Card */}
            <div className="overflow-hidden rounded-3xl border border-border-color bg-white shadow-premium">
              <div className="relative h-44 w-full bg-slate-100">
                {/* Seed default placeholder category image based on selected category */}
                <img
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600"
                  alt="Campaign placeholder"
                  className="h-full w-full object-cover opacity-90"
                />
                <span className="absolute top-4 left-4 rounded-lg bg-white px-2.5 py-1 text-5xs font-black uppercase text-brand-green-dark">
                  {category}
                </span>
                <span className="absolute top-4 right-4 rounded-lg bg-indigo-600 px-2.5 py-1 text-5xs font-black uppercase text-white">
                  {campaignStyle.toUpperCase()}
                </span>
              </div>
              
              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-base font-extrabold text-dark-navy line-clamp-1">
                    {title || 'Untitled Campaign Title'}
                  </h3>
                  <span className="text-4xs font-bold text-slate-gray">
                    By <span className="text-dark-navy">You</span> &middot; Your Location
                  </span>
                </div>

                <p className="text-xs font-semibold leading-relaxed text-slate-gray line-clamp-3">
                  {description || 'Provide a story description on the left form to see it dynamically update in this card preview in real-time.'}
                </p>

                {/* Progress mock */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-xs font-extrabold text-dark-navy">
                    <span>$0 raised</span>
                    <span className="text-slate-gray">of ${target || '0'}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-light-gray">
                    <div className="h-full bg-brand-green" style={{ width: '0%' }} />
                  </div>
                  <div className="flex justify-between text-5xs font-bold text-slate-gray">
                    <span>0% raised</span>
                    <span>Roadmap: 0 of {milestones.length} complete</span>
                  </div>
                </div>

                {campaignStyle === 'nominee' && nomineeName && (
                  <div className="rounded-lg bg-amber-50 border border-amber-200/50 p-2.5 text-4xs font-bold text-amber-800">
                    Beneficiary: {nomineeName} ({nomineeEmail || 'no email'})
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Success Modal */}
      {success && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-navy/60 backdrop-blur-sm animate-fade-in">
          <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-border-color text-center space-y-6 m-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-green text-dark-navy">
              <Check className="h-6 w-6 stroke-[3]" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-black text-dark-navy">Campaign Launched Successfully!</h3>
              <p className="text-xs font-semibold text-slate-gray">
                Congratulations, hero! Your campaign is live. You have been awarded <span className="text-brand-green-dark font-black">100 Hero Points</span> for championing this cause.
              </p>
            </div>

            <div className="bg-light-gray p-4 rounded-2xl flex gap-3 text-left text-xs font-bold text-slate-gray">
              <ShieldCheck className="h-5 w-5 text-brand-green-dark shrink-0" />
              <span>Escrow trust milestones are configured. Share your roadmap link to begin collecting verified signatures & donations.</span>
            </div>

            <div className="flex gap-4">
              <Link
                href="/explore"
                className="flex-1 rounded-xl bg-dark-navy py-3 text-xs font-extrabold text-white text-center hover:bg-slate-800"
              >
                Go to Explore
              </Link>
              <button
                onClick={() => { setSuccess(false); setStep(1); setTitle(''); setDescription(''); }}
                className="flex-1 rounded-xl border border-border-color py-3 text-xs font-bold text-dark-navy hover:bg-light-gray"
              >
                Create Another
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
