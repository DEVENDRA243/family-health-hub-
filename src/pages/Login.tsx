import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Instagram, Twitter } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import HowItWorks, { Step } from "@/components/ui/how-it-works";
import FeatureAccordionSection from "@/components/ui/feature-accordion-section";
import { SmartphoneDemoFrame } from "@/components/home/SmartphoneDemoFrame";

// --- Utility Components ---

const SectionWrapper = ({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) => {
  return (
    <section id={id} className={`relative w-full overflow-hidden ${className}`}>
      {children}
    </section>
  );
};

const InstrumentItalic = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span 
    className={`not-italic ${className}`} 
    style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}
  >
    {children}
  </span>
);

// --- Video Crossfade Component ---

const CinematicVideo = ({ src, className = "", delay = 0 }: { src: string; className?: string; delay?: number }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId: number;
    const fadeDuration = 0.5; // seconds

    const handleUpdate = () => {
      const { currentTime, duration } = video;
      if (duration > 0) {
        if (currentTime < fadeDuration) {
          // Fade in
          setOpacity(currentTime / fadeDuration);
        } else if (duration - currentTime < fadeDuration + 0.05) {
          // Fade out (slight buffer to ensure transition before end)
          setOpacity((duration - currentTime - 0.05) / fadeDuration);
        } else {
          setOpacity(1);
        }
      }
      rafId = requestAnimationFrame(handleUpdate);
    };

    const onEnded = () => {
      setOpacity(0);
      setTimeout(() => {
        video.currentTime = 0;
        video.play();
      }, 100);
    };

    video.addEventListener("ended", onEnded);
    video.addEventListener("canplay", () => {
       setTimeout(() => video.play(), delay);
    });

    rafId = requestAnimationFrame(handleUpdate);

    return () => {
      cancelAnimationFrame(rafId);
      video.removeEventListener("ended", onEnded);
    };
  }, [delay]);

  return (
    <video
      ref={videoRef}
      src={src}
      aria-label="Family caregiving ambient background video"
      className={`${className} transition-opacity duration-100 ease-linear`}
      style={{ opacity }}
      muted
      autoPlay
      playsInline
      preload="none"
    />
  );
};

// --- Main Page Component ---

export default function Login() {
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      }
    });
    if (error) toast.error(error.message);
  };

  return (
    <div className="bg-black text-white min-h-screen selection:bg-white/20">
      
      {/* SECTION 1: HERO */}
      <SectionWrapper className="min-h-screen flex flex-col relative justify-between">
        {/* Ambient Dark Gradient Backdrop (Replaced Heavy Background Video) */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-emerald-500/10 blur-[130px]" />
          <div className="absolute bottom-1/4 right-1/4 translate-x-1/3 translate-y-1/3 w-[600px] h-[600px] rounded-full bg-teal-500/10 blur-[150px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.08),rgba(0,0,0,0))]" />
        </div>

        {/* Navbar */}
        <nav className="fixed top-6 md:top-8 left-1/2 -translate-x-1/2 w-full max-w-5xl z-50 px-2 md:px-6">
          <div className="liquid-glass rounded-full px-2.5 md:px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-8 transition-all">
              <div className="flex items-center gap-1 md:gap-2 cursor-pointer shrink-0" onClick={() => navigate("/")}>
                <img src="/favicon.png" alt="Family Hub Logo" className="w-5 h-5 md:w-6 md:h-6 object-contain" />
                <span className="font-bold text-xs md:text-sm tracking-[0.1em] md:tracking-[0.2em] uppercase">Family Hub</span>
              </div>
              <div className="hidden md:flex items-center gap-8 text-[10px] tracking-[0.2em] font-bold uppercase text-white/40">
                <a href="#about" className="hover:text-white transition-colors">Mission</a>
                <a href="#featured" className="hover:text-white transition-colors">Capabilities</a>
                <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
                <a href="#philosophy" className="hover:text-white transition-colors">Safety</a>
              </div>
            </div>
            <div className="flex items-center gap-1.5 md:gap-4">
              <button 
                onClick={() => navigate("/join")}
                className="liquid-glass rounded-full px-2.5 md:px-6 py-2.5 text-[9px] md:text-[10px] tracking-[0.05em] md:tracking-[0.2em] font-bold uppercase hover:bg-white/5 transition"
              >
                Join Family
              </button>
              <button 
                onClick={handleGoogleLogin}
                className="liquid-glass rounded-full px-2.5 md:px-6 py-2.5 text-[9px] md:text-[10px] tracking-[0.05em] md:tracking-[0.2em] font-bold uppercase hover:bg-white/5 transition whitespace-nowrap"
              >
                Login
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Content: Two-column layout with Text on Left and Realistic Smartphone Demo Frame on Right */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pt-28 sm:pt-36 md:pt-40 pb-16 flex-1 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-14 animate-in fade-in duration-500">
          {/* Left Column: Heading, Subtext & Action Buttons */}
          <div className="flex-1 text-center lg:text-left space-y-6 md:space-y-8 max-w-2xl">
            {/* Live Release Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-md text-[11px] font-bold uppercase tracking-widest text-emerald-400 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              <span>Official Release v2.0 • Intelligent Family Care</span>
            </div>

            <h1 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tight leading-[1.05] text-white"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Stop the chaos of <InstrumentItalic>caregiving.</InstrumentItalic>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-white/80 leading-relaxed font-light tracking-wide">
              Whether you're managing your parents' complex medications or your kids' allergies, Family Hub uses AI to organize it all in one secure dashboard. Never miss a dose again.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={handleGoogleLogin}
                className="px-6 py-3.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/30 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
              <button
                onClick={() => navigate("/join")}
                className="liquid-glass rounded-full px-6 py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-white/10 transition-all text-white/90 border border-white/15 cursor-pointer"
              >
                Join Care Circle
              </button>
            </div>

            {/* Feature Trust Badges */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-[11px] font-medium text-white/50 border-t border-white/10">
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-400">🛡️</span> 100% Private & HIPAA Aware
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-400">⚡</span> Instant Cloud Sync
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-400">📱</span> iOS & Android Ready
              </span>
            </div>
          </div>

          {/* Right Column: The Realistic Smartphone Demo Frame */}
          <div className="flex-1 flex justify-center lg:justify-end w-full max-w-md lg:max-w-none">
            <SmartphoneDemoFrame />
          </div>
        </div>

        {/* Social Icons */}
        <div className="relative z-10 flex justify-center pb-8 gap-3 md:gap-4 scale-90 md:scale-100">
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="liquid-glass rounded-full p-4 text-white/60 hover:text-white hover:bg-white/5 transition"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5" />
          </motion.button>
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="liquid-glass rounded-full p-4 text-white/60 hover:text-white hover:bg-white/5 transition"
            aria-label="Twitter"
          >
            <Twitter className="w-5 h-5" />
          </motion.button>
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="liquid-glass rounded-full p-4 text-white/60 hover:text-white hover:bg-white/5 transition"
            aria-label="Family Health Hub"
          >
            <img src="/favicon.png" alt="FamilyHealth Hub Logo Icon" className="w-5 h-5 object-contain opacity-60" />
          </motion.button>
        </div>
      </SectionWrapper>

      {/* SECTION 2: ABOUT */}
      <AboutSection />

      {/* SECTION 3: CAPABILITIES ACCORDION */}
      <CapabilitiesSection />

      {/* SECTION 4: HOW IT WORKS */}
      <HowItWorksSection />

      {/* SECTION 5: PHILOSOPHY */}
      <PhilosophySection />

      {/* FOOTER */}
      <LandingFooter />
    </div>
  );
}

// --- Section Components ---

function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="about" className="pt-32 md:pt-44 pb-12 md:pb-20 px-6 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.03)_0%,_transparent_70%)] text-center md:text-left">
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.p 
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-white/40 text-xs md:text-sm tracking-widest uppercase mb-8 md:mb-12"
        >
          THE PROBLEM
        </motion.p>
        <motion.h2 
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight max-w-5xl mb-8 mx-auto md:mx-0"
        >
          You shouldn't have to be a <br className="hidden md:block" /> 
          medical expert to keep your <InstrumentItalic className="text-white/60">family safe.</InstrumentItalic>
        </motion.h2>
      </div>
    </SectionWrapper>
  );
}

function CapabilitiesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="featured" className="py-20 md:py-32 px-6 bg-black text-white relative border-t border-white/5">
      <div ref={ref} className="max-w-6xl mx-auto mb-12 text-center md:text-left">
        <motion.p
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-white/40 text-xs md:text-sm tracking-widest uppercase mb-4"
        >
          CORE CAPABILITIES
        </motion.p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.h2
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight text-white"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Explore Our <InstrumentItalic className="text-white/60">Capabilities.</InstrumentItalic>
          </motion.h2>
          <p className="text-white/60 text-sm md:text-base max-w-md leading-relaxed">
            Expand any category below to preview how intelligent prescription scanning, allergy detection, synchronized schedules, and emergency SOS safeguard your family circle.
          </p>
        </div>
      </div>

      <div className="dark max-w-2xl mx-auto">
        <FeatureAccordionSection />
      </div>
    </SectionWrapper>
  );
}


function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const familySteps: Step[] = [
    {
      title: "Create or Join Circle",
      description:
        "Sign up in seconds and establish your private care group, or connect with a 6-digit family invite code.",
      colorTheme: "orange",
    },
    {
      title: "Add Family Profiles",
      description:
        "Build member profiles for kids, parents, or seniors with medical conditions, blood groups, and emergency contacts.",
      colorTheme: "blue",
    },
    {
      title: "Schedule Daily Meds",
      description:
        "Enter prescriptions with exact time slots (morning, afternoon, night) and automated adherence tracking.",
      colorTheme: "purple",
    },
    {
      title: "AI Scan Pills & Reports",
      description:
        "Snap photos of prescription bottles or clinic lab reports. AI deciphers dosage schedules and medical jargon.",
      colorTheme: "orange",
    },
    {
      title: "Live Tracking & SOS",
      description:
        "Confirm taken doses in real time, monitor medicine stock refills, and broadcast instant GPS distress alerts.",
      colorTheme: "blue",
    },
  ];

  return (
    <SectionWrapper id="how-it-works" className="py-24 md:py-36 bg-black text-white relative border-t border-white/5">
      <div ref={ref} className="max-w-6xl mx-auto px-6 mb-12 text-center md:text-left">
        <motion.p
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-white/40 text-xs md:text-sm tracking-widest uppercase mb-4"
        >
          STEP-BY-STEP EXECUTION
        </motion.p>
        <motion.h2
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight text-white"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          How It <InstrumentItalic className="text-white/60">Works.</InstrumentItalic>
        </motion.h2>
        <p className="text-white/60 text-sm md:text-base mt-4 max-w-xl leading-relaxed">
          Follow these 5 streamlined steps to turn scattered medical notes and chaotic prescription routines into an automated, coordinated family care circle.
        </p>
      </div>

      <div className="dark">
        <HowItWorks features={familySteps} className="bg-transparent dark:bg-transparent" />
      </div>
    </SectionWrapper>
  );
}

function PhilosophySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="philosophy" className="py-24 md:py-40 px-6">
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.h2 
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tight mb-16 md:mb-24"
        >
          Your Family's <InstrumentItalic className="text-white/40">Safety Net</InstrumentItalic>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10 md:gap-20">
          <motion.div 
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-[2rem] md:rounded-3xl overflow-hidden aspect-[4/3] md:aspect-[4/3]"
          >
            <video 
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4"
              className="w-full h-full object-cover"
              muted autoPlay loop playsInline
              preload="none"
              aria-label="Family health synchronization in action video"
            />
          </motion.div>

          <motion.div 
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col justify-center gap-8 md:gap-12"
          >
            <div>
              <p className="text-white/40 text-[10px] md:text-xs tracking-widest uppercase mb-3 md:mb-4">REDUCE THE MENTAL LOAD</p>
              <p className="text-white/70 text-sm md:text-lg leading-relaxed">
                Caregiving shouldn't mean carrying a binder of medical records. We centralize everything so you can focus on loving your family, not managing their paperwork.
              </p>
            </div>
            <div className="w-full h-px bg-white/10" />
            <div>
              <p className="text-white/40 text-[10px] md:text-xs tracking-widest uppercase mb-3 md:mb-4">PREVENT MISTAKES</p>
              <p className="text-white/70 text-sm md:text-lg leading-relaxed">
                By organizing daily schedules and cross-checking allergies with AI, we help the "Head of the Family" prevent dangerous double-doses or allergic reactions.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function LandingFooter() {
  return (
    <footer className="w-full border-t border-white/10 bg-black/40 backdrop-blur-md py-12 px-6 text-white/60">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-lg">
              <img src="/favicon.png" alt="FamilyHealth Hub Logo" className="w-6 h-6 object-contain" />
              <span>FamilyHealth Hub</span>
            </div>
            <p className="text-xs text-white/50 max-w-sm leading-relaxed">
              Real-time family care coordination, synchronized medication tracking, and AI-assisted health report interpretation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-white/70">Platform</p>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link to="/join" className="hover:text-white transition-colors">
                  Join a Family Care Circle
                </Link>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Platform Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  How It Works Guide
                </a>
              </li>
              <li>
                <a href="mailto:support@familyhealthhub.app" className="hover:text-white transition-colors">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-white/70">Trust & Legal</p>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy & Data Security
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms of Service & Disclaimers
                </Link>
              </li>
              <li>
                <span className="text-[11px] text-emerald-400">
                  HIPAA & Privacy Conscious
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Medical Disclaimer Banner */}
        <div className="pt-6 border-t border-white/10 text-[11px] text-white/40 leading-relaxed">
          <p>
            <strong>Medical Disclaimer:</strong> FamilyHealth Hub is a personal digital organization tool designed to assist with family care coordination. It does not provide medical diagnosis, clinical advice, or emergency dispatch services. Always consult a certified healthcare professional regarding medical questions.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/40 pt-2">
          <p>© 2026 FamilyHealth Hub. All rights reserved.</p>
          <p>Designed with care for families everywhere.</p>
        </div>
      </div>
    </footer>
  );
}

