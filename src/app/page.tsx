import HeroSection from '@/components/HeroSection';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import {
  Activity,
  ArrowUpRight,
  Boxes,
  Building2,
  Check,
  CloudSun,
  Compass,
  Cpu,
  Cable,
  Cloud,
  Code2,
  Database,
  Factory,
  Globe2,
  RadioTower,
  ShieldCheck,
  Truck,
  Workflow,
} from 'lucide-react';
import { siteConfig } from '@/lib/site';

const challenges = [
  {
    number: '01',
    title: 'Disconnected ICT environments',
    description:
      'Business applications, devices and data often operate in silos. Integration gaps make it harder to build a reliable view of performance.',
    icon: Boxes,
  },
  {
    number: '02',
    title: 'Systems that do not work together',
    description:
      'Legacy platforms, new technologies and field operations need to exchange information securely and consistently.',
    icon: RadioTower,
  },
  {
    number: '03',
    title: 'Technology without operational context',
    description:
      'Digital tools create value when they are designed around the workflows, constraints and decisions of the people using them.',
    icon: Activity,
  },
];

const layers = [
  {
    number: '01',
    title: 'Connect',
    description:
      'Connect business applications, devices, data sources and digital infrastructure through fit-for-purpose integration.',
    icon: RadioTower,
  },
  {
    number: '02',
    title: 'Understand',
    description:
      'Develop and configure software, dashboards and data services that make information easier to use.',
    icon: Cpu,
  },
  {
    number: '03',
    title: 'Act',
    description:
      'Support implementation with useful workflows, reporting, alerts and technology that fits how teams work.',
    icon: Workflow,
  },
];

const services = [
  {
    title: 'Software & application development',
    description: 'Design and build web applications, business platforms and tailored software that support defined user and organisational needs.',
    icon: Code2,
    tags: ['Web applications', 'Business software', 'Digital products'],
  },
  {
    title: 'ICT systems integration',
    description: 'Connect existing platforms, business applications, devices and data sources so information can move between systems more effectively.',
    icon: Cable,
    tags: ['API integration', 'System connectivity', 'Interoperability'],
  },
  {
    title: 'Cloud & digital infrastructure',
    description: 'Plan and implement fit-for-purpose cloud environments, hosting foundations and infrastructure components for digital services.',
    icon: Cloud,
    tags: ['Cloud architecture', 'Hosting', 'Infrastructure'],
  },
  {
    title: 'Data & business intelligence',
    description: 'Structure operational information and develop dashboards, reporting and analytics that support clearer business decisions.',
    icon: Database,
    tags: ['Data integration', 'Dashboards', 'Analytics'],
  },
  {
    title: 'IoT & connected asset solutions',
    description: 'Bring together connected devices, telemetry and location technologies to improve visibility of physical assets and operations.',
    icon: RadioTower,
    tags: ['IoT integration', 'Telemetry', 'Asset visibility'],
  },
  {
    title: 'ICT consulting & implementation',
    description: 'Translate business requirements into technology plans, solution designs and implementation activities with practical delivery focus.',
    icon: Workflow,
    tags: ['Solution design', 'Technology advisory', 'Implementation'],
  },
];

const industries = [
  {
    id: 'mining',
    title: 'Mining & road freight',
    status: 'Active development focus',
    description:
      'Axulo's primary product-development focus: software for truck owners to review vehicle location, speed, idling and fuel patterns, and investigate potential fuel losses.',
    icon: Truck,
    tags: ['Fleet visibility', 'Fuel analytics', 'Operational insight'],
  },
  {
    id: 'aviation',
    title: 'Aviation & travel',
    status: 'Product development',
    description:
      'Nomad is early-stage research into finding and tracking travel items such as luggage, using connected location technologies and digital identification.',
    icon: Compass,
    tags: ['Asset visibility', 'Connected travel', 'Digital identification'],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure & climate',
    status: 'Applied research',
    description:
      'TerraGuard AI is early-stage research into using satellite data for climate-risk insight and disaster planning.',
    icon: CloudSun,
    tags: ['Earth observation', 'Climate risk', 'Decision support'],
  },
];

const principles = [
  'Built around real operational problems',
  'Designed to integrate with existing systems',
  'Data-led decisions with human oversight',
  'Developed with partners and end users',
];

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    description: siteConfig.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mahikeng',
      addressRegion: 'North West',
      addressCountry: 'ZA',
    },
    sameAs: ['https://github.com/Axulo-Inc'],
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#080f18] text-white">
      <HeroSection />

      <main>
        <section id="problem" className="section-shell py-24 md:py-32">
          <div className="section-heading">
            <p className="eyebrow">The ICT challenge</p>
            <h2 className="section-title">
              Industry needs ICT that <span className="text-blue-300">connects the whole operation.</span>
            </h2>
            <p className="section-copy">
              Organisations need more than standalone software. They need dependable ICT foundations, connected applications and
              information systems designed around the realities of their industries.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {challenges.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.number} className="surface-card group">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-widest text-blue-300">{item.number}</span>
                    <Icon className="h-5 w-5 text-blue-300 transition-transform group-hover:-translate-y-1" />
                  </div>
                  <h3 className="mt-9 text-xl font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="network" className="border-y border-white/[0.07] bg-[#0b1521] py-24 md:py-32">
          <div className="section-shell">
            <div className="section-heading">
              <p className="eyebrow">Our ICT approach</p>
              <h2 className="section-title">From technology foundations to <span className="text-blue-300">operational outcomes.</span></h2>
              <p className="section-copy">
                Axulo's core business is ICT: developing software, integrating systems and applying data technologies to solve
                specific business and operational challenges.
              </p>
            </div>

            <div className="mt-16 grid gap-0 md:grid-cols-3">
              {layers.map((layer, index) => {
                const Icon = layer.icon;
                return (
                  <article key={layer.number} className="relative border-t border-white/10 py-8 md:border-l md:border-t-0 md:px-8 first:md:border-l-0 first:md:pl-0 last:md:pr-0">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tracking-widest text-blue-300">LAYER {layer.number}</span>
                      <Icon className="h-6 w-6 text-blue-300" />
                    </div>
                    <h3 className="mt-8 text-2xl font-semibold">{layer.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{layer.description}</p>
                    {index < 2 && <div className="mt-8 hidden h-px w-12 bg-blue-400/60 md:block" />}
                  </article>
                );
              })}
            </div>

            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/10 pt-7 text-xs text-slate-400">
              {['Integration-ready architecture', 'Security-conscious design', 'Human-centred decisions'].map((item) => (
                <span key={item} className="inline-flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-300" />{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section-shell py-24 md:py-32">
          <div className="section-heading">
            <p className="eyebrow">Core ICT services</p>
            <h2 className="section-title">The technology capabilities behind <span className="text-blue-300">the solution.</span></h2>
            <p className="section-copy">
              ICT is our primary business. We bring software, systems, infrastructure and data capabilities
              together to design and implement technology around specific business requirements.
            </p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className="surface-card group">
                  <div className="icon-tile"><Icon className="h-5 w-5" /></div>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{service.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="industries" className="section-shell py-24 md:py-32">
          <div className="section-heading">
            <p className="eyebrow">Industry focus</p>
            <h2 className="section-title">ICT solutions for <span className="text-blue-300">industry-specific challenges.</span></h2>
            <p className="section-copy">
              We apply ICT, software and systems integration across sectors where reliable information and connected operations matter.
            </p>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <article id={industry.id} key={industry.id} className="industry-card">
                  <div className="flex items-start justify-between gap-4">
                    <div className="icon-tile"><Icon className="h-5 w-5" /></div>
                    <span className="rounded-full border border-blue-300/20 bg-blue-300/[0.07] px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-blue-200">{industry.status}</span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold">{industry.title}</h3>
                  <p className="mt-3 min-h-28 text-sm leading-7 text-slate-400">{industry.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {industry.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                  </div>
                </article>
              );
            })}
          </div>
        </section>


        <section id="fleet-intelligence" className="border-y border-white/[0.07] bg-[#0b1521] py-24 md:py-32">
          <div className="section-shell">
            <div className="section-heading">
              <p className="eyebrow">Current product focus · Fleet intelligence</p>
              <h2 className="section-title">Know where your <span className="text-blue-300">fuel goes.</span></h2>
              <p className="section-copy">
                Fleet fuel monitoring is Axulo's current primary product focus. We are developing software to help truck owners
                understand vehicle use, identify unusual fuel patterns and investigate possible losses earlier.
              </p>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              <article className="surface-card">
                <p className="font-mono text-xs tracking-widest text-blue-300">01 · WATCH</p>
                <h3 className="mt-5 text-xl font-semibold">Capture vehicle activity</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">Use existing trackers to record location, speed and idling, and fuel level where compatible sensors are available.</p>
              </article>
              <article className="surface-card">
                <p className="font-mono text-xs tracking-widest text-blue-300">02 · COMPARE</p>
                <h3 className="mt-5 text-xl font-semibold">Make the data meaningful</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">Compare fuel purchased with distance travelled and vehicle activity to highlight patterns that may need attention.</p>
              </article>
              <article className="surface-card">
                <p className="font-mono text-xs tracking-widest text-blue-300">03 · WARN</p>
                <h3 className="mt-5 text-xl font-semibold">Support timely checks</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">Provide clear alerts and daily summaries that prompt investigation without treating an anomaly as proof of theft or misconduct.</p>
              </article>
            </div>
            <div className="mt-8 rounded-2xl border border-blue-300/20 bg-blue-300/[0.05] p-6 md:flex md:items-center md:justify-between md:gap-8">
              <div>
                <p className="text-sm font-semibold text-white">Help shape the fleet product</p>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-400">We are gathering input from truck owners, drivers and diesel bay workers in North West. The survey takes approximately four minutes; responses are kept private and findings are shared in grouped form, not under respondents' names.</p>
              </div>
              <a href="https://docs.google.com/forms/d/e/1FAIpQLSfef7oIh4iIDa2VXK5KsezyGsNDXLKHpnIg2SgVqgLLjzZCSw/viewform" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0072CE] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 md:mt-0">Take the 4-minute survey <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>
        </section>

        <section id="stage" className="section-shell py-24 md:py-32">
          <div className="section-heading">
            <p className="eyebrow">Development stage</p>
            <h2 className="section-title">Early stage, <span className="text-blue-300">built on evidence.</span></h2>
            <p className="section-copy">Axulo is developing and validating its solutions. We distinguish planned work from completed capability and do not claim customer results or fuel savings before they have been measured.</p>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            <article className="surface-card">
              <p className="font-mono text-xs tracking-widest text-blue-300">NOW</p>
              <h3 className="mt-5 text-xl font-semibold">Customer research</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">Customer research with truck owners, drivers and diesel bay workers in North West, alongside development of a working prototype. Axulo has no customers yet.</p>
            </article>
            <article className="surface-card">
              <p className="font-mono text-xs tracking-widest text-blue-300">NEXT</p>
              <h3 className="mt-5 text-xl font-semibold">Bench testing</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">Planned bench tests of a vehicle-grade tracker with a fuel sensor, followed by a demonstration for the Technology Innovation Agency programme.</p>
            </article>
            <article className="surface-card">
              <p className="font-mono text-xs tracking-widest text-blue-300">THEN</p>
              <h3 className="mt-5 text-xl font-semibold">Proposed 10-truck pilot</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">A proposed pilot with fleet owners operating approximately 20–100 trucks, running alongside the tracking system they already use.</p>
            </article>
          </div>
          <p className="mt-6 text-xs leading-6 text-slate-500">These are development plans, not confirmation that testing, programme selection or a commercial pilot has been completed.</p>
        </section>

        <section id="vision" className="border-y border-white/[0.07] bg-[#0b1521] py-24 md:py-32">
          <div className="section-shell grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="eyebrow">The Axulo vision</p>
              <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight md:text-5xl">
                Make technology work together to create <span className="text-blue-300">better-connected organisations.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">
                We aim to bridge the gap between technology and industry: building and integrating digital systems that help
                organisations manage information, coordinate work and make informed decisions.
              </p>
              <a href="#connect" className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-blue-200 transition hover:text-white">
                Build with Axulo <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#0d1b2a] p-7 md:p-9">
              <div className="flex items-center gap-3 border-b border-white/10 pb-6">
                <div className="icon-tile"><ShieldCheck className="h-5 w-5" /></div>
                <div>
                  <p className="font-semibold">Our operating principles</p>
                  <p className="mt-1 text-xs text-slate-500">How we approach every solution</p>
                </div>
              </div>
              <ul className="mt-6 space-y-5">
                {principles.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />{item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="connect" className="section-shell py-24 md:py-32">
          <div className="mb-14 max-w-2xl">
            <p className="eyebrow">Start a conversation</p>
            <h2 className="section-title mt-5">Looking for an ICT partner to solve a business challenge?</h2>
            <p className="section-copy">
              Talk to us about software development, ICT systems integration, digital platforms or a technology project
              tailored to your sector.
            </p>
          </div>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div className="space-y-7">
              <div className="flex gap-4">
                <div className="icon-tile"><Building2 className="h-5 w-5" /></div>
                <div><h3 className="font-semibold">Partnerships & pilots</h3><p className="mt-1 text-sm leading-6 text-slate-400">Explore software, ICT integration, digital transformation or a collaborative pilot.</p></div>
              </div>
              <div className="flex gap-4">
                <div className="icon-tile"><Globe2 className="h-5 w-5" /></div>
                <div><h3 className="font-semibold">Based in South Africa</h3><p className="mt-1 text-sm leading-6 text-slate-400">Mahikeng, North West. Building solutions for local and international opportunities.</p></div>
              </div>
              <div className="flex gap-4">
                <div className="icon-tile"><Factory className="h-5 w-5" /></div>
                <div><h3 className="font-semibold">ICT built around industry</h3><p className="mt-1 text-sm leading-6 text-slate-400">We work from real user needs, business processes and sector-specific requirements.</p></div>
              </div>
              <div className="space-y-3">\n                <a href="https://docs.google.com/forms/d/e/1FAIpQLSfef7oIh4iIDa2VXK5KsezyGsNDXLKHpnIg2SgVqgLLjzZCSw/viewform" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-200 hover:text-white">Take the 4-minute fleet survey <ArrowUpRight className="h-4 w-4" /></a><br />\n                <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2 text-sm text-blue-200 hover:text-white">{siteConfig.email}<ArrowUpRight className="h-4 w-4" /></a>\n              </div>
            </div>
            <LeadCaptureForm />
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t border-white/[0.08] bg-[#060b12]">
        <div className="section-shell flex flex-col gap-10 py-12 md:flex-row md:items-end md:justify-between">
          <div>
            <a href="#top" className="text-lg font-semibold tracking-[0.12em] text-white">AXULO<span className="text-blue-400">.</span></a>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">Building systems that connect assets, people and industries.</p>
            <p className="mt-4 text-xs text-slate-600">Mahikeng, North West, South Africa</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
            <a href="#network" className="hover:text-white">Network</a>
            <a href="#services" className="hover:text-white">ICT Services</a>
            <a href="#industries" className="hover:text-white">Industries</a>
            <a href="#vision" className="hover:text-white">Vision</a>
            <a href="#connect" className="hover:text-white">Connect</a>
            <a href="https://github.com/Axulo-Inc" target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
          </div>
        </div>
        <div className="section-shell flex flex-col gap-2 border-t border-white/[0.06] py-5 text-xs text-slate-600 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Axulo Technologies (Pty) Ltd. All rights reserved.</span>
          <span>INTELLIGENCE TRACKS PROGRESS.  |  TRACK · ANALYSE · OPTIMIZE</span>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
