'use client';

import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import SystemVisual from '@/components/SystemVisual';

const navigation = [
  { label: 'Challenge', href: '#problem' },
  { label: 'Approach', href: '#network' },
  { label: 'ICT Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Fleet Intelligence', href: '#fleet-intelligence' },
  { label: 'Development Stage', href: '#stage' },
];

function AxuloWordmark() {
  return (
    <span className="axulo-wordmark" aria-label="Axulo Technologies">
      <span className="axulo-wordmark-main">A<span className="axulo-x">X</span>ULO</span>
      <span className="axulo-wordmark-sub">TECHNOLOGIES</span>
    </span>
  );
}

export default function HeroSection() {
  return (
    <header id="top" className="hero-grid relative isolate min-h-[760px] overflow-hidden border-b border-white/[0.08]">
      <div className="hero-glow pointer-events-none absolute inset-0 -z-10" />
      <nav className="section-shell flex h-20 items-center justify-between border-b border-white/[0.08]">
        <a href="#top" aria-label="Axulo Technologies home" className="flex items-center">
          <AxuloWordmark />
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => <a key={item.href} href={item.href} className="text-xs text-slate-400 transition hover:text-white">{item.label}</a>)}
          <a href="#connect" className="rounded-full border border-blue-300/40 px-4 py-2.5 text-xs font-semibold text-blue-100 transition hover:bg-blue-300/10">Work with Axulo <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" /></a>
        </div>
        <a href="#connect" className="rounded-full border border-blue-300/40 px-3 py-2 text-xs font-semibold text-blue-100 md:hidden">Connect <ArrowUpRight className="ml-1 inline h-3 w-3" /></a>
      </nav>

      <div className="section-shell grid gap-14 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: 'easeOut' }}>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/[0.07] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-200">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-300" /> South African ICT & technology company
          </p>
          <h1 className="max-w-3xl text-[clamp(2.8rem,6vw,5.4rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
            Intelligence tracks <span className="text-blue-300">progress.</span>
          </h1>
          <p className="mt-7 max-w-xl text-xl font-medium leading-8 text-slate-200 md:text-2xl">
            ICT systems that connect assets, people and industries.
          </p>
          <p className="mt-4 max-w-xl text-base leading-8 text-slate-400">
            Axulo is an ICT company building software and connecting digital systems across industries. Our current primary product focus is fleet fuel intelligence for road freight, alongside early-stage research in travel-asset visibility and climate-risk intelligence.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#connect" className="inline-flex items-center gap-2 rounded-full bg-[#0072CE] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500">Work with Axulo <ArrowRight className="h-4 w-4" /></a>
            <a href="https://docs.google.com/forms/d/e/1FAIpQLSfef7oIh4iIDa2VXK5KsezyGsNDXLKHpnIg2SgVqgLLjzZCSw/viewform" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/[0.04]">Take the 4-minute survey <ArrowUpRight className="h-4 w-4" /></a>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-6 text-[10px] font-semibold tracking-[0.2em] text-slate-400">
            <span>TRACK</span><span className="text-[#0072CE]">•</span><span>ANALYSE</span><span className="text-[#0072CE]">•</span><span>OPTIMIZE</span>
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
