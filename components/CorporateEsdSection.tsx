import React from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Download,
  FileCheck2,
  Layers,
  Leaf,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { m as motion } from 'framer-motion';

const MotionDiv = motion.div as any;

export type EsdTrackOption = 'Track A (SD)' | 'Track B (ED)' | 'Blended Finance';

interface CorporateEsdSectionProps {
  onSelectEsdTrack?: (track: EsdTrackOption) => void;
}

const PORTFOLIO_TIERS = [
  {
    name: 'Pilot Cohort',
    capital: 'R 1,028,800',
    beneficiaries: '8 Black SMEs / Farms',
    benchmark: '8 × CES ULTRA (6.37 kWp)',
    capacity: '51.0 kWp',
    carbonAvoided: '~89 tCO2e/yr',
    opexSaved: '~R 4.3M+',
  },
  {
    name: 'Growth Supply Chain',
    capital: 'R 2,030,000',
    beneficiaries: '10 Commercial Farms',
    benchmark: '10 × CES MEGA BIZ 3PH (13.65 kWp)',
    capacity: '136.5 kWp',
    carbonAvoided: '~239 tCO2e/yr',
    opexSaved: '~R 12.6M+',
  },
  {
    name: 'Flagship Decarbonisation',
    capital: 'R 3,395,000',
    beneficiaries: '10 Anchor Packhouses / Processors',
    benchmark: '10 × CES LIFT SERIES 3PH (~35.75 kWp)',
    capacity: '~357.5 kWp',
    carbonAvoided: '~627 tCO2e/yr',
    opexSaved: '~R 31.8M+',
  },
];

const GOVERNANCE_ITEMS = [
  {
    icon: <Layers className="w-5 h-5 text-brand-gold-dark dark:text-brand-gold" />,
    eyebrow: 'DISBURSEMENT GOVERNANCE',
    title: 'Milestone-Gated Tranches',
    metric: '40% · 40% · 20%',
    detail:
      '40% on LOI & Tier-1 equipment lock, 40% upon verified site delivery, and final 20% upon SANS 10142-1 CoC & complete SANAS evidence pack handover.',
  },
  {
    icon: <Clock className="w-5 h-5 text-brand-gold-dark dark:text-brand-gold" />,
    eyebrow: 'MEASUREMENT PERIOD EXECUTION',
    title: 'Pre-Financial-Year-End Fast-Track',
    metric: '6–8 Week SLA',
    detail:
      'Dedicated pre-FYE deployment lane ensuring signed tripartite agreements, proof of payment, and asset commissioning land cleanly within your current B-BBEE measurement period.',
  },
  {
    icon: <FileCheck2 className="w-5 h-5 text-brand-gold-dark dark:text-brand-gold" />,
    eyebrow: 'AUDIT-READY VERIFICATION',
    title: 'Turnkey SANAS Verification Evidence Pack',
    metric: 'Audit-Proof Dossier',
    detail:
      'Complete SANAS verification file: Tripartite ESD agreements, beneficiary B-BBEE sworn affidavits, SANS 10142-1 / 10142-1-2 CoCs, and a geo-tagged serial asset register.',
  },
];

export const CorporateEsdSection: React.FC<CorporateEsdSectionProps> = ({ onSelectEsdTrack }) => {
  const handleSelectTrack = (track: EsdTrackOption) => {
    if (onSelectEsdTrack) {
      onSelectEsdTrack(track);
    }
    const el = document.getElementById('get-quote');
    if (el) {
      const headerOffset = 84;
      const offsetPosition = el.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="corporate-partnerships"
      className="py-24 md:py-32 bg-brand-ivory dark:bg-brand-black border-b border-brand-charcoal/10 dark:border-brand-sage/10 transition-colors duration-500 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-14 border-b border-brand-forest/10 dark:border-white/10">
          <div className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-gold-dark dark:text-brand-gold block mb-3">
              BOARDROOM TRANSFORMATION · DTIC B-BBEE CODES &amp; EU CBAM
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-semibold text-brand-forest dark:text-brand-ivory leading-[1.12] mb-4">
              Corporate ESD &amp; Scope 3{' '}
              <span className="text-brand-gold-dark dark:text-brand-gold italic">
                Supply-Chain Partnerships.
              </span>
            </h2>
            <p className="text-base text-brand-charcoal/80 dark:text-brand-sage/90 font-light leading-relaxed">
              Convert statutory B-BBEE Enterprise &amp; Supplier Development budgets into permanent solar energy infrastructure across your South African value chain—combining SANAS-verifiable scorecard recognition with auditable Scope 3 decarbonisation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectTrack('Track A (SD)')}
              className="inline-flex items-center justify-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-forest px-6 py-3.5 rounded-sm font-mono text-xs font-bold uppercase tracking-widest transition-colors min-h-[46px] cursor-pointer"
            >
              <span>Request Corporate ESD Briefing</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="/Carter_Energy_Solutions_ESD_Funding_Proposal.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm border border-brand-forest/25 dark:border-brand-gold/40 hover:border-brand-gold text-brand-forest dark:text-brand-ivory hover:text-brand-gold-dark dark:hover:text-brand-gold font-mono text-xs font-semibold uppercase tracking-wider transition-colors min-h-[46px]"
            >
              <Download className="w-4 h-4 text-brand-gold-dark dark:text-brand-gold" />
              <span>Download Boardroom ESD Proposal (PDF)</span>
            </a>
          </div>
        </div>

        {/* Accurate DTIC B-BBEE Codes Recognition Summary Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          <div className="p-6 rounded-sm bg-white dark:bg-brand-charcoal border border-brand-forest/10 dark:border-white/10">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-gold-dark dark:text-brand-gold mb-2">
              PREFERENTIAL PROCUREMENT
            </div>
            <div className="text-3xl font-serif font-semibold text-brand-forest dark:text-brand-ivory tabular-nums mb-1.5">
              135% Recognition
            </div>
            <p className="text-xs text-brand-charcoal/75 dark:text-brand-sage/85 font-light leading-relaxed">
              Verified B-BBEE Level 1, 100% Black-Owned Exempted Micro Enterprise (EME) under the DTIC Codes of Good Practice.
            </p>
          </div>

          <div className="p-6 rounded-sm bg-white dark:bg-brand-charcoal border border-brand-forest/10 dark:border-white/10">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-gold-dark dark:text-brand-gold mb-2">
              DTIC ESD BENEFIT FACTOR MATRIX
            </div>
            <div className="text-3xl font-serif font-semibold text-brand-forest dark:text-brand-ivory tabular-nums mb-1.5">
              100% Grant · 70% Loan
            </div>
            <p className="text-xs text-brand-charcoal/75 dark:text-brand-sage/85 font-light leading-relaxed">
              100% Supplier Development (SD) &amp; Enterprise Development (ED) recognition on direct grants, and 70% on interest-free loans, plus applicable AgriBEE / Mining Charter bonuses.
            </p>
          </div>

          <div className="p-6 rounded-sm bg-white dark:bg-brand-charcoal border border-brand-forest/10 dark:border-white/10">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-gold-dark dark:text-brand-gold mb-2">
              SCOPE 3 &amp; EXPORT COMPLIANCE
            </div>
            <div className="text-3xl font-serif font-semibold text-brand-forest dark:text-brand-ivory tabular-nums mb-1.5">
              0.98 tCO2e / MWh
            </div>
            <p className="text-xs text-brand-charcoal/75 dark:text-brand-sage/85 font-light leading-relaxed">
              Auditable Eskom grid displacement telemetry structured for GHG Protocol Scope 3 reporting and European Union CBAM export readiness.
            </p>
          </div>
        </div>

        {/* Dual-Track ESD Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Track A — Recommended */}
          <MotionDiv
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 sm:p-10 rounded-sm bg-brand-forest text-brand-ivory border border-brand-gold/50 shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b border-brand-gold/25">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand-gold font-semibold">
                  TRACK A · RECOMMENDED STRUCTURE
                </span>
                <Leaf className="w-5 h-5 text-brand-gold shrink-0" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-brand-ivory mb-3">
                Supply-Chain Supplier Development (SD)
              </h3>
              <p className="text-sm text-brand-sage leading-relaxed font-light mb-6">
                Your enterprise funds 51%–100% black-owned farms, packhouses, logistics operators, and SMEs inside your active value chain via third-party SD grant disbursement directly to Carter Energy Solutions as turnkey Level 1 EPC.
              </p>

              <ul className="space-y-3 mb-8 text-sm text-brand-ivory/90 font-light">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-white">100% SD Grant Recognition</strong> under the DTIC ESD Benefit Factor Matrix (70% on interest-free loans) with AgriBEE &amp; Mining Charter alignment.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-white">Permanent Supplier Opex Relief:</strong> Slashes supplier peak Eskom tariff exposure and diesel spend, stabilising your procurement pricing.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-white">Auditable Scope 3 &amp; EU CBAM Evidence:</strong> Verified kWh generation and avoided tCO2e per supplier site for sustainability disclosures.
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-white/10">
              <button
                type="button"
                onClick={() => handleSelectTrack('Track A (SD)')}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-forest px-5 py-3.5 rounded-sm font-mono text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
              >
                <span>Structure Track A (SD)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSelectTrack('Blended Finance')}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-sm border border-brand-gold/40 hover:border-brand-gold text-brand-ivory hover:text-brand-gold font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                <span>Blended Grant + RTO</span>
              </button>
            </div>
          </MotionDiv>

          {/* Track B — Catalytic ED */}
          <MotionDiv
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-8 sm:p-10 rounded-sm bg-white dark:bg-brand-charcoal border border-brand-forest/15 dark:border-white/10 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b border-brand-forest/10 dark:border-white/10">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand-gold-dark dark:text-brand-gold font-semibold">
                  TRACK B · DIRECT INFRASTRUCTURE CAPACITY
                </span>
                <Building2 className="w-5 h-5 text-brand-gold-dark dark:text-brand-gold shrink-0" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-brand-forest dark:text-brand-ivory mb-3">
                Catalytic Enterprise Development (ED)
              </h3>
              <p className="text-sm text-brand-charcoal/80 dark:text-brand-sage/90 leading-relaxed font-light mb-6">
                Direct Enterprise Development grant or interest-free loan capital into Carter Energy Solutions (Pty) Ltd—a 100% Black-Owned Level 1 EME—to scale domestic Vert-X deployment machinery and regional stockholding.
              </p>

              <ul className="space-y-3 mb-8 text-sm text-brand-charcoal/85 dark:text-brand-sage/90 font-light">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold-dark dark:text-brand-gold shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-brand-forest dark:text-brand-ivory">Capital Equipment &amp; Inventory Acceleration:</strong> Funds hydraulic pile-driving machinery for Vert-X Walls and regional galvanized racking stock.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold-dark dark:text-brand-gold shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-brand-forest dark:text-brand-ivory">100% ED Grant Recognition:</strong> Full DTIC Benefit Factor recognition on direct ED grants (70% on interest-free loans) with ring-fenced asset registers.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold-dark dark:text-brand-gold shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-brand-forest dark:text-brand-ivory">Graduation-to-SD Bonus Eligibility:</strong> Onboarding Carter Energy into your formal vendor list unlocks bonus B-BBEE points when graduating an ED beneficiary to an active SD supplier.
                  </span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-brand-forest/10 dark:border-white/10">
              <button
                type="button"
                onClick={() => handleSelectTrack('Track B (ED)')}
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-forest dark:bg-brand-black hover:bg-brand-gold text-brand-ivory hover:text-brand-forest border border-brand-forest dark:border-brand-gold/40 px-5 py-3.5 rounded-sm font-mono text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
              >
                <span>Structure Track B (ED)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </MotionDiv>
        </div>

        {/* Illustrative ESD Portfolio Rollout Tiers Table */}
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-gold-dark dark:text-brand-gold block mb-1.5">
                COMMERCIAL PACKAGE BENCHMARKS · ILLUSTRATIVE COHORTS
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-brand-forest dark:text-brand-ivory">
                Illustrative ESD Portfolio Rollout Tiers
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-brand-charcoal/70 dark:text-brand-sage">
              <TrendingUp className="w-4 h-4 text-brand-gold-dark dark:text-brand-gold shrink-0" />
              <span>Blended 40%–50% ESD Grant + 60-Month RTO multiplies site reach 2x–2.5x</span>
            </div>
          </div>

          <div className="overflow-hidden rounded-sm border border-brand-forest/15 dark:border-white/10 bg-white dark:bg-brand-charcoal shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse tabular-nums">
                <thead>
                  <tr className="bg-brand-ivory/80 dark:bg-brand-black/60 border-b border-brand-forest/15 dark:border-white/10">
                    <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-charcoal/75 dark:text-brand-sage">
                      Portfolio Tier
                    </th>
                    <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-charcoal/75 dark:text-brand-sage">
                      ESD Budget
                    </th>
                    <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-charcoal/75 dark:text-brand-sage">
                      Beneficiary Cohort &amp; Benchmark
                    </th>
                    <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-charcoal/75 dark:text-brand-sage">
                      Total PV
                    </th>
                    <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-charcoal/75 dark:text-brand-sage">
                      Scope 3 Avoided
                    </th>
                    <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-forest dark:text-brand-gold bg-brand-gold/10">
                      10-Yr Supplier Opex Saved
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-forest/10 dark:divide-white/10 text-sm">
                  {PORTFOLIO_TIERS.map((tier) => (
                    <tr
                      key={tier.name}
                      className="hover:bg-brand-ivory/40 dark:hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="p-4 sm:p-5 font-serif text-lg font-semibold text-brand-forest dark:text-brand-ivory whitespace-nowrap">
                        {tier.name}
                      </td>
                      <td className="p-4 sm:p-5 font-mono font-bold text-brand-gold-dark dark:text-brand-gold whitespace-nowrap">
                        {tier.capital}
                      </td>
                      <td className="p-4 sm:p-5">
                        <div className="font-medium text-brand-forest dark:text-brand-ivory">
                          {tier.beneficiaries}
                        </div>
                        <div className="font-mono text-xs text-brand-charcoal/65 dark:text-brand-sage/80 mt-0.5">
                          {tier.benchmark}
                        </div>
                      </td>
                      <td className="p-4 sm:p-5 font-mono text-brand-forest dark:text-brand-ivory whitespace-nowrap">
                        {tier.capacity}
                      </td>
                      <td className="p-4 sm:p-5 font-mono text-emerald-700 dark:text-emerald-400 font-semibold whitespace-nowrap">
                        {tier.carbonAvoided}
                      </td>
                      <td className="p-4 sm:p-5 font-mono font-bold text-brand-forest dark:text-brand-ivory bg-brand-gold/[0.06] whitespace-nowrap">
                        {tier.opexSaved}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-brand-charcoal/65 dark:text-brand-sage/70 italic">
            *Illustrative rollout tiers modeled on current CES commercial hybrid package benchmarks, ~1,750–1,800 kWh/kWp/yr South African solar yield, and Eskom grid emissions factor of 0.98 tCO2e/MWh. Final cohort allocations are tailored per beneficiary site audit.
          </p>
        </div>

        {/* Governance & SANAS Dossier Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GOVERNANCE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="p-7 rounded-sm bg-white dark:bg-brand-charcoal border border-brand-forest/10 dark:border-white/10 hover:border-brand-gold/60 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-gold-dark dark:text-brand-gold">
                    {item.eyebrow}
                  </span>
                  {item.icon}
                </div>
                <div className="font-mono text-sm font-bold text-brand-forest dark:text-brand-gold tabular-nums mb-1">
                  {item.metric}
                </div>
                <h4 className="font-serif text-xl font-semibold text-brand-forest dark:text-brand-ivory mb-2.5">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-brand-charcoal/80 dark:text-brand-sage/85 font-light leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Governance Footnote */}
        <div className="mt-8 pt-6 border-t border-brand-forest/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-brand-charcoal/75 dark:text-brand-sage">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-brand-gold-dark dark:text-brand-gold shrink-0" />
            <span>
              Carter Energy Solutions (Pty) Ltd · CIPC 2025/852718/07 · SARS 9218382282 · Level 1 B-BBEE (100% Black-Owned EME)
            </span>
          </div>
          <a
            href="/Carter_Energy_Solutions_ESD_Funding_Proposal.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider font-semibold text-brand-forest dark:text-brand-gold hover:underline shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Boardroom ESD Proposal (PDF)</span>
          </a>
        </div>
      </div>
    </section>
  );
};
