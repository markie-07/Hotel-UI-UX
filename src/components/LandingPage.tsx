import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, Compass, Sparkles, MapPin, Mail, User, 
  ArrowRight, Star, Waves, Anchor, Calendar, X, Eye, 
  ChevronRight, Lock, Award
} from 'lucide-react';
import { UserProfile } from '../types';
import { ALL_VILLAS } from '../data/villas';

interface LandingPageProps {
  onLogin: (user: UserProfile) => void;
}

const BACKGROUND_IMAGES = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAqqkcob9iLl1tHciJIgyRKp-i3K_Q7e6PAFxJLXkkhCZ6NwH5MIROHqG3xghJQ4G15N4FhThymMeqMOi3-Y5YNnaObaWKmgblv2cYlZcvfSpayMV4VZGLIkjbkJpL3lNDStHynLnV2k91ik7GLbwSVVJlGnfd1DgHXfUCQW_FxVzWieIMvMdIdRMLc9Ej8uQ92Bnut07ZdXSa0xPmwqDE1poGgDqRngu8MfVVa6nyM4v-CuD9klC8eESgfZaBmtdz_SQ-Hg9llcvx7",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAw0OS7GSgexF_UXflFYttXfLGXD1-QS61c5u76gRqJGFmoUiwixYyozJ-LnnJLxVM9Hwp1NrNMpDlKxZ9FDU4mbLGvTV4WfqQ4uu5asHsmWS_RXA2DeiDyW8NVGPYT0zOsgPZ4UgB8xK5uSHmWbLKHE9fu2wA6UoUd5lV5ITarDjPhVt3xLQlw7pU7QjCGjhIJNeFEQYExpftifE-9rD89le2QV3jCZaw96trmu-A0uoTaNhlWWfVd7NF438VIcbGAXUYhGdb3u1AJ"
];

const LUXURY_PHRASES = [
  "A sanctuary of quietness and custom space",
  "Cliffside architectural presence and open vistas",
  "Curating absolute slow travel and peace"
];

const EXPERIENCES = [
  {
    id: 'aero',
    icon: Compass,
    title: "Aeronautical Transfer",
    desc: "Private helicopter coordinates landed directly at custom cliffside coordinates, cutting transit to seconds."
  },
  {
    id: 'riva',
    icon: Anchor,
    title: "Custom Riva Navicraft",
    desc: "A fully commissioned vintage wood-deck yacht at your absolute disposal with private coastal captains."
  },
  {
    id: 'butler',
    icon: Sparkles,
    title: "Michelin Sommelier",
    desc: "24/7 dedicated in-villar butler catering alongside legendary local Michelin-starred private chefs."
  },
  {
    id: 'shield',
    icon: ShieldCheck,
    title: "Sovereign Privacy",
    desc: "Rigorous entry checks, encrypted digital identity protocols, and zero ambient airspace noise."
  }
];

export default function LandingPage({ onLogin }: LandingPageProps) {
  const [activeBgIndex, setActiveBgIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [socialProviderSelected, setSocialProviderSelected] = useState<'email' | 'google' | 'facebook'>('email');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationStep, setVerificationStep] = useState(0);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [selectedFeaturedVillaIndex, setSelectedFeaturedVillaIndex] = useState(0);
  const [customLoginReason, setCustomLoginReason] = useState('');

  // Background rotators
  useEffect(() => {
    const bgTimer = setInterval(() => {
      setActiveBgIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 9000);
    return () => clearInterval(bgTimer);
  }, []);

  // Text rotators
  useEffect(() => {
    const textTimer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % LUXURY_PHRASES.length);
    }, 6000);
    return () => clearInterval(textTimer);
  }, []);

  // Dynamic Verification loading steps depending on auth strategy
  const getVerificationSteps = () => {
    if (socialProviderSelected === 'google') {
      return [
        "Connecting with Google Secure Endpoint...",
        "Retrieving encrypted profile coordinates...",
        "Authorizing private Amalfi retreat archives..."
      ];
    }
    if (socialProviderSelected === 'facebook') {
      return [
        "Connecting with Facebook Authentication Protocol...",
        "Verifying social registry credentials...",
        "Assembling bespoke traveler profile..."
      ];
    }
    return [
      "Establishing secure connection to Amalfi registers...",
      "Authorizing exclusive satellite coordinates...",
      "Preparing customized private butler workspaces..."
    ];
  };

  const deriveNameFromEmail = (emailStr: string) => {
    if (emailStr.trim().toLowerCase() === 'markjamesp11770@gmail.com') return 'Mark James';
    if (emailStr.trim().toLowerCase() === 'facebook.traveler@etherealretreats.com') return 'Facebook Traveler';
    const prefix = emailStr.split('@')[0];
    const clean = prefix.split(/[._+0-9-]/).filter(Boolean);
    if (clean.length === 0) return 'Distinguished Traveler';
    return clean.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
  };

  useEffect(() => {
    if (isVerifying) {
      const steps = getVerificationSteps();
      const stepTimer = setInterval(() => {
        setVerificationStep((prev) => {
          if (prev < steps.length - 1) {
            return prev + 1;
          } else {
            clearInterval(stepTimer);
            setTimeout(() => {
              const displayName = deriveNameFromEmail(email);
              onLogin({
                name: displayName,
                email: email.trim() || 'traveler@etherealretreats.com',
                avatar: displayName.charAt(0).toUpperCase()
              });
            }, 800);
            return prev;
          }
        });
      }, 1000);
      return () => clearInterval(stepTimer);
    }
  }, [isVerifying, socialProviderSelected, email]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setSocialProviderSelected('email');
    setIsVerifying(true);
    setVerificationStep(0);
  };

  const handleSocialLogin = (provider: 'google' | 'facebook') => {
    setSocialProviderSelected(provider);
    if (provider === 'google') {
      setEmail('markjamesp11770@gmail.com');
      setPassword('Google_Authenticated_Token');
    } else {
      setEmail('facebook.traveler@etherealretreats.com');
      setPassword('Facebook_Authenticated_Token');
    }
    setIsVerifying(true);
    setVerificationStep(0);
  };

  const handleGuestEnter = () => {
    setSocialProviderSelected('email');
    setEmail('guest.reader@etherealretreats.com');
    setPassword('••••••••••••');
    setIsVerifying(true);
    setVerificationStep(0);
  };

  const openSecureRegistry = (reason: string = '') => {
    setCustomLoginReason(reason);
    setIsLoginModalOpen(true);
  };

  const featuredVillas = ALL_VILLAS.slice(0, 3);

  return (
    <div className="relative min-h-screen bg-stone-950 text-stone-100 overflow-x-hidden font-sans flex flex-col selection:bg-luxury-accent selection:text-stone-950">
      
      {/* Decorative Subtle Grid Lines & Ambient Glow */}
      <div className="absolute inset-x-0 top-0 h-[800px] bg-[radial-gradient(ellipse_at_top,rgba(197,168,92,0.06),transparent_60%)] z-[1] pointer-events-none" />
      <div className="absolute top-0 bottom-0 left-8 md:left-24 w-[1px] bg-white/[0.02] z-[1] pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-8 md:right-24 w-[1px] bg-white/[0.02] z-[1] pointer-events-none" />

      {/* Floating Header */}
      <header className="sticky top-0 z-40 bg-stone-950/45 backdrop-blur-md border-b border-white/[0.03] px-6 py-5 md:px-16">
        <div className="max-w-7xl mx-auto flex justify-between items-center w-full">
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <Waves className="w-5 h-5 text-luxury-accent animate-pulse" />
            <span className="font-serif text-lg md:text-xl tracking-[0.25em] uppercase text-white font-medium">Ethereal</span>
            <span className="font-serif text-[9px] tracking-[0.35em] uppercase text-luxury-accent italic ml-0.5">Retreats</span>
          </motion.div>

          <nav className="hidden lg:flex items-center space-x-8 font-sans text-[10px] uppercase tracking-[0.22em] text-stone-400">
            <a href="#escapes" className="hover:text-luxury-accent transition-colors">Villas Portfolio</a>
            <a href="#experiences" className="hover:text-luxury-accent transition-colors">Sovereign Lifestyle</a>
            <a href="#contacts" className="hover:text-luxury-accent transition-colors">Contacts</a>
          </nav>

          <motion.div
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4"
          >
            <button
              onClick={() => openSecureRegistry("Sign in to your private registry account and manage exclusive bookings.")}
              className="bg-transparent hover:bg-white/[0.04] border border-white/10 hover:border-luxury-accent/50 text-white font-sans text-[10px] uppercase tracking-[0.2em] px-5 py-2.5 rounded transition-all duration-300 font-bold cursor-pointer"
            >
              Secure Registry Access
            </button>
          </motion.div>
        </div>
      </header>

      {/* Cinematic Hero Section */}
      <section className="relative z-10 w-full min-h-[90vh] flex items-center justify-center px-6 py-20">
        
        {/* Dynamic Zooming Parallax Backdrop (Restricted and subtle) */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBgIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 0.3, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 3.5, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-950/70 to-stone-950" />
              <img
                src={BACKGROUND_IMAGES[activeBgIndex]}
                alt="Scenic Amalfi Cliffside"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
          
          {/* Hero text */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-2 inline-flex border border-luxury-accent/30 bg-luxury-accent/5 px-4 py-2 rounded-full"
            >
              <Sparkles className="w-3.5 h-3.5 text-luxury-accent animate-pulse" />
              <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-luxury-accent font-bold">
                Exclusive Sanctuary Registry Opened
              </span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.1 }}
                className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight text-white leading-[1.05]"
              >
                Where Luxury <br />
                is <span className="text-luxury-accent italic font-normal">Whispered.</span>
              </motion.h1>

              {/* Seamlessly sliding luxury subtitles */}
              <div className="h-8 max-w-lg">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={phraseIndex}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.6 }}
                    className="font-serif text-sm md:text-lg text-luxury-accent/95 italic bg-gradient-to-r from-luxury-accent/10 to-transparent p-1 pl-2 border-l-2 border-luxury-accent"
                  >
                    "{LUXURY_PHRASES[phraseIndex]}"
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="font-sans text-stone-400 text-sm md:text-base leading-relaxed max-w-lg"
            >
              An elite digital catalog built for multi-million sovereign status individuals. Command cliffside isolation, customized yacht captains, private coordinates, and architectural tranquility.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <a
                href="#escapes"
                className="inline-flex items-center justify-center bg-luxury-accent hover:bg-[#ecd074] text-stone-950 font-sans text-[10px] uppercase tracking-[0.2em] font-bold px-7 py-4 rounded transition-all duration-300 transform active:scale-95 shadow-lg shadow-luxury-accent/10"
              >
                <span>Browse Private Escapes</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
              <button
                onClick={() => openSecureRegistry("Register your credentials as a guest or permanent resident.")}
                className="inline-flex items-center justify-center bg-transparent hover:bg-white/[0.04] border border-white/10 hover:border-white/30 text-white font-sans text-[10px] uppercase tracking-[0.2em] px-7 py-4 rounded transition-all duration-300 cursor-pointer"
              >
                <span>Establish Credentials Account</span>
              </button>
            </motion.div>

            {/* Impressive Stats Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-white/[0.05] max-w-md"
            >
              <div>
                <span className="font-serif text-2xl md:text-3xl text-luxury-accent font-medium">8</span>
                <span className="block text-[8px] uppercase tracking-[0.2em] text-stone-500 mt-1">Acclaimed Estates</span>
              </div>
              <div>
                <span className="font-serif text-2xl md:text-3xl text-luxury-accent font-medium">4.98★</span>
                <span className="block text-[8px] uppercase tracking-[0.2em] text-stone-500 mt-1">Verified Audit</span>
              </div>
              <div>
                <span className="font-serif text-2xl md:text-3xl text-luxury-accent font-medium">100%</span>
                <span className="block text-[8px] uppercase tracking-[0.2em] text-stone-500 mt-1">Absolute Isolation</span>
              </div>
            </motion.div>
          </div>

          {/* Interactive Floating Villa Deck preview */}
          <div className="lg:col-span-5 h-[400px] md:h-[480px]">
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-full rounded-2xl overflow-hidden border border-white/[0.08] shadow-2xl group cursor-pointer bg-stone-900"
              onClick={() => openSecureRegistry(`You're exploring ${ALL_VILLAS[0].name}. Enter the registry to request exclusive bookings.`)}
            >
              {/* Image with zoom effect */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={ALL_VILLAS[0].mainImage}
                  alt={ALL_VILLAS[0].name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[4s] ease-out select-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-stone-950/30" />
              </div>

              {/* Beautiful floating labels */}
              <div className="absolute top-6 left-6">
                <span className="bg-stone-950/70 backdrop-blur-md text-luxury-accent text-[8px] font-sans font-extrabold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full border border-luxury-accent/20">
                  Featured Destination
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 space-y-3">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="flex items-center gap-1 text-luxury-accent mb-1 text-[11px]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="font-sans font-semibold text-stone-300">{ALL_VILLAS[0].location}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-white tracking-tight leading-tight">
                      {ALL_VILLAS[0].title}
                    </h3>
                  </div>
                  
                  <div className="text-right">
                    <span className="block text-[8px] uppercase tracking-wider text-stone-400">From</span>
                    <span className="font-serif text-xl font-bold text-luxury-accent">${ALL_VILLAS[0].pricePerNight}</span>
                    <span className="text-[10px] text-stone-400"> / night</span>
                  </div>
                </div>

                <div className="bg-white/[0.02] border border-white/[0.06] backdrop-blur-md p-3.5 rounded-xl rounded-b-lg flex justify-between items-center text-xs font-sans text-stone-300">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-luxury-accent fill-luxury-accent" />
                    <span className="font-bold text-white text-sm">{ALL_VILLAS[0].rating}</span>
                    <span className="text-[10px] text-stone-400">({ALL_VILLAS[0].reviewCount} luxury audits)</span>
                  </div>
                  
                  <span className="text-luxury-accent group-hover:translate-x-1.5 transition-transform text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-1">
                    Request Lock <Lock className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Distinctive Showcase of the Elite Registry Portfolio */}
      <section id="escapes" className="relative z-10 py-24 px-6 md:px-16 border-t border-white/[0.03] bg-stone-950">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Section subtitle */}
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/[0.04] pb-8">
            <div className="space-y-3 max-w-xl text-left">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-luxury-accent font-extrabold">
                <div className="w-2 h-2 rounded-full bg-luxury-accent" />
                Sovereign Sanctuaries Portfolio
              </div>
              <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                Architectural Isolation & Stillness
              </h2>
            </div>
            <p className="font-sans text-stone-400 text-xs sm:text-sm max-w-sm leading-relaxed text-left">
              Each estate is fully vetted and audited under tight security rules. Complete offline reservations, direct helipads, and cliffside private terraces.
            </p>
          </div>

          {/* Villa Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredVillas.map((villa, index) => (
              <motion.div
                key={villa.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-stone-900/40 rounded-2xl border border-white/[0.05] overflow-hidden smooth-shadow group hover:border-luxury-accent/30 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image layout container */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={villa.mainImage}
                    alt={villa.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3s] ease-out select-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />
                  
                  {/* Category badging */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-stone-950/80 backdrop-blur-md text-luxury-accent text-[8px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded border border-luxury-accent/15">
                      {villa.featuredTag || 'Sovereign Haven'}
                    </span>
                  </div>

                  <div className="absolute bottom-4 right-4">
                    <div className="bg-stone-950/80 backdrop-blur-md px-2.5 py-1 rounded text-stone-200 text-[10px] font-sans flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-luxury-accent fill-luxury-accent" />
                      <span className="font-bold text-white">{villa.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Info block */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-6 text-left">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-widest text-stone-400 font-sans block">{villa.location}</span>
                    <h3 className="font-serif text-xl font-bold text-white tracking-tight group-hover:text-luxury-accent transition-colors">
                      {villa.name}
                    </h3>
                    <p className="font-sans text-stone-400 text-xs line-clamp-2 leading-relaxed">
                      {villa.description}
                    </p>
                  </div>

                  {/* Amenities highlights */}
                  <div className="flex gap-1.5 flex-wrap">
                    {villa.amenities.slice(0, 3).map((am) => (
                      <span key={am.id} className="text-[9px] uppercase tracking-wider text-stone-300 bg-white/[0.02] border border-white/[0.05] px-2 py-0.5 rounded-full font-serif">
                        {am.name}
                      </span>
                    ))}
                  </div>

                  {/* Fee bar */}
                  <div className="pt-4 border-t border-white/[0.04] flex justify-between items-center bg-stone-950/30 -mx-6 -mb-6 p-6 rounded-b-2xl">
                    <div>
                      <span className="block text-[8px] uppercase tracking-widest text-stone-400">NIGHTLY TOKEN</span>
                      <p className="font-serif text-white font-bold text-lg">
                        ${villa.pricePerNight} <span className="text-[10px] text-stone-400 font-sans font-normal">/ night</span>
                      </p>
                    </div>

                    <button
                      onClick={() => openSecureRegistry(`To request a luxury reservation at ${villa.name}, kindly authenticate access.`)}
                      className="bg-luxury-accent hover:bg-[#ecd074] text-stone-950 font-sans text-[9px] uppercase font-bold tracking-[0.18em] px-4 py-3.5 rounded transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Request Reservation</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Sovereign Lifestyle Experiences Section */}
      <section id="experiences" className="relative z-10 py-24 px-6 md:px-16 border-t border-white/[0.03] bg-stone-900/10">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-4">
            <span className="text-luxury-accent font-serif text-xs uppercase tracking-widest block font-semibold">
              The Uncompromised Experience Standard
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-white">
              Sovereign Lifestyle Services
            </h2>
            <p className="font-sans text-stone-400 text-xs sm:text-sm leading-relaxed">
              We curate a universe of quiet, highly custom, slow travel elements. Every reservation is paired with pre-allocated local luxuries.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {EXPERIENCES.map((exp, idx) => {
              const Icon = exp.icon;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-stone-900/20 border border-white/[0.04] hover:border-luxury-accent/25 p-8 rounded-2xl space-y-4 transition-all duration-300 text-left"
                >
                  <div className="w-10 h-10 rounded-xl bg-luxury-accent/5 border border-luxury-accent/20 flex items-center justify-center text-luxury-accent">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-stone-100">{exp.title}</h4>
                  <p className="font-sans text-xs text-stone-400 leading-relaxed">
                    {exp.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Elegant Contact & Desk Coordinates Section */}
      <section id="contacts" className="relative z-10 py-20 px-6 md:px-16 border-t border-white/[0.03] bg-stone-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="text-luxury-accent font-serif text-xs uppercase tracking-widest block font-semibold">
              Desks of Ethereal Retreats
            </span>
            <h3 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-white leading-tight">
              A private connection <br />for sovereign accounts
            </h3>
            <p className="font-sans text-stone-400 text-xs sm:text-sm leading-relaxed max-w-md">
              For security, verification, customized credentials, or to request a dedicated offshore ledger, our private desks stand at absolute attention 24 hours a day.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Account Support Coordinates Card */}
            <div className="bg-stone-900/30 border border-white/[0.04] p-8 rounded-2xl space-y-4 text-left hover:border-luxury-accent/20 transition-all duration-300">
              <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-accent font-bold block">
                Accounts & Registration Desk
              </span>
              <p className="font-sans text-xs text-stone-400 leading-relaxed">
                Coordinate digital passcodes, secure biometric overrides, multi-party ledger listings, and secure verification queries.
              </p>
              <div className="pt-2">
                <a 
                  href="mailto:registry@etherealretreats.com" 
                  className="font-mono text-xs text-white hover:text-luxury-accent transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-luxury-accent" />
                  <span>registry@etherealretreats.com</span>
                </a>
              </div>
            </div>

            {/* General Inquiry Coordinates Card */}
            <div className="bg-stone-900/30 border border-white/[0.04] p-8 rounded-2xl space-y-4 text-left hover:border-luxury-accent/20 transition-all duration-300">
              <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-accent font-bold block">
                Sovereign Concierge Desk
              </span>
              <p className="font-sans text-xs text-stone-400 leading-relaxed">
                Request custom Riva yacht itineraries, helicopter coordinate clearance, private culinary staffing, and location isolation audits.
              </p>
              <div className="pt-2">
                <a 
                  href="mailto:concierge@etherealretreats.com" 
                  className="font-mono text-xs text-white hover:text-luxury-accent transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-luxury-accent" />
                  <span>general@etherealretreats.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Authentic Verification Modal / Drawer Code */}
      <AnimatePresence>
        {isLoginModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="fixed inset-0 bg-stone-950/90 backdrop-blur-xl"
              onClick={() => {
                if (!isVerifying) setIsLoginModalOpen(false);
              }}
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 30 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-stone-900/85 backdrop-blur-2xl p-8 max-w-md w-full rounded-2xl border border-white/[0.08] smooth-shadow text-center z-10 space-y-6"
            >
              
              {/* Close button */}
              {!isVerifying && (
                <button
                  onClick={() => setIsLoginModalOpen(false)}
                  className="absolute top-5 right-5 text-stone-400 hover:text-white p-1 rounded-full hover:bg-white/[0.04] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              )}

              <AnimatePresence mode="wait">
                {!isVerifying ? (
                  <motion.div
                    key="login-form-pane"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 text-left"
                  >
                    <div className="text-center space-y-2">
                      <div className="flex justify-center mb-1">
                        <Lock className="w-8 h-8 text-luxury-accent animate-pulse" />
                      </div>
                      <span className="font-serif text-[10px] uppercase tracking-widest text-luxury-accent font-extrabold block">
                        Exclusive Archival Core
                      </span>
                      <h3 className="font-serif text-2xl font-bold tracking-tight text-stone-100">
                        Sanctuary Access Registry
                      </h3>
                      <p className="font-sans text-[11px] text-stone-400 max-w-xs mx-auto text-center">
                        {customLoginReason || "Kindly authorize with your credentials to explore private estates and request itineraries."}
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="flex flex-col gap-1.5 relative">
                        <label className="text-[9px] uppercase tracking-widest font-sans font-bold text-stone-400 pl-1">
                          Secure Registry Email (Required)
                        </label>
                        <div className="relative">
                          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500 pointer-events-none flex items-center">
                            <Mail className="w-4 h-4" />
                          </div>
                          <input
                            type="email"
                            placeholder="your@luxuryarchive.com"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-stone-950/75 border border-white/10 hover:border-white/20 focus:border-luxury-accent rounded-lg py-3.5 pl-10 pr-4 text-xs font-sans text-stone-100 placeholder-stone-600 focus:outline-none transition-all duration-300"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5 relative">
                        <label className="text-[9px] uppercase tracking-widest font-sans font-bold text-stone-400 pl-1">
                          Security Passcode / Password (Required)
                        </label>
                        <div className="relative">
                          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500 pointer-events-none flex items-center">
                            <Lock className="w-4 h-4" />
                          </div>
                          <input
                            type="password"
                            placeholder="••••••••••••"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-stone-950/75 border border-white/10 hover:border-white/20 focus:border-luxury-accent rounded-lg py-3.5 pl-10 pr-4 text-xs font-sans text-stone-100 placeholder-stone-600 focus:outline-none transition-all duration-300"
                          />
                        </div>
                      </div>

                      <div className="pt-2 space-y-3">
                        <button
                          type="submit"
                          disabled={!email.trim() || !password.trim()}
                          className="w-full group bg-luxury-accent disabled:opacity-40 hover:bg-[#ebd074] text-stone-950 font-sans text-xs uppercase tracking-[0.2em] font-bold py-4 rounded-lg shadow-xl cursor-pointer transition-all duration-300 active:scale-98 flex items-center justify-center gap-2"
                        >
                          <span>Authorize Sanctuary Access</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>

                        <div className="relative flex py-2 items-center">
                          <div className="flex-grow border-t border-white/[0.05]"></div>
                          <span className="flex-shrink mx-3 text-stone-600 text-[9px] uppercase tracking-widest font-bold">OR REGISTER WITH</span>
                          <div className="flex-grow border-t border-white/[0.05]"></div>
                        </div>

                        {/* Social Buttons Grid */}
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => handleSocialLogin('google')}
                            className="bg-transparent hover:bg-white/[0.03] border border-white/10 hover:border-white/25 text-white font-sans text-[10px] uppercase font-bold tracking-widest py-3.5 rounded-lg cursor-pointer transition-all active:scale-98 flex items-center justify-center gap-2 group"
                          >
                            <svg className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
                            </svg>
                            <span className="text-[10px] uppercase tracking-wider font-semibold text-stone-200">Google</span>
                          </button>
                          
                          <button
                            type="button"
                            onClick={() => handleSocialLogin('facebook')}
                            className="bg-transparent hover:bg-white/[0.03] border border-white/10 hover:border-white/25 text-white font-sans text-[10px] uppercase font-bold tracking-widest py-3.5 rounded-lg cursor-pointer transition-all active:scale-98 flex items-center justify-center gap-2 group"
                          >
                            <svg className="w-4 h-4 text-[#1877F2] fill-current shrink-0 transition-transform group-hover:scale-110" viewBox="0 0 24 24">
                              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                            </svg>
                            <span className="text-[10px] uppercase tracking-wider font-semibold text-stone-200">Facebook</span>
                          </button>
                        </div>

                        <div className="relative flex py-1 items-center">
                          <div className="flex-grow border-t border-white/[0.03]"></div>
                          <span className="flex-shrink mx-3 text-stone-700 text-[8px] uppercase tracking-widest font-bold">OR CONTINUING AS GUEST</span>
                          <div className="flex-grow border-t border-white/[0.03]"></div>
                        </div>

                        <button
                          type="button"
                          onClick={handleGuestEnter}
                          className="w-full bg-transparent hover:bg-white/[0.03] border border-white/10 hover:border-white/25 text-white font-sans text-xs uppercase tracking-widest font-semibold py-4 rounded-lg cursor-pointer transition-all active:scale-98 flex items-center justify-center gap-2"
                        >
                          <span>Establish Guest Profile</span>
                          <ShieldCheck className="w-4 h-4 text-luxury-accent" />
                        </button>
                      </div>
                    </form>
                  </motion.div>
                ) : (
                  /* Elegant Cinematic Loading Animation */
                  <motion.div
                    key="login-loading-pane"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-[340px] flex flex-col justify-between items-center text-center"
                  >
                    <div className="mt-8 flex flex-col items-center">
                      <div className="relative w-16 h-16 flex items-center justify-center">
                        <div className="absolute inset-0 rounded-full border-2 border-stone-800" />
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                          className="absolute inset-0 rounded-full border-2 border-t-luxury-accent border-r-transparent border-b-transparent border-l-transparent"
                        />
                        <Compass className="w-6 h-6 text-luxury-accent animate-pulse" />
                      </div>
                    </div>

                    <div className="space-y-3 pb-8">
                      <span className="font-serif text-[10px] tracking-[0.25em] uppercase text-luxury-accent font-semibold animate-pulse block">
                        Establishing Connection
                      </span>
                      
                      <div className="h-10 px-4">
                        <AnimatePresence mode="wait">
                          <motion.p
                            key={verificationStep}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.3 }}
                            className="font-sans text-xs text-stone-400 max-w-xs leading-relaxed"
                          >
                            {getVerificationSteps()[verificationStep]}
                          </motion.p>
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Gorgeous Footer */}
      <footer className="relative z-10 px-8 py-10 border-t border-white/[0.04] text-center text-[10px] text-stone-500 font-sans tracking-widest mt-auto bg-stone-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p>© 2026 Ethereal Retreats Ltd. Secure registry gateway and token protocols active.</p>
          <div className="flex gap-4">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-luxury-accent" /> TLS Cryptographic Secure Audit
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
