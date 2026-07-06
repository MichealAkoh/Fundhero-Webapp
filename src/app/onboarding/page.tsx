'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Heart, Award, Check, Users, Compass, Laptop, Info, User } from 'lucide-react';

const categories = [
  { id: 'Community', name: 'Community', icon: '🛣️', desc: 'Roads, neighborhood cleanups & local hubs' },
  { id: 'Celebration', name: 'Celebration', icon: '🎉', desc: 'Weddings, graduations & baby registries' },
  { id: 'Music/Creative', name: 'Music & Art', icon: '🎵', desc: 'Vinyl presses, art books & films' },
  { id: 'Veterans', name: 'Veterans Help', icon: '🎖️', desc: 'Veteran support programs & assemblies' },
  { id: 'Medical', name: 'Medical/Healing', icon: '🏥', desc: 'Critical bills, surgery help & supplies' },
  { id: 'Disaster', name: 'Disaster Relief', icon: '🌪️', desc: 'Wildfires, floods & crisis recovery' },
  { id: 'Education', name: 'Education access', icon: '📚', desc: 'Tuition aid, rural schools & books' },
  { id: 'Sports', name: 'Sports & Teams', icon: '⚽', desc: 'Youth tournaments, kits & travel gear' },
  { id: 'Charity', name: 'Non-Profits', icon: '❤️', desc: 'Poverty aid, global water & homeless support' },
  { id: 'Startups', name: 'Startups / Biz', icon: '💼', desc: 'Bridges loans, prototypes & hardware' },
  { id: 'Animals', name: 'Animal Welfare', icon: '🐶', desc: 'Shelters, animal surgeries & wild rescues' },
  { id: 'Group Projects', name: 'Group Projects', icon: '👥', desc: 'Joint endeavors, registries & squad goals' },
  { id: 'Family Support', name: 'Family Support', icon: '🏡', desc: 'Crisis relief, child support & home repairs' },
  { id: 'Environmental', name: 'Environmental', icon: '🌱', desc: 'Solar grids, tree plantings & eco drives' },
  { id: 'Creator Support', name: 'Creators Support', icon: '🎥', desc: 'Streamers, writers & podcast setups' },
];

const personas = [
  {
    id: 'donor',
    title: 'Micro-Donor Hero',
    icon: <Heart className="h-6 w-6 text-brand-green-dark" />,
    desc: 'You want to fund everyday campaigns, support milestone roadmaps, and back local initiatives with micro-donations.',
    badge: 'Donor Hero'
  },
  {
    id: 'leader',
    title: 'Project Squad Leader',
    icon: <Users className="h-6 w-6 text-indigo-600" />,
    desc: 'You want to create campaigns, form collaborative squads with co-hosts, set milestone roadmaps, and raise funds.',
    badge: 'Squad Leader'
  },
  {
    id: 'ally',
    title: 'Nominee Ally',
    icon: <Award className="h-6 w-6 text-amber-600" />,
    desc: 'You want to raise funds on behalf of others, manage secure nominee claiming, or facilitate transparent community trust.',
    badge: 'Trust Ally'
  }
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [selectedPersona, setSelectedPersona] = useState<string>('');

  // Check if name is already populated (from signup)
  useEffect(() => {
    const savedName = localStorage.getItem('fundhero_name');
    if (savedName) {
      setName(savedName);
    }
  }, []);

  const toggleCategory = (catId: string) => {
    if (selectedCats.includes(catId)) {
      setSelectedCats(selectedCats.filter(id => id !== catId));
    } else {
      setSelectedCats([...selectedCats, catId]);
    }
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!name.trim()) return;
      setStep(2);
    } else if (step === 2) {
      if (selectedCats.length < 3) return;
      setStep(3);
    } else {
      if (!selectedPersona) return;
      
      // Save onboarding choices to localStorage to persist state across views
      localStorage.setItem('fundhero_onboarded', 'true');
      localStorage.setItem('fundhero_name', name.trim());
      localStorage.setItem('fundhero_persona', selectedPersona);
      localStorage.setItem('fundhero_categories', JSON.stringify(selectedCats));
      window.dispatchEvent(new Event('fundhero-auth-change'));
      
      router.push('/explore');
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="min-h-screen bg-background py-16 px-6 font-sans flex items-center justify-center">
      
      <div className="w-full max-w-4xl space-y-8">
        
        {/* Step Indicator */}
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <span className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-black border transition-all ${
              step >= 1 ? 'bg-brand-green text-dark-navy border-brand-green' : 'bg-white text-slate-gray border-border-color'
            }`}>
              1
            </span>
            <span className="text-3xs font-extrabold text-dark-navy uppercase tracking-wider">Profile</span>
          </div>
          <div className="h-px bg-border-color flex-1 mx-3" />
          
          <div className="flex items-center gap-2">
            <span className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-black border transition-all ${
              step >= 2 ? 'bg-brand-green text-dark-navy border-brand-green' : 'bg-white text-slate-gray border-border-color'
            }`}>
              2
            </span>
            <span className="text-3xs font-extrabold text-dark-navy uppercase tracking-wider">Interests</span>
          </div>
          <div className="h-px bg-border-color flex-1 mx-3" />

          <div className="flex items-center gap-2">
            <span className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-black border transition-all ${
              step >= 3 ? 'bg-brand-green text-dark-navy border-brand-green' : 'bg-white text-slate-gray border-border-color'
            }`}>
              3
            </span>
            <span className="text-3xs font-extrabold text-dark-navy uppercase tracking-wider">Persona</span>
          </div>
        </div>

        {/* Content Panel */}
        <div className="bg-white rounded-3xl border border-border-color p-8 md:p-12 shadow-premium relative overflow-hidden">
          
          {/* Ambient Glow */}
          <div className="absolute top-[-20%] right-[-20%] w-[50%] h-[50%] bg-brand-green/5 rounded-full blur-[80px] pointer-events-none" />

          <AnimatePresence mode="wait">
            
            {/* STEP 1: NAME INPUT */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                <div className="space-y-2 text-center">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-light px-3 py-1 text-5xs font-black tracking-widest text-brand-green-dark uppercase mx-auto">
                    <Sparkles className="h-3 w-3 text-brand-green" />
                    <span>Welcome to FundHero</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black text-dark-navy tracking-tight">
                    What is your name, Hero?
                  </h2>
                  <p className="text-xs font-semibold text-slate-gray max-w-md mx-auto">
                    Let the community know who is supporting and organizing campaigns.
                  </p>
                </div>

                <div className="max-w-md mx-auto pt-4 space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-3xs font-extrabold text-dark-navy uppercase tracking-wider block">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-gray" />
                      <input
                        type="text"
                        required
                        placeholder="Alex Johnson"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="h-12 w-full rounded-xl border border-border-color bg-white pl-12 pr-4 text-xs font-semibold outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green transition-all"
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-2.5 rounded-xl bg-light-gray/50 border border-border-color p-3 text-4xs font-semibold text-slate-gray leading-snug">
                    <Info className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" />
                    <span>You can use a pseudonym or nickname if you prefer to remain anonymous to the general public.</span>
                  </div>
                </div>

                {/* Progress actions */}
                <div className="flex items-center justify-between pt-6 border-t border-border-color">
                  <span className="text-2xs font-bold text-slate-gray">
                    Step 1 of 3
                  </span>
                  
                  <button
                    onClick={handleNextStep}
                    disabled={!name.trim()}
                    className={`btn-hero flex items-center gap-1.5 px-6 py-3.5 text-xs font-black shadow-sm ${
                      name.trim()
                        ? 'bg-brand-green text-dark-navy hover:bg-brand-green-hover'
                        : 'bg-light-gray text-slate-gray cursor-not-allowed'
                    }`}
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: CATEGORY SELECTION */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                <div className="space-y-2 text-center">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-light px-3 py-1 text-5xs font-black tracking-widest text-brand-green-dark uppercase mx-auto">
                    <Compass className="h-3 w-3 text-brand-green" />
                    <span>Personalize your feed</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black text-dark-navy tracking-tight">
                    What categories do you care about?
                  </h2>
                  <p className="text-xs font-semibold text-slate-gray max-w-md mx-auto">
                    Select <span className="font-extrabold text-dark-navy">at least 3 categories</span> to personalize your explore dashboard.
                  </p>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 pt-4">
                  {categories.map((cat) => {
                    const isSelected = selectedCats.includes(cat.id);
                    return (
                      <button
                        key={cat.id}
                        onClick={() => toggleCategory(cat.id)}
                        className={`flex flex-col items-center justify-center p-4 rounded-2xl border text-center transition-all cursor-pointer select-none relative group h-28 ${
                          isSelected
                            ? 'bg-brand-green-light border-brand-green/60 text-brand-green-dark shadow-sm'
                            : 'bg-white border-border-color text-slate-gray hover:border-slate-300 hover:bg-slate-50/50'
                        }`}
                      >
                        <span className="text-2xl group-hover:scale-110 transition-transform">{cat.icon}</span>
                        <span className="mt-2.5 text-xs font-black leading-tight text-dark-navy">{cat.name}</span>
                        
                        {isSelected && (
                          <div className="absolute top-2 right-2 h-4 w-4 bg-brand-green rounded-full flex items-center justify-center shadow-sm">
                            <Check className="h-2.5 w-2.5 text-dark-navy" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Progress actions */}
                <div className="flex items-center justify-between pt-6 border-t border-border-color">
                  <button
                    onClick={handlePrevStep}
                    className="text-2xs font-extrabold text-slate-gray hover:text-dark-navy transition-colors cursor-pointer"
                  >
                    Back to Profile Name
                  </button>
                  
                  <button
                    onClick={handleNextStep}
                    disabled={selectedCats.length < 3}
                    className={`btn-hero flex items-center gap-1.5 px-6 py-3.5 text-xs font-black shadow-sm ${
                      selectedCats.length >= 3
                        ? 'bg-brand-green text-dark-navy hover:bg-brand-green-hover'
                        : 'bg-light-gray text-slate-gray cursor-not-allowed'
                    }`}
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: PERSONA SELECTION */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                <div className="space-y-2 text-center">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-5xs font-black tracking-widest text-indigo-700 uppercase mx-auto">
                    <Award className="h-3 w-3 text-indigo-500" />
                    <span>Choose your badge persona</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black text-dark-navy tracking-tight">
                    What is your FundHero role?
                  </h2>
                  <p className="text-xs font-semibold text-slate-gray max-w-md mx-auto">
                    Select a badge persona that fits your fundraising profile. You can modify this anytime.
                  </p>
                </div>

                {/* Personas List */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
                  {personas.map((per) => {
                    const isSelected = selectedPersona === per.id;
                    return (
                      <button
                        key={per.id}
                        onClick={() => setSelectedPersona(per.id)}
                        className={`flex flex-col items-start p-6 rounded-2xl border text-left transition-all cursor-pointer relative h-full select-none ${
                          isSelected
                            ? 'bg-white border-brand-green shadow-premium ring-1 ring-brand-green'
                            : 'bg-white border-border-color hover:border-slate-300'
                        }`}
                      >
                        <div className={`p-3 rounded-xl mb-4 ${
                          per.id === 'donor' ? 'bg-brand-green-light' : per.id === 'leader' ? 'bg-indigo-50' : 'bg-amber-50'
                        }`}>
                          {per.icon}
                        </div>
                        
                        <span className="rounded-md bg-light-gray px-2 py-0.5 text-5xs font-black uppercase text-slate-gray mb-2 tracking-wider">
                          {per.badge}
                        </span>

                        <h3 className="text-sm font-black text-dark-navy mb-1.5">{per.title}</h3>
                        <p className="text-xs font-semibold text-slate-gray leading-relaxed">{per.desc}</p>
                        
                        {isSelected && (
                          <div className="absolute top-4 right-4 h-5 w-5 bg-brand-green rounded-full flex items-center justify-center shadow-sm">
                            <Check className="h-3.5 w-3.5 text-dark-navy" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Info Box */}
                <div className="flex items-start gap-3 rounded-2xl bg-brand-green-light border border-brand-green/20 p-4 text-2xs text-brand-green-dark">
                  <Info className="h-4 w-4 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold">Important note on Escrow Verification:</span> To claim funds raised on your behalf as a Nominee, you will need to undergo verification using this profile.
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-6 border-t border-border-color">
                  <button
                    onClick={handlePrevStep}
                    className="text-2xs font-extrabold text-slate-gray hover:text-dark-navy transition-colors cursor-pointer"
                  >
                    Back to Interests
                  </button>
                  
                  <button
                    onClick={handleNextStep}
                    disabled={!selectedPersona}
                    className={`btn-hero flex items-center gap-1.5 px-6 py-3.5 text-xs font-black shadow-sm ${
                      selectedPersona
                        ? 'bg-brand-green text-dark-navy hover:bg-brand-green-hover'
                        : 'bg-light-gray text-slate-gray cursor-not-allowed'
                    }`}
                  >
                    <span>Enter FundHero</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}
