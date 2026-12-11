'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, LoaderCircle } from 'lucide-react';

type FormState = {
  fullName: string;
  email: string;
  company: string;
};

export default function LeadCaptureForm() {
  const [values, setValues] = useState<FormState>({ fullName: '', email: '', company: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const isDisabled = useMemo(() => status === 'loading' || !values.email.trim(), [status, values.email]);

  const updateField = (field: keyof FormState, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (status === 'error') setStatus('idle');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Unable to send your enquiry. Please try again.');

      setStatus('success');
      setMessage('Your enquiry has been received. The Axulo team will follow up.');
      setValues({ fullName: '', email: '', company: '' });

      const w = window as Window & { gtag?: (...args: unknown[]) => void; hj?: (...args: unknown[]) => void };
      w.gtag?.('event', 'partnership_enquiry', { event_category: 'conversion', event_label: 'axulo_landing' });
      w.hj?.('event', 'partnership_enquiry');
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Submission failed. Please try again.');
    }
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[#0d1b2a] p-6 shadow-2xl shadow-black/20 md:p-8">
      <div className="mb-7">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-300">Partnership enquiry</p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">Let’s build something useful.</h3>
        <p className="mt-2 text-sm leading-6 text-slate-400">Tell us who you are and what you would like to explore with Axulo.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="fullName" className="mb-2 block text-xs font-medium text-slate-300">Full name</label>
          <input id="fullName" name="fullName" type="text" autoComplete="name" value={values.fullName} onChange={(e) => updateField('fullName', e.target.value)} placeholder="Your name" className="form-field" />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-xs font-medium text-slate-300">Work email <span className="text-blue-300">*</span></label>
          <input id="email" name="email" type="email" autoComplete="email" required value={values.email} onChange={(e) => updateField('email', e.target.value)} placeholder="you@company.com" className="form-field" />
        </div>
        <div>
          <label htmlFor="company" className="mb-2 block text-xs font-medium text-slate-300">Company / organisation</label>
          <input id="company" name="company" type="text" autoComplete="organization" value={values.company} onChange={(e) => updateField('company', e.target.value)} placeholder="Organisation name" className="form-field" />
        </div>
        <button type="submit" disabled={isDisabled} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-500 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-50">
          {status === 'loading' ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Sending enquiry</> : <>Send partnership enquiry <ArrowRight className="h-4 w-4" /></>}
        </button>
      </form>

      {message && <p role={status === 'error' ? 'alert' : 'status'} className={status === 'success' ? 'mt-5 flex items-start gap-2 rounded-xl border border-emerald-300/20 bg-emerald-300/[0.07] p-3 text-sm text-emerald-200' : 'mt-5 rounded-xl border border-red-300/20 bg-red-300/[0.07] p-3 text-sm text-red-200'}>{status === 'success' && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}{message}</p>}
      <p className="mt-5 text-[11px] leading-5 text-slate-600">Your details will be used to respond to this enquiry. Required fields are marked with an asterisk.</p>
    </div>
  );
}
