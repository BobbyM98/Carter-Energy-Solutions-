import React, { useState } from 'react';
import { TrendingUp, Zap, Info, FileText, ShieldCheck, Download, Compass, Leaf } from 'lucide-react';
import { RoiChart } from './RoiChart';

export const Calculator: React.FC = () => {
  const [bill, setBill] = useState<string>('12000');
  const [orientation, setOrientation] = useState<'east-west' | 'north-tilted'>('east-west');

  const monthlyBill = parseFloat(bill.replace(/[^0-9.]/g, '')) || 0;
  const yieldFactor = orientation === 'east-west' ? 0.45 : 0.41;
  const monthlySavings = (monthlyBill * yieldFactor).toFixed(0);
  const remainingBill = (monthlyBill * (1 - yieldFactor)).toFixed(0);
  const yearlySavings = (monthlyBill * 12 * yieldFactor).toFixed(0);
  const tenYearSavings = (monthlyBill * 12 * yieldFactor * 10 * 1.12).toFixed(0);

  // Preliminary engineering sizing estimates based on South African tariff (~R3.20/kWh) and specific yield (~5.0 kWh/kWp/day)
  const estimatedMonthlyKwhDemand = monthlyBill > 0 ? Math.round(monthlyBill / 3.2) : 0;
  const estimatedOffsetKwh = Math.round(estimatedMonthlyKwhDemand * yieldFactor);
  const recommendedKwp = monthlyBill > 0 ? Math.max(4.55, Number((estimatedOffsetKwh / 150).toFixed(1))) : 0;
  const estimatedPanels = monthlyBill > 0 ? Math.max(8, Math.ceil((recommendedKwp * 1000) / 550)) : 0;

  // Scope 3 Carbon Avoided (0.98 tCO2e per MWh Eskom grid emissions factor — GHG Protocol / EU CBAM ready)
  const annualOffsetMwh = (estimatedOffsetKwh * 12) / 1000;
  const annualScope3Tonnes = monthlyBill > 0 ? Number((annualOffsetMwh * 0.98).toFixed(1)) : 0;

  // Indicative Commercial System CAPEX (~R 15,500 / kWp turnkey EPC benchmark) & SARS Section 12B 27% Corporate Tax Shield (< 1 MW)
  const indicativeCapex = monthlyBill > 0 ? Math.round(recommendedKwp * 15500) : 0;
  const section12bTaxShield = monthlyBill > 0 ? Math.round(indicativeCapex * 0.27) : 0;

  const exportToPDF = async () => {
    if (monthlyBill <= 0) return;

    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = 210;
    const marginX = 18;
    const contentWidth = pageWidth - marginX * 2; // 174mm
    const rightX = pageWidth - marginX; // 192mm
    const refNumber = `CES-ROI-${Math.floor(100000 + Math.random() * 900000)}`;

    const drawDivider = (yPos: number, color: string = '#E2E8F0') => {
      doc.setDrawColor(color);
      doc.setLineWidth(0.3);
      doc.line(marginX, yPos, rightX, yPos);
    };

    // Deep Forest Header Band (matches official 7-page CENERGYS boardroom styling)
    doc.setFillColor('#102C26');
    doc.rect(0, 0, pageWidth, 38, 'F');
    doc.setFillColor('#D6BE82');
    doc.rect(0, 38, pageWidth, 1.8, 'F');

    // Left Brand Identity (max ~85mm wide — zero risk of colliding with right column)
    doc.setTextColor('#F5F3EB');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('CENERGYS  |  CARTER ENERGY', marginX, 14);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor('#BBC9C1');
    doc.text('Carter Energy Solutions (Pty) Ltd  |  CIPC: 2025/852718/07  |  B-BBEE Level 1 EME', marginX, 20.5);
    doc.text('Tel: +27 60 292 4523  |  Email: info@cenergys.space  |  https://cenergys.space', marginX, 25.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor('#D6BE82');
    doc.text('PRELIMINARY SOLAR FEASIBILITY & SCOPE 3 SIMULATION', marginX, 33);

    // Right Document Metadata (cleanly separated at right margin)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor('#D6BE82');
    doc.text('FEASIBILITY BRIEF', rightX, 14, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor('#F5F3EB');
    doc.text(`Generated: ${new Date().toLocaleDateString('en-ZA')}`, rightX, 20.5, { align: 'right' });
    doc.text(`Ref: ${refNumber}`, rightX, 25.5, { align: 'right' });

    // 1. EXECUTIVE INFRASTRUCTURE PROFILE
    let cursorY = 50;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor('#102C26');
    doc.text('1. PRELIMINARY ENGINEERING & SIZING PROFILE', marginX, cursorY);

    cursorY += 5.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor('#334155');
    const introText =
      'This preliminary desk simulation provides indicative solar sizing, Eskom/municipal tariff offset estimates, Scope 3 carbon displacement, and SARS Section 12B tax shield context based on your monthly electricity spend. Final system output is confirmed following an on-site structural, shading, and SANS 10142-1 engineering audit.';
    const splitIntro = doc.splitTextToSize(introText, contentWidth);
    doc.text(splitIntro, marginX, cursorY);
    cursorY += splitIntro.length * 4.2 + 3;

    // Target Grid Metrics Card (2 balanced columns with vertical divider)
    const specBoxHeight = 33;
    doc.setFillColor('#F5F3EB');
    doc.setDrawColor('#D6BE82');
    doc.setLineWidth(0.35);
    doc.rect(marginX, cursorY, contentWidth, specBoxHeight, 'FD');

    const midX = marginX + contentWidth * 0.46;
    doc.setDrawColor('#D6BE82');
    doc.setLineWidth(0.25);
    doc.line(midX, cursorY + 4, midX, cursorY + specBoxHeight - 4);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor('#102C26');
    doc.text('MUNICIPAL SPEND PROFILE', marginX + 5, cursorY + 7);
    doc.text('INDICATIVE SYSTEM SPECIFICATION', midX + 5, cursorY + 7);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor('#222B2A');
    doc.text(`Monthly Utility Spend: R ${monthlyBill.toLocaleString()}`, marginX + 5, cursorY + 14);
    doc.text(`Calculated Annual Spend: R ${(monthlyBill * 12).toLocaleString()}`, marginX + 5, cursorY + 20.5);
    doc.text(`Estimated Demand: ~${estimatedMonthlyKwhDemand.toLocaleString()} kWh/mo`, marginX + 5, cursorY + 27);

    let suggestedSystem = 'CES MINI / CORE System';
    if (monthlyBill > 7000) {
      suggestedSystem = 'CES MEGA / VERT-X COMMERCIAL';
    } else if (monthlyBill > 3500) {
      suggestedSystem = 'CES MAXI 3PH / ULTRA BIZ';
    } else if (monthlyBill > 2000) {
      suggestedSystem = 'CES ULTRA (Single Phase)';
    }

    doc.text(`Recommended Tier: ${suggestedSystem}`, midX + 5, cursorY + 14);
    doc.text(`Indicative Array Size: ~${recommendedKwp} kWp (${estimatedPanels}x 550W Panels)`, midX + 5, cursorY + 20.5);
    doc.text(
      `Geometry: ${orientation === 'east-west' ? '90° Vertical East–West Bifacial' : '25° North-Facing Monocrystalline'}`,
      midX + 5,
      cursorY + 27
    );

    // 2. FINANCIAL RETURN & ROI CUMULATIVE OFFSETS
    cursorY += specBoxHeight + 11;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor('#102C26');
    doc.text('2. INDICATIVE CUMULATIVE OFFSET PROJECTIONS', marginX, cursorY);

    cursorY += 4.5;
    doc.setFillColor('#102C26');
    doc.rect(marginX, cursorY, contentWidth, 7.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor('#FFFFFF');
    doc.text('Simulation Horizon', marginX + 4, cursorY + 5);
    doc.text('Yield Assumption', marginX + 52, cursorY + 5);
    doc.text('Tariff Escalation Basis', marginX + 98, cursorY + 5);
    doc.text('Estimated Offset Value', rightX - 4, cursorY + 5, { align: 'right' });

    const fiveYearSavings = (monthlyBill * 12 * yieldFactor * 5 * 1.06).toFixed(0);
    const offsetRows = [
      {
        horizon: 'Year 1 Annual Offset',
        assumption: `Self-Consumption (${Math.round(yieldFactor * 100)}%)`,
        escalation: 'Baseline Municipal Tariff',
        value: `R ${Number(yearlySavings).toLocaleString()}`,
        highlight: false
      },
      {
        horizon: 'Year 5 Cumulative Offset',
        assumption: orientation === 'east-west' ? 'Eskom AM/PM Peak Alignment' : 'Midday Offset Profile',
        escalation: '12% p.a. Eskom / Municipal',
        value: `R ${Number(fiveYearSavings).toLocaleString()}`,
        highlight: false
      },
      {
        horizon: 'Year 10 Cumulative Offset',
        assumption: 'Bifacial / Mono Longevity',
        escalation: 'Compounded Escalation',
        value: `R ${Number(tenYearSavings).toLocaleString()}`,
        highlight: true
      }
    ];

    cursorY += 7.5;
    offsetRows.forEach((row, idx) => {
      doc.setFillColor(idx % 2 === 0 ? '#FFFFFF' : '#F8FAFC');
      doc.rect(marginX, cursorY, contentWidth, 7.5, 'F');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor('#334155');
      doc.text(row.horizon, marginX + 4, cursorY + 5);
      doc.text(row.assumption, marginX + 52, cursorY + 5);
      doc.text(row.escalation, marginX + 98, cursorY + 5);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(row.highlight ? '#9A7D3B' : '#102C26');
      doc.text(row.value, rightX - 4, cursorY + 5, { align: 'right' });
      cursorY += 7.5;
    });

    drawDivider(cursorY + 2, '#E2E8F0');

    // 3. SCOPE 3 CARBON AVOIDED & SARS SECTION 12B TAX SHIELD
    cursorY += 11;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor('#102C26');
    doc.text('3. SCOPE 3 CARBON AVOIDED & SARS SECTION 12B TAX SHIELD', marginX, cursorY);

    cursorY += 5;
    const tileGap = 6;
    const tileWidth = (contentWidth - tileGap) / 2; // 84mm each
    const tileHeight = 20;

    // Tile A: Scope 3 Carbon Avoided
    doc.setFillColor('#F0FDF4');
    doc.setDrawColor('#BBF7D0');
    doc.setLineWidth(0.35);
    doc.rect(marginX, cursorY, tileWidth, tileHeight, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor('#166534');
    doc.text('ANNUAL SCOPE 3 CARBON AVOIDED', marginX + 4.5, cursorY + 5.5);

    doc.setFontSize(12);
    doc.setTextColor('#102C26');
    doc.text(`~${annualScope3Tonnes.toLocaleString()} tCO2e / yr`, marginX + 4.5, cursorY + 12.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.3);
    doc.setTextColor('#475569');
    doc.text('0.98 tCO2e/MWh Eskom factor  |  GHG & EU CBAM ready', marginX + 4.5, cursorY + 17);

    // Tile B: SARS Section 12B Tax Shield
    const tileBX = marginX + tileWidth + tileGap;
    doc.setFillColor('#FFFBEB');
    doc.setDrawColor('#FDE68A');
    doc.setLineWidth(0.35);
    doc.rect(tileBX, cursorY, tileWidth, tileHeight, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor('#B45309');
    doc.text('SARS SECTION 12B TAX SHIELD (27%)', tileBX + 4.5, cursorY + 5.5);

    doc.setFontSize(12);
    doc.setTextColor('#102C26');
    doc.text(`~R ${section12bTaxShield.toLocaleString()}`, tileBX + 4.5, cursorY + 12.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.3);
    doc.setTextColor('#78350F');
    doc.text(`100% Year-1 deduction (<1 MW) on ~R ${indicativeCapex.toLocaleString()} CAPEX`, tileBX + 4.5, cursorY + 17);

    // Notes box underneath tiles (dynamically sized so text never clips)
    cursorY += tileHeight + 4;
    const sarsText1 =
      `Section 12B & 12L: Qualifying commercial PV installations under 1 MW are eligible for a 100% Year-1 accelerated depreciation deduction (27% corporate income tax shield, subject to independent tax advisor sign-off), alongside extended Section 12L energy-efficiency allowances through 31 Dec 2030.`;
    const sarsText2 =
      'Blended Corporate ESD Finance: Pairing a 40%–50% B-BBEE Supplier Development grant (100% DTIC Benefit Factor Matrix recognition) with CENERGYS 60-month Rent-to-Own unlocks 2x–2.5x more beneficiary supplier sites.';
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.9);
    const splitSars1 = doc.splitTextToSize(sarsText1, contentWidth - 10);
    const splitSars2 = doc.splitTextToSize(sarsText2, contentWidth - 10);
    const notesBoxHeight = (splitSars1.length + splitSars2.length) * 3.9 + 11;

    doc.setFillColor('#F8FAFC');
    doc.setDrawColor('#E2E8F0');
    doc.setLineWidth(0.35);
    doc.rect(marginX, cursorY, contentWidth, notesBoxHeight, 'FD');

    doc.setTextColor('#334155');
    doc.text(splitSars1, marginX + 5, cursorY + 5.5);
    doc.text(splitSars2, marginX + 5, cursorY + 5.5 + splitSars1.length * 3.9 + 2.5);

    // 4. ENGINEERING & GOVERNANCE NOTICE
    cursorY += notesBoxHeight + 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor('#102C26');
    doc.text('4. ENGINEERING & GOVERNANCE NOTICE', marginX, cursorY);

    cursorY += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.9);
    doc.setTextColor('#475569');
    const disclaimerText =
      'Notice: This document represents a preliminary desk simulation and does not constitute a guaranteed financial return or binding engineering quotation. Actual photovoltaic output varies according to local solar irradiation, ambient temperature, shading, structural azimuth, and Eskom/municipal tariff structures. All installations are executed under DoEL-Registered Electrical Contractor (IE/MIE) general control & supervision (SANS 10142-1 / 10142-1-2 CoC, NRS 097-2-1, SANS 10160-3).';
    doc.text(doc.splitTextToSize(disclaimerText, contentWidth), marginX, cursorY);

    // Footer Block (Deep Forest with Muted Gold top hairline)
    doc.setFillColor('#D6BE82');
    doc.rect(0, 276.5, pageWidth, 1, 'F');
    doc.setFillColor('#102C26');
    doc.rect(0, 277.5, pageWidth, 19.5, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor('#D6BE82');
    doc.text('CARTER ENERGY SOLUTIONS (PTY) LTD — CENERGYS', marginX, 285);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor('#F5F3EB');
    doc.text(
      'CIPC: 2025/852718/07  |  SARS: 9218382282  |  CETA: ACC/20/07/00029 · PSBE/ROY/20/100  |  DoEL IE/MIE · SANS 10142-1 & NRS 097-2-1',
      marginX,
      290.5
    );

    doc.save(`Cenergys_Feasibility_Simulation_R${monthlyBill}.pdf`);
  };

  return (
    <div
      id="calculator"
      className="dark:bg-brand-charcoal/80 bg-white p-8 md:p-10 rounded-sm border dark:border-white/10 border-brand-forest/15 shadow-xl relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 p-8 opacity-[0.04] pointer-events-none">
        <Zap className="w-36 h-36 text-brand-gold" />
      </div>

      <div className="relative z-10">
        <div className="mb-8 border-b border-brand-forest/10 dark:border-white/10 pb-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-gold-dark dark:text-brand-gold block mb-2">
            PRELIMINARY SOLAR SUITABILITY &amp; YIELD SIMULATOR
          </span>
          <h3 className="text-2xl md:text-3xl font-serif dark:text-brand-ivory text-brand-forest mb-2">
            Estimate Vert-X &amp; Hybrid System Output
          </h3>
          <p className="dark:text-brand-sage text-slate-600 font-light text-sm leading-relaxed">
            Model your indicative array capacity, monthly kWh production, and 20-year cumulative tariff offset based on your current electricity expenditure.
          </p>
        </div>

        <div className="space-y-6">
          {/* Array Architecture Toggle */}
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 dark:text-brand-sage mb-2.5">
              1. Select Installation Geometry
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setOrientation('east-west')}
                className={`p-3 rounded-sm border text-left transition-all ${
                  orientation === 'east-west'
                    ? 'bg-brand-forest text-brand-ivory border-brand-gold'
                    : 'bg-brand-ivory/50 dark:bg-brand-black/40 text-slate-700 dark:text-brand-sage border-brand-forest/10 dark:border-white/10 hover:border-brand-gold/40'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-xs font-semibold">90° Vertical Bifacial</span>
                  <Compass className="w-3.5 h-3.5 text-brand-gold" />
                </div>
                <span className="block text-[11px] opacity-80">East-West Dual-Peak (Morning &amp; Evening)</span>
              </button>

              <button
                type="button"
                onClick={() => setOrientation('north-tilted')}
                className={`p-3 rounded-sm border text-left transition-all ${
                  orientation === 'north-tilted'
                    ? 'bg-brand-forest text-brand-ivory border-brand-gold'
                    : 'bg-brand-ivory/50 dark:bg-brand-black/40 text-slate-700 dark:text-brand-sage border-brand-forest/10 dark:border-white/10 hover:border-brand-gold/40'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-xs font-semibold">North Tilted Mono</span>
                  <Compass className="w-3.5 h-3.5 text-brand-gold" />
                </div>
                <span className="block text-[11px] opacity-80">Standard Midday Peak Curve</span>
              </button>
            </div>
          </div>

          {/* Monthly Bill Input */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="bill"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] dark:text-brand-gold text-brand-gold-dark font-semibold"
                >
                  2. Monthly Electricity Spend (ZAR)
                </label>
                <div className="group/tooltip relative">
                  <Info className="w-3.5 h-3.5 text-slate-400 cursor-help" />
                  <div className="invisible group-hover/tooltip:visible opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-3 bg-brand-forest text-brand-ivory text-xs rounded-sm shadow-lg z-50 pointer-events-none">
                    Enter your average monthly Eskom or Municipal electricity invoice in South African Rand (ZAR).
                  </div>
                </div>
              </div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 dark:text-brand-sage/60">
                Benchmarks
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
              {[
                { label: 'R2,500', value: '2500', desc: 'Residential' },
                { label: 'R5,000', value: '5000', desc: 'Large Estate' },
                { label: 'R12,000', value: '12000', desc: 'Commercial' },
                { label: 'R35,000', value: '35000', desc: 'Agri / Factory' }
              ].map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setBill(p.value)}
                  className={`py-2 px-3 rounded-sm text-center transition-all border ${
                    bill === p.value
                      ? 'bg-brand-gold border-brand-gold text-brand-black font-bold'
                      : 'bg-brand-ivory/50 hover:bg-brand-ivory dark:bg-brand-black/50 dark:hover:bg-white/10 dark:text-brand-ivory text-brand-forest border-brand-forest/10 dark:border-white/10 text-xs'
                  }`}
                >
                  <div className="font-mono font-semibold tabular-nums">{p.label}</div>
                  <div className="text-[10px] opacity-75 font-normal leading-none mt-0.5">{p.desc}</div>
                </button>
              ))}
            </div>

            <div className="relative group mb-3">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 dark:text-brand-sage text-slate-500 text-2xl font-mono pointer-events-none group-focus-within:text-brand-gold transition-colors">
                R
              </span>
              <input
                type="number"
                id="bill"
                value={bill}
                onChange={(e) => setBill(e.target.value)}
                placeholder="12000"
                className="w-full bg-brand-ivory/40 dark:bg-brand-black/60 border border-brand-forest/15 dark:border-white/15 rounded-sm py-3.5 pl-12 pr-4 dark:text-brand-ivory text-brand-forest placeholder-slate-400 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold text-2xl font-mono tabular-nums transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>

            {/* Preliminary Engineering Sizing Strip */}
            {monthlyBill > 0 && (
              <div className="p-4 bg-brand-ivory/70 dark:bg-brand-black/60 rounded-sm border border-brand-forest/10 dark:border-white/10 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-brand-sage">Recommended Architecture:</span>
                  <span className="font-mono font-semibold text-brand-forest dark:text-brand-gold">
                    {monthlyBill > 7000
                      ? 'CES MEGA / VERT-X INDUSTRIAL'
                      : monthlyBill > 3500
                        ? 'CES MAXI 3PH / ULTRA BIZ'
                        : monthlyBill > 2000
                          ? 'CES ULTRA (Single Phase)'
                          : 'CES MINI / CORE System'}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-brand-forest/10 dark:border-white/10 text-center">
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-slate-500 dark:text-brand-sage/70">
                      Est. Array Size
                    </span>
                    <span className="font-mono text-xs font-bold text-brand-forest dark:text-brand-ivory tabular-nums">
                      ~{recommendedKwp} kWp
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-slate-500 dark:text-brand-sage/70">
                      Solar Production
                    </span>
                    <span className="font-mono text-xs font-bold text-brand-forest dark:text-brand-ivory tabular-nums">
                      ~{estimatedOffsetKwh.toLocaleString()} kWh/mo
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-slate-500 dark:text-brand-sage/70">
                      Module Count
                    </span>
                    <span className="font-mono text-xs font-bold text-brand-forest dark:text-brand-ivory tabular-nums">
                      ~{estimatedPanels} × 550W
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Savings Readouts */}
          <div className="space-y-5 pt-2">
            <div className="grid grid-cols-2 gap-4 pb-4 border-b border-brand-forest/10 dark:border-white/10 text-left">
              <div className="space-y-1">
                <span className="text-[10px] dark:text-brand-gold text-brand-gold-dark font-mono uppercase tracking-widest font-semibold">
                  Est. Monthly Offset
                </span>
                <p className="text-2xl sm:text-3xl font-serif font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  R {monthlyBill > 0 ? Number(monthlySavings).toLocaleString() : '0'}
                </p>
                <span className="text-[10px] dark:text-brand-sage text-slate-500 block leading-tight">
                  {Math.round(yieldFactor * 100)}% Indicative Tariff Deflection
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 dark:text-brand-sage/80 font-mono uppercase tracking-widest font-semibold">
                  Est. Residual Grid Bill
                </span>
                <p className="text-2xl sm:text-3xl font-serif font-semibold dark:text-brand-ivory text-brand-forest tabular-nums">
                  R {monthlyBill > 0 ? Number(remainingBill).toLocaleString() : '0'}
                </p>
                <span className="text-[10px] dark:text-brand-sage text-slate-500 block leading-tight">
                  Post-installation net utility spend
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-brand-gold/15 rounded-sm">
                  <TrendingUp className="w-4 h-4 text-brand-gold-dark dark:text-brand-gold" />
                </div>
                <span className="dark:text-brand-ivory text-brand-forest text-sm font-light">
                  Indicative Year-1 Savings
                </span>
              </div>
              <p className="text-2xl font-serif dark:text-brand-ivory text-brand-forest font-medium tabular-nums">
                R {monthlyBill > 0 ? Number(yearlySavings).toLocaleString() : '0'}
              </p>
            </div>

            <div className="h-px bg-brand-forest/10 dark:bg-white/10" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="dark:text-brand-ivory text-brand-forest text-sm font-light">
                  10-Year Cumulative Offset
                </span>
                <div className="group/tooltip relative">
                  <Info className="w-3.5 h-3.5 text-slate-400 cursor-help" />
                  <div className="invisible group-hover/tooltip:visible opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-brand-forest text-brand-ivory text-xs rounded-sm shadow-lg z-50 pointer-events-none">
                    Indicative 10-year cumulative tariff savings modeled with a 12% annual utility tariff escalation assumption.
                  </div>
                </div>
              </div>
              <p className="text-2xl font-serif text-brand-gold-dark dark:text-brand-gold font-semibold tabular-nums">
                R {monthlyBill > 0 ? Number(tenYearSavings).toLocaleString() : '0'}
              </p>
            </div>
          </div>

          {/* Dynamic 20-Year D3 Investment & ROI Chart */}
          <div className="border-t border-brand-forest/10 dark:border-white/10 pt-5">
            <RoiChart monthlyBill={monthlyBill} />
          </div>

          {/* Scope 3 Carbon & SARS Section 12B Tax Shield Readouts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-sm bg-brand-ivory/75 dark:bg-brand-black/60 border border-brand-forest/15 dark:border-white/10">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-semibold">
                  Annual Scope 3 Carbon Avoided
                </span>
                <Leaf className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
              </div>
              <p className="text-2xl font-serif font-semibold text-brand-forest dark:text-brand-ivory tabular-nums">
                {monthlyBill > 0 ? `~${annualScope3Tonnes.toLocaleString()} tCO2e/yr` : '0 tCO2e/yr'}
              </p>
              <span className="block text-[10px] text-slate-600 dark:text-brand-sage/85 mt-1 leading-snug">
                Modeled at 0.98 tCO2e/MWh (Eskom grid factor) · GHG Protocol &amp; EU CBAM export ready.
              </span>
            </div>

            <div className="p-4 rounded-sm bg-brand-ivory/75 dark:bg-brand-black/60 border border-brand-gold/35">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-brand-gold-dark dark:text-brand-gold font-semibold">
                  SARS Section 12B Tax Shield
                </span>
                <ShieldCheck className="w-3.5 h-3.5 text-brand-gold-dark dark:text-brand-gold shrink-0" />
              </div>
              <p className="text-2xl font-serif font-semibold text-brand-gold-dark dark:text-brand-gold tabular-nums">
                R {monthlyBill > 0 ? section12bTaxShield.toLocaleString() : '0'}
              </p>
              <span className="block text-[10px] text-slate-600 dark:text-brand-sage/85 mt-1 leading-snug tabular-nums">
                27% corporate tax shield (100% Year-1 depreciation &lt; 1 MW) on ~R {indicativeCapex.toLocaleString()} indicative CAPEX.
              </span>
            </div>
          </div>

          {/* Section 12B, 12L & Blended ESD Finance Callout */}
          <div className="p-4 bg-brand-gold/10 border border-brand-gold/30 rounded-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-5 pointer-events-none">
              <FileText className="w-20 h-20 text-brand-gold" />
            </div>
            <div className="relative z-10 space-y-2">
              <h4 className="flex items-center gap-2 font-mono font-bold dark:text-brand-gold text-brand-gold-dark text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" /> Section 12B Tax Shield &amp; Blended ESD Finance
              </h4>
              <p className="text-xs dark:text-brand-sage text-slate-700 leading-relaxed">
                <strong className="text-brand-forest dark:text-brand-ivory">Section 12B (&lt;1 MW):</strong> 100% Year-1 accelerated depreciation (27% corporate income tax shield), alongside Section 12L energy-efficiency allowances extended to 31 Dec 2030.
              </p>
              <p className="text-xs dark:text-brand-sage text-slate-700 leading-relaxed pt-1 border-t border-brand-gold/20">
                <strong className="text-brand-forest dark:text-brand-ivory">Blended ESD Finance:</strong> Pairing a 40%–50% Corporate ESD grant with our 60-month Rent-to-Own structure unlocks <strong className="text-brand-forest dark:text-brand-ivory">2x–2.5x more supplier sites</strong> per budget cycle.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={exportToPDF}
            disabled={monthlyBill === 0}
            className={`w-full flex items-center justify-center gap-2.5 font-mono text-xs font-bold uppercase tracking-widest py-4 px-6 rounded-sm transition-all duration-300 ${
              monthlyBill > 0
                ? 'bg-brand-gold text-brand-black hover:bg-brand-forest hover:text-brand-ivory cursor-pointer shadow-md'
                : 'bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-slate-600 cursor-not-allowed border border-slate-200 dark:border-white/5'
            }`}
          >
            <Download className="w-4 h-4" />
            {monthlyBill > 0 ? 'Download Preliminary Engineering PDF' : 'Enter Monthly Spend to Export PDF'}
          </button>

          <p className="text-[11px] dark:text-brand-sage/70 text-slate-500 leading-relaxed">
            *Engineering Notice: All figures above are preliminary simulations based on typical South African irradiation (~4.8–5.5 kWh/kWp/day) and municipal tariff structures. They do not constitute a financial guarantee. Formal engineering assessment is required.
          </p>
        </div>
      </div>
    </div>
  );
};