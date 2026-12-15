import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileCheck2,
  Layers,
  Leaf,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { m as motion } from 'framer-motion';
import {
  OFFICIAL_ESD_PROPOSAL_FILENAME,
  OFFICIAL_ESD_PROPOSAL_URL,
} from './EsdProposalModal';

const MotionDiv = motion.div as any;

export type EsdTrackOption = 'Track A (SD)' | 'Track B (ED)' | 'Blended Finance';

interface CorporateEsdSectionProps {
  onSelectEsdTrack?: (track: EsdTrackOption) => void;
  onOpenProposalModal?: () => void;
}

const PORTFOLIO_TIERS = [
  {
    name: 'Pilot Cohort',
    sub: 'Rapid Q4/Q1 Launch',
    capital: 'R 1,028,800',
    beneficiaries: '8 Black SMEs / Farms',
    benchmark: '8 × Tier 1 Systems (CES ULTRA)',
    capacity: '51.0 kWp',
    annualYield: '~91 MWh/yr',
    carbonAvoided: '~89 tCO2e/yr',
    opexSaved: '~R 4.3M+',
  },
  {
    name: 'Growth Supply Chain',
    sub: 'Regional Agri-Hub',
    capital: 'R 2,030,000',
    beneficiaries: '10 Commercial Farms',
    benchmark: '10 × Tier 2 Systems (MEGA BIZ 3PH)',
    capacity: '136.5 kWp',
    annualYield: '~244 MWh/yr',
    carbonAvoided: '~239 tCO2e/yr',
    opexSaved: '~R 12.6M+',
  },
  {
    name: 'Flagship Decarbonisation',
    sub: 'Export / Mining Corridor',
    capital: 'R 3,395,000',
    beneficiaries: '10 Anchor Processors',
    benchmark: '10 × Tier 3 Systems (LIFT SERIES 3PH)',
    capacity: '~357.5 kWp',
    annualYield: '~640 MWh/yr',
    carbonAvoided: '~627 tCO2e/yr',
    opexSaved: '~R 31.8M+',
  },
];

const UNIT_PACKAGES = [
  {
    tier: 'Tier 1: Micro-Agri & SME',
    system: 'CES ULTRA / VERT-X',
    spec: '6.37 kWp (14 panels) · 5 kW hybrid inverter · 10.2 kWh LiFePO4 · 1-Phase',
    capex: 'R 128,600',
    saving: 'R 3,800 – R 5,200/mo',
    scope3: '~11.2 tCO2e/yr',
  },
  {
    tier: 'Tier 2: Commercial Farm',
    system: 'CES MEGA BIZ 3PH',
    spec: '13.65 kWp (30 panels) · 12 kW 3-phase inverter · 20.4 kWh LiFePO4',
    capex: 'R 203,000',
    saving: 'R 8,500 – R 12,500/mo',
    scope3: '~23.9 tCO2e/yr',
  },
  {
    tier: 'Tier 3: Anchor Packhouse',
    system: 'CES LIFT SERIES 3PH',
    spec: '~35.75 kWp (65-panel heavy array) · 50 kW 3-phase inverter · 61.2 kWh LiFePO4',
    capex: 'R 339,500',
    saving: 'R 22,000 – R 31,000/mo',
    scope3: '~62.7 tCO2e/yr',
  },
];

const EPC_PHASES = [
  {
    phase: 'Phase 1',
    window: 'Weeks 1–2',
    execution:
      'Tripartite ESD Charter signature, beneficiary CIPC/B-BBEE affidavit vetting & 12-month Eskom Ruraflex/municipal bill baseline.',
    deliverable: 'Vetted Beneficiary Register & Tariff Baseline',
  },
  {
    phase: 'Phase 2',
    window: 'Weeks 2–3',
    execution:
      'On-site structural roof/soil inspection, SANS 10160-3 wind engineering & East–West bimodal yield simulation.',
    deliverable: 'Site Engineering Sign-Off & Fixed BoM',
  },
  {
    phase: 'Phase 3',
    window: 'Weeks 3–4',
    execution:
      'Tier-1 N-Type Bifacial & LiFePO4 procurement; DoEL-registered Electrical Contractor assigned for mandatory general control.',
    deliverable: 'Serialised Stock Allocation & OHSA Safety File',
  },
  {
    phase: 'Phase 4',
    window: 'Weeks 4–6',
    execution:
      'CETA-certified installation: driven galvanized piles (1.2m clearance) or Sika® chemical bond under DoEL IE/MIE supervision.',
    deliverable: 'Geo-Tagged Progress & Quality Checklist',
  },
  {
    phase: 'Phase 5',
    window: 'Weeks 6–7',
    execution:
      'Inverter load-balancing, string testing, SANS 10142-1 & NRS 097-2-1 CoC issuance, firebreak check & operator training.',
    deliverable: 'Signed Electrical CoCs & Handover Certificates',
  },
  {
    phase: 'Phase 6',
    window: 'Week 8 + 12M',
    execution:
      'Delivery of SANAS Verification Evidence Dossier, Scope 3 tCO2e report & Year-1 thermal/tuning maintenance audits.',
    deliverable: 'Complete SANAS Audit Pack & Impact Report',
  },
];

const COMPLIANCE_REGISTER = [
  {
    pillar: 'CIPC Registration',
    standard: 'Carter Energy Solutions (Pty) Ltd · Reg No: 2025/852718/07',
    status: 'CONFIRMED · ATTACHED',
  },
  {
    pillar: 'B-BBEE Status',
    standard: 'Level 1 Contributor · 100% Black-Owned EME (Sworn DTIC Affidavit) · 135% Procurement',
    status: 'CONFIRMED · ATTACHED',
  },
  {
    pillar: 'SARS Tax Compliance',
    standard: 'Income Tax Ref: 9218382282 · Live SARS Tax Compliance Status (TCS) Verification PIN',
    status: 'TCS PIN ON SUBMISSION',
  },
  {
    pillar: 'CETA Solar Accreditation',
    standard: 'Accredited Solar Installation & Maintenance · ACC/20/07/00029 · Cert PSBE/ROY/20/100 (valid to Nov 2027)',
    status: 'CONFIRMED · ATTACHED',
  },
  {
    pillar: 'OHSA & Safety Governance',
    standard: 'Working at Heights Certified · Site-Specific OHSA Safety File & Risk Assessments',
    status: 'CONFIRMED · ATTACHED',
  },
  {
    pillar: 'Electrical CoC Governance',
    standard: 'DoEL-Registered Electrical Contractor (IE/MIE) general control & supervision · SANS 10142-1 & NRS 097-2-1',
    status: 'PROJECT-BOUND PACK',
  },
  {
    pillar: 'Structural & Insurance Cover',
    standard: "SANS 10160-3 Wind Load (180 km/h) & Project Contractor's All Risk (CAR) + Public Liability Cover",
    status: 'PROJECT-BOUND PACK',
  },
  {
    pillar: 'Public / DFI Alignment',
    standard: 'CSD (csd.gov.za) Supplier Registration & POPIA Act 4 of 2013 Data Compliance',
    status: 'ACTIVE / ALIGNED',
  },
];

const RISK_SAFEGUARDS = [
  {
    index: '01',
    title: 'Milestone-Gated Funds Protection',
    detail:
      'Corporate funds are never released on open promises. Every tranche is tied to verifiable physical milestones: 40% LOI & equipment lock, 40% serialised site delivery, and 20% signed SANS 10142-1 CoCs & SANAS pack.',
  },
  {
    index: '02',
    title: 'Statutory Electrical & Structural Rigour',
    detail:
      'Zero illegal post-hoc CoC sign-offs. Every site is executed under the general control of a DoEL-registered Installation Electrician with SANS 10160-3 vertical wind engineering and full CAR/Public Liability cover.',
  },
  {
    index: '03',
    title: '12-Month Lifecycle Care Included',
    detail:
      'All ESD installations include Year-1 preventative health audits—thermal imaging inspections, torque checks, inverter firmware tuning, and deionized cleaning where required—protecting asset uptime beyond handover.',
  },
  {
    index: '04',
    title: 'Multi-Year Value-Chain Scalability',
    detail:
      'From an 8-site pilot in Gauteng/Vaal to 50+ export farms across Limpopo, Mpumalanga, and the Northern Cape, our modular Vert-X architecture scales without burdening your internal engineering team.',
  },
];

const ONBOARDING_STEPS = [
  {
    step: 'STEP 01 · DAYS 1–3',
    title: '20-Min Alignment Briefing',
    detail:
      'Confirm Track A (Supplier Development) or Track B (Enterprise Development), budget window, and target supplier shortlist (or draw from our vetted agri/SME pipeline).',
  },
  {
    step: 'STEP 02 · DAYS 4–10',
    title: 'Site & Tariff Feasibility',
    detail:
      'Rapid roof/soil structural audits and Eskom Ruraflex/Megaflex tariff modelling, delivering a fixed-price Schedule of Works & ROI forecast.',
  },
  {
    step: 'STEP 03 · DAY 14+',
    title: 'LOI Sign-Off & Mobilisation',
    detail:
      'Execute tripartite ESD Charter, release Tranche 1 procurement lock, and deploy CETA-certified teams on a strict 6–8 week commissioning schedule.',
  },
];

export const CorporateEsdSection: React.FC<CorporateEsdSectionProps> = ({
  onSelectEsdTrack,
  onOpenProposalModal,
}) => {
  const [pricingView, setPricingView] = useState<'portfolio' | 'unit'>('portfolio');
  const [dossierTab, setDossierTab] = useState<'timeline' | 'sanas' | 'safeguards'>('timeline');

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
              ENTERPRISE &amp; SUPPLIER DEVELOPMENT (ESD) · FUNDING &amp; EPC PROPOSAL
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-semibold text-brand-forest dark:text-brand-ivory leading-[1.12] mb-4">
              Turnkey Supply-Chain Solar &amp;{' '}
              <span className="text-brand-gold-dark dark:text-brand-gold italic">
                Scope 3 Decarbonisation.
              </span>
            </h2>
            <p className="text-base text-brand-charcoal/80 dark:text-brand-sage/90 font-light leading-relaxed">
              Convert statutory B-BBEE ESD budgets into permanent 90° Vertical Bifacial (Vert-X Walls™) and Ultra-Lightweight Chemical-Bond Roof (Vert-X Industrial™) assets across your black-owned farms, packhouses, and SMEs—complete with a turnkey SANAS Verification Dossier and 12-month lifecycle care.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectTrack('Track A (SD)')}
              className="inline-flex items-center justify-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-forest px-5 py-3.5 rounded-sm font-mono text-xs font-bold uppercase tracking-widest transition-colors min-h-[46px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Request ESD Briefing</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {onOpenProposalModal && (
              <button
                type="button"
                onClick={onOpenProposalModal}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm bg-brand-forest dark:bg-brand-charcoal hover:bg-brand-charcoal dark:hover:bg-brand-forest text-brand-ivory border border-brand-gold/40 font-mono text-xs font-semibold uppercase tracking-wider transition-colors min-h-[46px] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Eye className="w-4 h-4 text-brand-gold" />
                <span>Preview 7-Page Proposal</span>
              </button>
            )}

            <a
              href={OFFICIAL_ESD_PROPOSAL_URL}
              download={OFFICIAL_ESD_PROPOSAL_FILENAME}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm border border-brand-forest/25 dark:border-brand-gold/40 hover:border-brand-gold text-brand-forest dark:text-brand-ivory hover:text-brand-gold-dark dark:hover:text-brand-gold font-mono text-xs font-semibold uppercase tracking-wider transition-colors min-h-[46px] whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4 text-brand-gold-dark dark:text-brand-gold" />
              <span>Download PDF</span>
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
              100% Supplier Development (SD) &amp; Enterprise Development (ED) recognition on direct grants, 70% on interest-free loans, plus AgriBEE / Mining Charter / Financial Sector Code 1.2x multipliers.
            </p>
          </div>

          <div className="p-6 rounded-sm bg-white dark:bg-brand-charcoal border border-brand-forest/10 dark:border-white/10">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-gold-dark dark:text-brand-gold mb-2">
              SCOPE 3 &amp; EU CBAM LEDGER
            </div>
            <div className="text-3xl font-serif font-semibold text-brand-forest dark:text-brand-ivory tabular-nums mb-1.5">
              0.98 tCO2e / MWh
            </div>
            <p className="text-xs text-brand-charcoal/75 dark:text-brand-sage/85 font-light leading-relaxed">
              Verified annual tCO2e avoided per beneficiary site (GHG Protocol Scope 3 Category 1 methodology) for ESG &amp; EU CBAM export compliance.
            </p>
          </div>
        </div>

        {/* Dual-Track ESD Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6">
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
                Corporate funds 51%–100% black-owned EME/QSE farms, packhouses, and SMEs inside your active procurement supply chain via third-party SD grant disbursement to Carter Energy as turnkey Level 1 EPC.
              </p>

              <ul className="space-y-3 mb-8 text-sm text-brand-ivory/90 font-light">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-white">100% SD Grant Recognition</strong> on direct non-recoverable grants (70% on interest-free loans) + 135% Preferential Procurement where procured directly.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-white">Supply-Chain Margin Protection:</strong> Permanent Eskom Ruraflex/Megaflex peak relief for Tier-1 &amp; Tier-2 suppliers, stabilising off-take pricing.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-white">Auditable Scope 3 &amp; EU CBAM Evidence:</strong> De-risks cold chains and irrigation while generating verifiable annual tCO2e reductions.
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
                Direct Enterprise Development capital into Carter Energy Solutions (Pty) Ltd—a 100% Black-Owned Level 1 EME EPC—to scale pile-driving rigs and Gauteng/Vaal regional vertical racking inventory.
              </p>

              <ul className="space-y-3 mb-8 text-sm text-brand-charcoal/85 dark:text-brand-sage/90 font-light">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold-dark dark:text-brand-gold shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-brand-forest dark:text-brand-ivory">Sovereign EPC Capacity:</strong> Deploys capital into pile-driving machinery, regional vertical racking stock &amp; field demo rigs servicing SA and Botswana.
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
                    <strong className="font-medium text-brand-forest dark:text-brand-ivory">Graduation-to-SD Bonus Eligibility:</strong> Onboarding Carter Energy into your formal vendor list unlocks bonus B-BBEE points upon graduation to Supplier Development.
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

        {/* Boardroom Structuring Tip */}
        <div className="mb-16 p-5 rounded-sm bg-brand-forest/95 dark:bg-brand-charcoal border border-brand-gold/30 text-xs sm:text-sm text-brand-ivory/90 font-light leading-relaxed">
          <strong className="font-mono text-xs uppercase tracking-wider text-brand-gold mr-2">
            Boardroom Structuring Tip:
          </strong>
          Sector charters (AgriBEE, Mining Charter, Financial Sector Code) offer additional weighting or <strong className="font-semibold text-white">1.2x category multipliers</strong> on specific rural or black-woman-owned supplier grants. Our onboarding pack aligns exact tripartite contract wording to your applicable sector code.
        </div>

        {/* Interactive Economics Section: Portfolio Rollout Tiers vs. Unit-Level Beneficiary Packages */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-gold-dark dark:text-brand-gold block mb-1.5">
                SECTION 03 · TURNKEY ESD INTERVENTION MENU &amp; PORTFOLIO ECONOMICS
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-brand-forest dark:text-brand-ivory">
                {pricingView === 'portfolio'
                  ? 'Illustrative Corporate ESD Portfolio Rollout Options'
                  : 'Unit-Level Turnkey Beneficiary Packages (Benchmarks)'}
              </h3>
            </div>

            {/* Segmented Toggle */}
            <div className="inline-flex p-1 bg-white dark:bg-brand-charcoal rounded-sm border border-brand-forest/15 dark:border-white/10 shrink-0">
              <button
                type="button"
                onClick={() => setPricingView('portfolio')}
                className={`px-4 py-2 font-mono text-[11px] uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  pricingView === 'portfolio'
                    ? 'bg-brand-forest dark:bg-brand-gold text-brand-ivory dark:text-brand-forest font-bold'
                    : 'text-brand-charcoal/75 dark:text-brand-sage hover:text-brand-forest dark:hover:text-brand-ivory'
                }`}
              >
                Portfolio Rollout Tiers
              </button>
              <button
                type="button"
                onClick={() => setPricingView('unit')}
                className={`px-4 py-2 font-mono text-[11px] uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  pricingView === 'unit'
                    ? 'bg-brand-forest dark:bg-brand-gold text-brand-ivory dark:text-brand-forest font-bold'
                    : 'text-brand-charcoal/75 dark:text-brand-sage hover:text-brand-forest dark:hover:text-brand-ivory'
                }`}
              >
                Unit-Level Packages
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-sm border border-brand-forest/15 dark:border-white/10 bg-white dark:bg-brand-charcoal shadow-sm">
            <div className="overflow-x-auto">
              {pricingView === 'portfolio' ? (
                <table className="w-full text-left border-collapse tabular-nums">
                  <thead>
                    <tr className="bg-brand-ivory/80 dark:bg-brand-black/60 border-b border-brand-forest/15 dark:border-white/10">
                      <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-charcoal/75 dark:text-brand-sage">
                        Portfolio Scenario
                      </th>
                      <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-charcoal/75 dark:text-brand-sage">
                        ESD Allocation
                      </th>
                      <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-charcoal/75 dark:text-brand-sage">
                        Beneficiaries &amp; Mix
                      </th>
                      <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-charcoal/75 dark:text-brand-sage">
                        Total PV
                      </th>
                      <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-charcoal/75 dark:text-brand-sage">
                        Annual Yield &amp; Scope 3
                      </th>
                      <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-forest dark:text-brand-gold bg-brand-gold/10">
                        10-Yr Opex Saved
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-forest/10 dark:divide-white/10 text-sm">
                    {PORTFOLIO_TIERS.map((tier) => (
                      <tr
                        key={tier.name}
                        className="hover:bg-brand-ivory/40 dark:hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="p-4 sm:p-5 whitespace-nowrap">
                          <div className="font-serif text-lg font-semibold text-brand-forest dark:text-brand-ivory">
                            {tier.name}
                          </div>
                          <div className="font-mono text-[11px] text-brand-charcoal/65 dark:text-brand-sage/75">
                            {tier.sub}
                          </div>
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
                        <td className="p-4 sm:p-5 whitespace-nowrap">
                          <div className="font-mono text-xs text-brand-forest dark:text-brand-ivory">
                            {tier.annualYield}
                          </div>
                          <div className="font-mono text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                            ({tier.carbonAvoided})
                          </div>
                        </td>
                        <td className="p-4 sm:p-5 font-mono font-bold text-brand-forest dark:text-brand-ivory bg-brand-gold/[0.06] whitespace-nowrap">
                          {tier.opexSaved}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left border-collapse tabular-nums">
                  <thead>
                    <tr className="bg-brand-ivory/80 dark:bg-brand-black/60 border-b border-brand-forest/15 dark:border-white/10">
                      <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-charcoal/75 dark:text-brand-sage">
                        Intervention Tier
                      </th>
                      <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-charcoal/75 dark:text-brand-sage">
                        Verified Technical Architecture
                      </th>
                      <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-charcoal/75 dark:text-brand-sage">
                        Turnkey Capex
                      </th>
                      <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-charcoal/75 dark:text-brand-sage">
                        Est. Tariff Saving
                      </th>
                      <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-widest text-brand-forest dark:text-brand-gold bg-brand-gold/10">
                        Scope 3 Avoided
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-forest/10 dark:divide-white/10 text-sm">
                    {UNIT_PACKAGES.map((pkg) => (
                      <tr
                        key={pkg.tier}
                        className="hover:bg-brand-ivory/40 dark:hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="p-4 sm:p-5 whitespace-nowrap">
                          <div className="font-serif text-lg font-semibold text-brand-forest dark:text-brand-ivory">
                            {pkg.tier}
                          </div>
                          <div className="font-mono text-[11px] text-brand-gold-dark dark:text-brand-gold font-semibold">
                            {pkg.system}
                          </div>
                        </td>
                        <td className="p-4 sm:p-5 text-xs sm:text-sm text-brand-charcoal/85 dark:text-brand-sage/90 font-light">
                          {pkg.spec}
                        </td>
                        <td className="p-4 sm:p-5 font-mono font-bold text-brand-gold-dark dark:text-brand-gold whitespace-nowrap">
                          {pkg.capex}
                        </td>
                        <td className="p-4 sm:p-5 font-mono text-xs sm:text-sm text-brand-forest dark:text-brand-ivory whitespace-nowrap">
                          {pkg.saving}
                        </td>
                        <td className="p-4 sm:p-5 font-mono font-semibold text-emerald-700 dark:text-emerald-400 bg-brand-gold/[0.06] whitespace-nowrap">
                          {pkg.scope3}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          <p className="mt-3 text-[11px] text-brand-charcoal/65 dark:text-brand-sage/70 italic">
            *Indicative projections based on 1,790 kWh/kWp/yr SA Highveld solar resource &amp; 0.98 tCO2e/MWh Eskom grid emissions factor; exact site ROI &amp; Ruraflex bill offsets are verified during Phase 2 Feasibility Audits.
          </p>

          {/* Blended Finance Multiplier & Daylight-Only Cost Optimisation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="p-6 rounded-sm bg-brand-forest text-brand-ivory border border-brand-gold/40">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-gold font-semibold">
                  BLENDED FINANCE MULTIPLIER · 2.0X–2.5X REACH
                </span>
                <TrendingUp className="w-4 h-4 text-brand-gold shrink-0" />
              </div>
              <p className="text-xs sm:text-sm text-brand-sage leading-relaxed font-light">
                Instead of 100% grant-funding only 5 suppliers, pair a <strong className="text-white font-medium">40%–50% ESD Grant subsidy</strong> with commercial Agri-Green debt or CENERGYS&apos; <strong className="text-white font-medium">60-month Rent-to-Own framework</strong>—unlocking 2x to 2.5x more solar capacity across your supplier network with the exact same ESD budget.
              </p>
            </div>

            <div className="p-6 rounded-sm bg-white dark:bg-brand-charcoal border border-brand-forest/15 dark:border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-gold-dark dark:text-brand-gold font-semibold">
                  DAYLIGHT-ONLY COST OPTIMISATION · UP TO 30% LOWER CAPEX
                </span>
                <Layers className="w-4 h-4 text-brand-gold-dark dark:text-brand-gold shrink-0" />
              </div>
              <p className="text-xs sm:text-sm text-brand-charcoal/80 dark:text-brand-sage/90 leading-relaxed font-light">
                Where suppliers operate primarily daytime irrigation, cold-room pull-down, or machining shifts with generator/grid backup, <strong className="text-brand-forest dark:text-brand-ivory font-medium">Battery-Free Daylight-Only configurations</strong> reduce per-site Capex by up to <strong className="text-brand-forest dark:text-brand-ivory font-medium">30%</strong>, expanding beneficiary headcount even further.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive 3-Tab Boardroom Governance & Onboarding Dossier */}
        <div className="rounded-sm border border-brand-forest/15 dark:border-white/10 bg-white dark:bg-brand-charcoal overflow-hidden shadow-sm">
          {/* Dossier Tab Header */}
          <div className="p-5 sm:p-6 border-b border-brand-forest/10 dark:border-white/10 bg-brand-ivory/60 dark:bg-brand-black/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-gold-dark dark:text-brand-gold block mb-1">
                BOARDROOM EXECUTION &amp; AUDIT GOVERNANCE
              </span>
              <h3 className="text-2xl font-serif font-semibold text-brand-forest dark:text-brand-ivory">
                Project Charter, SANAS Dossier &amp; 14-Day Onboarding
              </h3>
            </div>

            <div className="inline-flex flex-wrap p-1 bg-white dark:bg-brand-black rounded-sm border border-brand-forest/15 dark:border-white/10 gap-1">
              <button
                type="button"
                onClick={() => setDossierTab('timeline')}
                className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  dossierTab === 'timeline'
                    ? 'bg-brand-forest dark:bg-brand-gold text-brand-ivory dark:text-brand-forest font-bold'
                    : 'text-brand-charcoal/75 dark:text-brand-sage hover:text-brand-forest dark:hover:text-brand-ivory'
                }`}
              >
                8-Week EPC Timeline
              </button>
              <button
                type="button"
                onClick={() => setDossierTab('sanas')}
                className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  dossierTab === 'sanas'
                    ? 'bg-brand-forest dark:bg-brand-gold text-brand-ivory dark:text-brand-forest font-bold'
                    : 'text-brand-charcoal/75 dark:text-brand-sage hover:text-brand-forest dark:hover:text-brand-ivory'
                }`}
              >
                SANAS Pack &amp; Register
              </button>
              <button
                type="button"
                onClick={() => setDossierTab('safeguards')}
                className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  dossierTab === 'safeguards'
                    ? 'bg-brand-forest dark:bg-brand-gold text-brand-ivory dark:text-brand-forest font-bold'
                    : 'text-brand-charcoal/75 dark:text-brand-sage hover:text-brand-forest dark:hover:text-brand-ivory'
                }`}
              >
                Risk Safeguards &amp; 14-Day Path
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6 sm:p-8">
            {dossierTab === 'timeline' && (
              <div className="space-y-6">
                {/* Milestone Tranches & Pre-FYE Fast-Track Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-sm bg-brand-ivory/70 dark:bg-brand-black/50 border border-brand-forest/10 dark:border-white/10">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-brand-gold-dark dark:text-brand-gold mb-1 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" />
                      MILESTONE-GATED TRANCHES (40% · 40% · 20%)
                    </div>
                    <p className="text-xs sm:text-sm text-brand-charcoal/85 dark:text-brand-sage font-light">
                      <strong className="text-brand-forest dark:text-brand-ivory font-medium">Tranche 1 (40%):</strong> LOI &amp; Equipment Lock ·{' '}
                      <strong className="text-brand-forest dark:text-brand-ivory font-medium">Tranche 2 (40%):</strong> Verified Site Delivery ·{' '}
                      <strong className="text-brand-forest dark:text-brand-ivory font-medium">Tranche 3 (20%):</strong> Signed CoC &amp; SANAS Pack.
                    </p>
                  </div>

                  <div className="p-4 rounded-sm bg-brand-forest text-brand-ivory border border-brand-gold/40">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-brand-gold mb-1 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      FINANCIAL YEAR-END FAST-TRACK (10 BUSINESS DAYS)
                    </div>
                    <p className="text-xs sm:text-sm text-brand-sage font-light">
                      For corporates approaching February, March, or June financial year-ends, Phases 1–3 run concurrently in <strong className="text-white font-medium">10 business days</strong> so qualifying ESD spend and asset allocation lock prior to audit cut-off.
                    </p>
                  </div>
                </div>

                {/* 6-Phase / 8-Week Table */}
                <div className="overflow-x-auto rounded-sm border border-brand-forest/10 dark:border-white/10">
                  <table className="w-full text-left border-collapse tabular-nums">
                    <thead>
                      <tr className="bg-brand-ivory/80 dark:bg-brand-black/60 border-b border-brand-forest/10 dark:border-white/10">
                        <th className="p-3.5 font-mono text-[10px] uppercase tracking-widest text-brand-charcoal/70 dark:text-brand-sage">
                          Phase
                        </th>
                        <th className="p-3.5 font-mono text-[10px] uppercase tracking-widest text-brand-charcoal/70 dark:text-brand-sage">
                          Window
                        </th>
                        <th className="p-3.5 font-mono text-[10px] uppercase tracking-widest text-brand-charcoal/70 dark:text-brand-sage">
                          Engineering &amp; Compliance Execution
                        </th>
                        <th className="p-3.5 font-mono text-[10px] uppercase tracking-widest text-brand-forest dark:text-brand-gold">
                          Gate Verification Deliverable
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-forest/10 dark:divide-white/10 text-xs sm:text-sm">
                      {EPC_PHASES.map((item) => (
                        <tr
                          key={item.phase}
                          className="hover:bg-brand-ivory/35 dark:hover:bg-white/[0.02] transition-colors"
                        >
                          <td className="p-3.5 font-mono font-bold text-brand-gold-dark dark:text-brand-gold whitespace-nowrap">
                            {item.phase}
                          </td>
                          <td className="p-3.5 font-mono text-brand-forest dark:text-brand-ivory whitespace-nowrap">
                            {item.window}
                          </td>
                          <td className="p-3.5 text-brand-charcoal/85 dark:text-brand-sage/90 font-light leading-relaxed">
                            {item.execution}
                          </td>
                          <td className="p-3.5 font-medium text-brand-forest dark:text-brand-ivory">
                            {item.deliverable}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {dossierTab === 'sanas' && (
              <div className="space-y-8">
                {/* Quantified ESG Metrics + Turnkey SANAS Dossier */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-sm bg-brand-forest text-brand-ivory border border-brand-gold/35">
                    <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-gold mb-3 font-semibold">
                      QUANTIFIED ESG &amp; IMPACT METRICS REPORTED
                    </div>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-brand-sage font-light">
                      <li className="flex items-start gap-2">
                        <span className="text-brand-gold font-bold">·</span>
                        <span>
                          <strong className="text-white font-medium">Time-of-Use Yield Log:</strong> Peak vs. Standard/Off-Peak kWh / MWh generated per site from inverter telemetry.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-brand-gold font-bold">·</span>
                        <span>
                          <strong className="text-white font-medium">Verified Rand Savings:</strong> Monthly electricity bill reduction &amp; diesel displacement per supplier beneficiary.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-brand-gold font-bold">·</span>
                        <span>
                          <strong className="text-white font-medium">Scope 3 &amp; CBAM Ledger:</strong> Annual tCO2e emissions avoided (GHG Protocol Scope 3 Category 1 methodology).
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-brand-gold font-bold">·</span>
                        <span>
                          <strong className="text-white font-medium">Socio-Economic Impact:</strong> Jobs protected, agricultural cold-chain losses prevented &amp; geo-tagged serial asset register.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-sm bg-brand-ivory/75 dark:bg-brand-black/55 border border-brand-forest/15 dark:border-white/10">
                    <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-gold-dark dark:text-brand-gold mb-3 font-semibold flex items-center gap-2">
                      <FileCheck2 className="w-4 h-4" />
                      TURNKEY SANAS VERIFICATION DOSSIER
                    </div>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-brand-charcoal/85 dark:text-brand-sage font-light">
                      <li className="flex items-start gap-2">
                        <span className="text-brand-gold-dark dark:text-brand-gold font-bold">·</span>
                        <span>
                          <strong className="text-brand-forest dark:text-brand-ivory font-medium">Executed Tripartite Agreements:</strong> Signed SD/ED agreements detailing grant terms, assets &amp; non-repayable status.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-brand-gold-dark dark:text-brand-gold font-bold">·</span>
                        <span>
                          <strong className="text-brand-forest dark:text-brand-ivory font-medium">Beneficiary Proof:</strong> Verified CIPC registration &amp; signed DTIC Sworn B-BBEE Affidavits for every funded supplier.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-brand-gold-dark dark:text-brand-gold font-bold">·</span>
                        <span>
                          <strong className="text-brand-forest dark:text-brand-ivory font-medium">Financial Audit Trail:</strong> SARS-compliant tax invoices, tranche proof of payment &amp; asset ownership transfer notes.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-brand-gold-dark dark:text-brand-gold font-bold">·</span>
                        <span>
                          <strong className="text-brand-forest dark:text-brand-ivory font-medium">Technical &amp; Beneficiary Sign-Off:</strong> Valid SANS 10142-1 CoCs &amp; signed Beneficiary Confirmation Letters.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Statutory, Technical & Risk Compliance Register */}
                <div>
                  <h4 className="font-serif text-xl font-semibold text-brand-forest dark:text-brand-ivory mb-3">
                    Statutory, Technical &amp; Risk Compliance Register
                  </h4>
                  <div className="overflow-x-auto rounded-sm border border-brand-forest/10 dark:border-white/10">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-brand-ivory/80 dark:bg-brand-black/60 border-b border-brand-forest/10 dark:border-white/10">
                          <th className="p-3.5 font-mono text-[10px] uppercase tracking-widest text-brand-charcoal/70 dark:text-brand-sage">
                            Compliance Pillar
                          </th>
                          <th className="p-3.5 font-mono text-[10px] uppercase tracking-widest text-brand-charcoal/70 dark:text-brand-sage">
                            Verified Standard / Registration Reference
                          </th>
                          <th className="p-3.5 font-mono text-[10px] uppercase tracking-widest text-brand-forest dark:text-brand-gold">
                            Onboarding Pack Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-forest/10 dark:divide-white/10 text-xs sm:text-sm">
                        {COMPLIANCE_REGISTER.map((row) => (
                          <tr
                            key={row.pillar}
                            className="hover:bg-brand-ivory/35 dark:hover:bg-white/[0.02] transition-colors"
                          >
                            <td className="p-3.5 font-medium text-brand-forest dark:text-brand-ivory whitespace-nowrap">
                              {row.pillar}
                            </td>
                            <td className="p-3.5 text-brand-charcoal/85 dark:text-brand-sage/90 font-light">
                              {row.standard}
                            </td>
                            <td className="p-3.5 font-mono text-[11px] font-semibold text-brand-gold-dark dark:text-brand-gold whitespace-nowrap">
                              {row.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {dossierTab === 'safeguards' && (
              <div className="space-y-8">
                {/* 4 Corporate Risk Safeguards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {RISK_SAFEGUARDS.map((item) => (
                    <div
                      key={item.index}
                      className="p-5 rounded-sm bg-brand-ivory/60 dark:bg-brand-black/50 border border-brand-forest/10 dark:border-white/10"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-gold-dark dark:text-brand-gold block mb-1.5">
                        SAFEGUARD {item.index}
                      </span>
                      <h4 className="font-serif text-lg font-semibold text-brand-forest dark:text-brand-ivory mb-2">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-brand-charcoal/80 dark:text-brand-sage/90 font-light leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* 3-Step 14-Day Fast-Track Onboarding Path */}
                <div className="pt-6 border-t border-brand-forest/10 dark:border-white/10">
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-gold-dark dark:text-brand-gold block mb-1">
                        14-DAY FAST-TRACK ONBOARDING
                      </span>
                      <h4 className="font-serif text-xl sm:text-2xl font-semibold text-brand-forest dark:text-brand-ivory">
                        Your 3-Step Committee Onboarding Path
                      </h4>
                    </div>
                    <Calendar className="w-5 h-5 text-brand-gold-dark dark:text-brand-gold shrink-0 hidden sm:block" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {ONBOARDING_STEPS.map((item) => (
                      <div
                        key={item.step}
                        className="p-5 rounded-sm bg-white dark:bg-brand-black/60 border border-brand-gold/30 flex flex-col justify-between"
                      >
                        <div>
                          <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-brand-gold-dark dark:text-brand-gold mb-2">
                            {item.step}
                          </div>
                          <h5 className="font-serif text-lg font-semibold text-brand-forest dark:text-brand-ivory mb-2">
                            {item.title}
                          </h5>
                          <p className="text-xs sm:text-sm text-brand-charcoal/80 dark:text-brand-sage/90 font-light leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Governance & Proposal Action Strip */}
        <div className="mt-8 pt-6 border-t border-brand-forest/10 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-brand-charcoal/75 dark:text-brand-sage">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-brand-gold-dark dark:text-brand-gold shrink-0" />
            <span>
              Carter Energy Solutions (Pty) Ltd · CIPC 2025/852718/07 · SARS 9218382282 · 1-Business-Day Corporate ESD Response SLA
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            {onOpenProposalModal && (
              <button
                type="button"
                onClick={onOpenProposalModal}
                className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider font-semibold text-brand-forest dark:text-brand-gold hover:underline cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Preview 7-Page Proposal</span>
              </button>
            )}
            <a
              href={OFFICIAL_ESD_PROPOSAL_URL}
              download={OFFICIAL_ESD_PROPOSAL_FILENAME}
              className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider font-semibold text-brand-forest dark:text-brand-gold hover:underline"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Boardroom ESD Proposal (PDF)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
