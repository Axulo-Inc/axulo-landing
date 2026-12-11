'use client';

import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Network } from 'lucide-react';
import SystemVisual from '@/components/SystemVisual';

const navigation = [
  { label: 'Problem', href: '#problem' },
  { label: 'Network', href: '#network' },
  { label: 'ICT Services', href: '#services' },\n  { label: 'Industries', href: '#industries' },
  { label: 'Vision', href: '#vision' },
];

export default function HeroSection() {
  return (
    <header id="top" className="hero-grid relative isolate min-h-[760px] overflow-hidden border-b border-white/[0.08]">
      <div className="hero-glow pointer-events-none absolute inset-0 -z-10" />
      <nav className="section-shell flex h-20 items-center justify-between border-b border-white/[0.08]">
        <a href="#top" aria-label="Axulo home" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-300/30 bg-blue-400/10 text-blue-200"><Network className="h-4 w-4" /></span>
          <span><span className="block text-base font-semibold tracking-[0.16em]">AXULO</span><span className="block text-[9px] tracking-[0.25em] text-slate-500">INTELLIGENCE SYSTEMS</span></span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => <a key={item.href} href={item.href} className="text-xs text-slate-400 transition hover:text-white">{item.label}</a>)}
          <a href="#connect" className="rounded-full border border-blue-300/40 px-4 py-2.5 text-xs font-semibold text-blue-100 transition hover:bg-blue-300/10">Partner with us <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" /></a>
        </div>
        <a href="#connect" className="rounded-full border border-blue-300/40 px-3 py-2 text-xs font-semibold text-blue-100 md:hidden">Connect <ArrowUpRight className="ml-1 inline h-3 w-3" /></a>
      </nav>

      <div className="section-shell grid gap-14 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: 'easeOut' }}>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/[0.07] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-200">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-300" /> ICT systems & digital solutions
          </p>
          <h1 className="max-w-3xl text-[clamp(2.8rem,6vw,5.4rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
            ICT that connects <span className="text-blue-300">industry and intelligence.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 md:text-lg">
            Axulo develops software, integrates ICT systems and builds connected digital solutions for organisations
            operating across mining, aviation, infrastructure and other industries.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#connect" className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-400">Partner with Axulo <ArrowRight className="h-4 w-4" /></a>
            <a href="#network" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/[0.04]">Explore our approach <ArrowDown className="h-4 w-4" /></a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs text-slate-500">
            <span>SOFTWARE & DIGITAL PLATFORMS</span><span>ICT SYSTEMS INTEGRATION</span><span>INDUSTRY SOLUTIONS</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}>
          <SystemVisual />
        </motion.div>
      </div>
      <div className="section-shell pb-7">
        <div className="flex items-center justify-between border-t border-white/[0.07] pt-5 text-[10px] uppercase tracking-[0.18em] text-slate-600">
          <span>Connect / Understand / Act</span><span>Mahikeng · South Africa</span>
        </div>
      </div>
    </header>
  );
}
