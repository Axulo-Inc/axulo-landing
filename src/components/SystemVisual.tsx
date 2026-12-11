'use client';

import { motion } from 'framer-motion';
import { Activity, Boxes, Cpu, Database, RadioTower, Route, ShieldCheck, Truck } from 'lucide-react';

const nodes = [
  { label: 'ASSETS', icon: Boxes, x: '8%', y: '19%' },
  { label: 'LOCATION', icon: RadioTower, x: '8%', y: '50%' },
  { label: 'OPERATIONS', icon: Truck, x: '8%', y: '81%' },
  { label: 'DATA LAYER', icon: Database, x: '50%', y: '50%', core: true },
  { label: 'ANALYTICS', icon: Activity, x: '92%', y: '25%' },
  { label: 'DECISIONS', icon: Route, x: '92%', y: '75%' },
];

export default function SystemVisual() {
  return (
    <div className="relative min-h-[390px] overflow-hidden rounded-3xl border border-white/10 bg-[#0b1826] p-6 shadow-2xl shadow-blue-950/30 sm:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.16),transparent_58%)]" />
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(148,163,184,.09)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,.09)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="relative flex items-center justify-between">
        <div><p className="text-[10px] font-semibold tracking-[0.2em] text-blue-200">AXULO / SYSTEM MAP</p><p className="mt-1 text-xs text-slate-500">A connected intelligence architecture</p></div>
        <span className="flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.06] px-2.5 py-1.5 text-[9px] uppercase tracking-widest text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Concept</span>
      </div>

      <div className="relative mx-auto mt-8 h-[260px] max-w-[520px]">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 520 260" fill="none" aria-hidden="true">
          <defs><linearGradient id="axulo-flow" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#38bdf8" stopOpacity=".25" /><stop offset="1" stopColor="#60a5fa" stopOpacity=".85" /></linearGradient></defs>
          <path d="M50 49 C125 49 155 130 260 130 S395 65 470 65 M50 130 H260 M50 211 C125 211 155 130 260 130 S395 195 470 195" stroke="url(#axulo-flow)" strokeWidth="1.5" strokeDasharray="5 7" />
          <circle cx="260" cy="130" r="67" stroke="#60a5fa" strokeOpacity=".12" />
          <circle cx="260" cy="130" r="51" stroke="#60a5fa" strokeOpacity=".22" />
        </svg>

        {nodes.map((node, index) => {
          const Icon = node.icon;
          return (
            <motion.div key={node.label} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 + index * 0.1, duration: 0.45 }} className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: node.x, top: node.y }}>
              <div className={node.core ? 'flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-blue-300/40 bg-[#102b46] text-blue-100 shadow-[0_0_42px_rgba(59,130,246,0.16)]' : 'flex min-w-[76px] flex-col items-center gap-2 rounded-xl border border-white/10 bg-[#101f2e]/95 px-2 py-3 text-slate-300'}>
                <Icon className={node.core ? 'h-6 w-6' : 'h-4 w-4 text-blue-300'} />
                <span className="text-[8px] font-semibold tracking-[0.12em]">{node.label}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="relative mt-3 flex items-center justify-between border-t border-white/[0.08] pt-5 text-[10px] text-slate-500">
        <span className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-blue-300" /> Integration-led architecture</span>
        <span className="font-mono tracking-wider">CONNECT → INSIGHT → ACTION</span>
      </div>
    </div>
  );
}
