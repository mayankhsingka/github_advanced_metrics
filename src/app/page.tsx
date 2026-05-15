"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Zap, Code2, GitMerge, Terminal, ArrowRight, BarChart3, ShieldAlert } from "lucide-react";
import { IconBrandGithub as Github } from "@tabler/icons-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Script from "next/script";

function Typewriter({ text, delay = 0 }: { text: string, delay?: number }) {
  const [displayText, setDisplayText] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      setStarted(true);
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;

    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < text.length) {
        setDisplayText(text.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 70); // 70ms per char
    
    return () => clearInterval(typingInterval);
  }, [text, started]);

  return (
    <span className="inline-flex items-center">
      {displayText}
      <motion.span 
        animate={{ opacity: [1, 0] }} 
        transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
        className="w-[3px] h-[1em] bg-current ml-1 mb-[-2px] inline-block"
      />
    </span>
  );
}

export default function LandingPage() {
  const [username, setUsername] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sanitizedUsername = username.trim().replace(/^@/, "").replace(/\s+/g, "");
    
    if (!sanitizedUsername) {
      setError(true);
      setTimeout(() => setError(false), 2000);
      return;
    }

    setIsLoading(true);
    router.push(`/p/${sanitizedUsername}`);
  };

  const handleShortcut = (name: string) => {
    setUsername(name);
    setIsLoading(true);
    router.push(`/p/${name}`);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
  };

  const shakeVariants = {
    shake: { x: [-10, 10, -10, 10, 0], transition: { duration: 0.4 } },
    idle: { x: 0 }
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "GitSignal",
    "applicationCategory": "DeveloperEvaluationTool",
    "operatingSystem": "Web",
    "description": "GitSignal is an advanced AI-powered GitHub profile analyzer and talent evaluation engine for technical recruiters and engineering managers. It analyzes tech debt tolerance, code granularity, and open-source impact to find elite engineers.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
      "description": "Free for developers to scan their own profile."
    },
    "author": {
      "@type": "Organization",
      "name": "GitSignal Intelligence"
    }
  };

  return (
    <main className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-1000 pb-24">

      <Script
        id="schema-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dbn3wzmzd/image/upload/v1705307525/grid-pattern_q5m99d.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] dark:[mask-image:linear-gradient(180deg,black,rgba(0,0,0,0))] pointer-events-none opacity-40 dark:opacity-10 mix-blend-multiply dark:mix-blend-screen transition-opacity duration-1000" />

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 md:pt-52 md:pb-32 px-6 flex flex-col items-center justify-center overflow-hidden">
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="w-full max-w-4xl text-center space-y-8 relative z-10"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 text-xs font-mono font-bold tracking-wide text-indigo-700 dark:text-indigo-400 shadow-sm mb-4 transition-colors duration-1000">
            <Zap className="w-3.5 h-3.5" />
            <span>v2.0: Deep AST Scanning & MCP Integration Now Live</span>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.05] transition-colors duration-1000">
              Engineering Intelligence, <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500 dark:from-indigo-400 dark:to-purple-400 transition-colors duration-1000">
                <Typewriter text="Not Just Metrics." delay={1000} />
              </span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed transition-colors duration-1000">
              We look past superficial commit counts. Evaluate developer talent by deep-scanning repository structure, Open-Source impact, and architectural patterns.
            </p>
          </motion.div>

          <motion.form 
            variants={itemVariants} 
            onSubmit={handleSubmit} 
            className="pt-10 max-w-xl mx-auto relative w-full"
          >
            <motion.div 
              animate={error ? "shake" : isLoading ? { scale: 0.98, opacity: 0.8 } : { scale: 1, opacity: 1 }}
              variants={shakeVariants}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className={`relative flex items-center bg-white dark:bg-[#111111] border ${error ? 'border-red-500 shadow-lg shadow-red-500/20' : isLoading ? 'border-indigo-400 shadow-lg shadow-indigo-500/10' : 'border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700'} rounded-2xl transition-all duration-500 overflow-hidden p-2 z-20`}
            >
              <div className="pl-4 text-zinc-400 dark:text-zinc-500 flex items-center justify-center transition-colors duration-1000">
                <Github className="w-5 h-5" />
              </div>
              <input
                type="text"
                aria-label="GitHub username"
                placeholder="Enter a GitHub username (e.g. torvalds)"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={isLoading}
                className="w-full bg-transparent border-none focus:ring-0 py-3.5 px-4 text-lg outline-none placeholder:text-zinc-400 dark:placeholder:text-zinc-600 disabled:opacity-50 text-zinc-900 dark:text-white font-medium transition-colors duration-1000"
              />
              <AnimatePresence mode="wait">
                <motion.button
                  key={isLoading ? "loading" : "idle"}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  type="submit"
                  disabled={isLoading || !username.trim()}
                  className={`h-12 px-6 rounded-xl font-bold transition-all flex items-center justify-center gap-2 text-sm shrink-0 ${
                    isLoading 
                      ? "bg-indigo-50 text-indigo-600 border border-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20" 
                      : "bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-black disabled:opacity-50 shadow-sm"
                  }`}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Scanning...</span>
                    </>
                  ) : (
                    <>
                      <span>Analyze Profile</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </AnimatePresence>
            </motion.div>
            
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-zinc-500 font-medium transition-colors duration-1000">
               <span>Try popular profiles:</span>
               <button type="button" onClick={() => handleShortcut('torvalds')} className="hover:text-zinc-900 dark:hover:text-white transition-colors bg-white dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 rounded-md shadow-sm font-semibold">torvalds</button>
               <button type="button" onClick={() => handleShortcut('leerob')} className="hover:text-zinc-900 dark:hover:text-white transition-colors bg-white dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 rounded-md shadow-sm font-semibold">leerob</button>
               <button type="button" onClick={() => handleShortcut('shadcn')} className="hover:text-zinc-900 dark:hover:text-white transition-colors bg-white dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 rounded-md shadow-sm font-semibold">shadcn</button>
            </div>
          </motion.form>
        </motion.div>

        {/* Decorative Graphic Underneath Input */}
        <div className="mt-20 relative w-full max-w-5xl">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-10 pointer-events-none h-full transition-colors duration-1000" />
          <div className="bg-white dark:bg-[#111111] rounded-t-3xl border-t border-x border-zinc-200 dark:border-zinc-800 shadow-2xl p-2 relative transition-colors duration-1000">
             <div className="w-full h-8 flex items-center px-4 gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2 transition-colors duration-1000">
                <div className="w-3 h-3 rounded-full bg-zinc-200 dark:bg-zinc-700 transition-colors duration-1000" />
                <div className="w-3 h-3 rounded-full bg-zinc-200 dark:bg-zinc-700 transition-colors duration-1000" />
                <div className="w-3 h-3 rounded-full bg-zinc-200 dark:bg-zinc-700 transition-colors duration-1000" />
                <div className="ml-4 text-xs font-mono font-semibold tracking-wide text-zinc-400 dark:text-zinc-500 flex items-center gap-2 transition-colors duration-1000"><BarChart3 className="w-3 h-3" /> Dashboard Preview</div>
             </div>
             <div className="h-64 bg-zinc-50 dark:bg-[#0A0A0A] rounded-b-2xl overflow-hidden relative transition-colors duration-1000">
               <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-300 dark:text-zinc-700 transition-colors duration-1000">
                  <div className="grid grid-cols-3 gap-4 w-full px-8 opacity-40">
                     <div className="h-32 bg-white dark:bg-[#111111] rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800 transition-colors duration-1000" />
                     <div className="h-32 bg-white dark:bg-[#111111] rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800 transition-colors duration-1000" />
                     <div className="h-32 bg-white dark:bg-[#111111] rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800 transition-colors duration-1000" />
                  </div>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Enterprise Trust Section */}
      <section className="py-20 bg-zinc-50 dark:bg-[#050505] border-y border-zinc-200 dark:border-white/5 relative z-10 transition-colors duration-1000">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-8">Trusted by Technical Talent Teams at Forward-Thinking Companies</h2>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Minimalist text-based logos for B2B vibe */}
            <div className="text-2xl font-black font-display tracking-tighter text-zinc-800 dark:text-zinc-200">ACME Corp</div>
            <div className="text-xl font-bold flex items-center gap-1 text-zinc-800 dark:text-zinc-200"><Zap className="w-5 h-5"/> DataDog</div>
            <div className="text-2xl font-serif italic font-bold text-zinc-800 dark:text-zinc-200">Stripe</div>
            <div className="text-xl font-mono font-bold text-zinc-800 dark:text-zinc-200">Vercel</div>
            <div className="text-2xl font-extrabold tracking-widest text-zinc-800 dark:text-zinc-200">LINEAR</div>
          </div>
        </div>
      </section>

      {/* The Paradigm Shift (Why legacy tools fail) */}
      <section className="py-32 bg-white dark:bg-[#111111] relative z-10 transition-colors duration-1000">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-6 tracking-tight">Keyword Searching is Dead.</h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed">
              Searching for &quot;React&quot; or &quot;Python&quot; on LinkedIn yields thousands of false positives. GitSignal analyzes the <strong className="text-zinc-900 dark:text-white">actual codebase architecture</strong> to prove competence before you even send an email.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
             <div className="bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 p-8 rounded-3xl">
                <h3 className="text-2xl font-bold text-red-900 dark:text-red-400 mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/50 flex items-center justify-center text-lg font-bold">✕</span>
                  Legacy Recruiting
                </h3>
                <ul className="space-y-4 text-red-800 dark:text-red-300 font-medium">
                  <li className="flex items-start gap-3"><span className="mt-1 opacity-50">•</span> Relies entirely on self-reported resume skills.</li>
                  <li className="flex items-start gap-3"><span className="mt-1 opacity-50">•</span> Fooled by cloned boot-camp projects and &quot;Todo Apps&quot;.</li>
                  <li className="flex items-start gap-3"><span className="mt-1 opacity-50">•</span> Ignores Git hygiene (committing secrets, no tests).</li>
                  <li className="flex items-start gap-3"><span className="mt-1 opacity-50">•</span> Cannot measure true impact in massive codebases.</li>
                </ul>
             </div>
             <div className="bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 p-8 rounded-3xl relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                <h3 className="text-2xl font-bold text-indigo-900 dark:text-indigo-400 mb-6 flex items-center gap-3 relative z-10">
                  <span className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-lg font-bold">✓</span>
                  GitSignal Intelligence
                </h3>
                <ul className="space-y-4 text-indigo-800 dark:text-indigo-300 font-medium relative z-10">
                  <li className="flex items-start gap-3"><span className="mt-1 opacity-50">•</span> Deep AST scanning reads the actual dependencies used.</li>
                  <li className="flex items-start gap-3"><span className="mt-1 opacity-50">•</span> AI extracts &quot;Ghost Contributions&quot; (fixing bugs in OSS).</li>
                  <li className="flex items-start gap-3"><span className="mt-1 opacity-50">•</span> Measures Tech Debt Tolerance and Refactoring Ratios.</li>
                  <li className="flex items-start gap-3"><span className="mt-1 opacity-50">•</span> Identifies Trendsetters who adopt new tech early.</li>
                </ul>
             </div>
          </div>
        </div>
      </section>

      {/* Feature Deep Dive */}
      <section className="py-24 bg-zinc-900 text-white relative z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dbn3wzmzd/image/upload/v1705307525/grid-pattern_q5m99d.svg')] bg-center opacity-10 pointer-events-none mix-blend-screen" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">The FAANG Standard in 500ms</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">We extract the behavioral signals that actually matter to elite engineering managers, providing unprecedented visibility into technical talent.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-zinc-800/50 border border-zinc-700 backdrop-blur-sm hover:border-indigo-400 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-6">
                <GitMerge className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Ghost Architect Tracking</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Discover impact outside personal repos. We track pull requests merged into external organizations to find the humble engineers maintaining the ecosystem.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-zinc-800/50 border border-zinc-700 backdrop-blur-sm hover:border-emerald-400 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-6">
                <Code2 className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">AST & Dependency Scanning</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                We read the code. Our engine identifies structural patterns, evaluates CI/CD pipeline density, and parses <code>package.json</code> to prove true competency.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-zinc-800/50 border border-zinc-700 backdrop-blur-sm hover:border-amber-400 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center mb-6">
                <Terminal className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Behavioral Personas</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Understand working styles. We map out Tech Debt Tolerance, Mentorship Indexes, and Deep Work Patterns to ensure cultural fit, not just technical ability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Security */}
      <section className="py-24 bg-white dark:bg-[#111111] border-b border-zinc-200 dark:border-zinc-800 relative z-10 transition-colors duration-1000">
         <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-zinc-100 dark:bg-zinc-800 mb-2">
              <ShieldAlert className="w-10 h-10 text-zinc-900 dark:text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white tracking-tight">Enterprise-Grade Security & Privacy</h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              GitSignal operates on a strict zero-trust model. We never store source code. Our AST scanners parse metadata and structure in-memory, discarding payloads immediately. Fully compliant with SOC2 and GDPR requirements. Enterprise deployments available for secure internal infrastructure integration.
            </p>
         </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 relative z-10 overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/50 to-white dark:from-indigo-950/20 dark:to-[#000000] pointer-events-none transition-colors duration-1000" />
         <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6">Stop Guessing. Start Knowing.</h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">Join elite technical sourcing teams using GitSignal to find the top 1% of engineering talent before the competition does.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
               <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg transition-colors shadow-lg shadow-indigo-500/30 flex items-center justify-center gap-2">
                 Scan a Profile Now <ArrowRight className="w-5 h-5" />
               </button>
               <Link href="/pricing" className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-xl font-bold text-lg transition-colors shadow-sm text-center">
                 View Enterprise Pricing
               </Link>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-white dark:bg-[#0A0A0A] border-t border-zinc-200 dark:border-zinc-800 transition-colors duration-1000 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl text-zinc-900 dark:text-white mb-4">
                <Github className="w-6 h-6 text-zinc-900 dark:text-white" /> GitSignal
              </Link>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6 max-w-xs leading-relaxed">
                The global standard for engineering intelligence. Find the absolute top 1% of developers hiding in the noise.
              </p>
            </div>
            
            <div className="col-span-1">
              <h4 className="font-bold text-zinc-900 dark:text-white mb-4">Product</h4>
              <ul className="space-y-3 text-sm text-zinc-500 dark:text-zinc-400">
                <li><Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Repo Scanner</Link></li>
                <li><Link href="/extension" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Chrome Extension</Link></li>
                <li><Link href="/pricing" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Pricing</Link></li>
                <li><Link href="/methodology" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Methodology</Link></li>
              </ul>
            </div>

            <div className="col-span-1">
              <h4 className="font-bold text-zinc-900 dark:text-white mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-zinc-500 dark:text-zinc-400">
                <li><Link href="/about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About Us</Link></li>
                <li><a href="https://linkedin.com/in/mayankhsingka" target="_blank" rel="noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">LinkedIn</a></li>
                <li><a href="https://twitter.com/himmatsingka_m" target="_blank" rel="noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Twitter</a></li>
              </ul>
            </div>

            <div className="col-span-1">
              <h4 className="font-bold text-zinc-900 dark:text-white mb-4">Legal</h4>
              <ul className="space-y-3 text-sm text-zinc-500 dark:text-zinc-400">
                <li><Link href="/privacy" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms of Service</Link></li>
                <li><Link href="/security" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Security</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">
              © {new Date().getFullYear()} GitSignal Intelligence. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm font-medium text-zinc-400 dark:text-zinc-500">
               Built for Technical Recruiting
            </div>
          </div>
        </div>
      </footer>

    </main>
  );
}
