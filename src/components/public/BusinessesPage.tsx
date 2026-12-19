/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useEnterprise } from '../../context/EnterpriseContext';
import { CorporateEntity } from '../../types';
import {
  Building2,
  CheckCircle2,
  Users,
  DollarSign,
  MapPin,
  ExternalLink,
  Search,
  X
} from 'lucide-react';
import { assetUrl } from '../../utils/assetPath';

export const BusinessesPage: React.FC = () => {
  const { entities } = useEnterprise();
  const [selectedSector, setSelectedSector] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalEntity, setActiveModalEntity] = useState<CorporateEntity | null>(null);

  const operatingEntities = entities.filter(e => e.entityType !== 'Holding Parent');

  const filteredEntities = operatingEntities.filter(entity => {
    const matchesSector =
      selectedSector === 'all' ||
      entity.industry.toLowerCase().includes(selectedSector.toLowerCase());
    const matchesSearch =
      entity.legalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entity.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entity.naicsCode.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSector && matchesSearch;
  });

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Title & Scope */}
        <div className="border-b border-slate-200 pb-10">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#C5A46D] uppercase mb-3">
            <span>Portfolio Registry</span>
            <span>·</span>
            <span>Operating Subsidiaries</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101D35] tracking-tight">
            Subsidiary Operating Companies
          </h1>
          <p className="mt-4 text-base text-slate-600 max-w-3xl leading-relaxed">
            DESTRIA GROUP INC. exercises controlling and majority ownership stakes across specialized operating subsidiaries in advanced manufacturing, renewable infrastructure, supply chain mobility, and private credit.
          </p>
        </div>

        {/* Luxury enterprise technology showcase — conceptual, not live telemetry */}
        <div className="relative isolate overflow-hidden rounded-2xl border border-[#C5A46D]/30 bg-[#081321] shadow-xl">
          <style>{`
            @keyframes dg-flow { to { stroke-dashoffset: -120; } }
            @keyframes dg-orbit { to { transform: rotate(360deg); } }
            @keyframes dg-pulse { 0%,100% { opacity:.35; } 50% { opacity:1; } }
            @keyframes dg-drift { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
            .dg-flow { animation: dg-flow 8s linear infinite; }
            .dg-orbit { transform-origin: 600px 220px; animation: dg-orbit 38s linear infinite; }
            .dg-pulse { animation: dg-pulse 4s ease-in-out infinite; }
            .dg-drift { animation: dg-drift 7s ease-in-out infinite; }
            @media (prefers-reduced-motion: reduce) { .dg-flow,.dg-orbit,.dg-pulse,.dg-drift { animation:none !important; } }
          `}</style>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,#203b52_0%,#081321_70%)]" />
          <div className="relative grid items-center lg:grid-cols-[0.8fr_1.2fr]">
            <div className="relative z-10 px-7 pt-9 pb-2 sm:px-12 lg:py-16">
              <img src={assetUrl('/images/branding/destria-official-logo.png')} alt="" className="h-16 w-16 object-contain mb-6" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C5A46D]">DESTRIA GROUP INC.</p>
              <h2 className="mt-4 text-3xl sm:text-4xl font-light tracking-tight text-white leading-tight">Connected enterprise.<br/><span className="text-[#E2CE9E]">Intelligent growth.</span></h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">A vision of interconnected industry, intelligent infrastructure and strategic capital.</p>
              <div className="mt-7 h-px w-20 bg-gradient-to-r from-[#C5A46D] to-transparent" />
              <p className="mt-4 text-[10px] tracking-widest uppercase text-slate-400">Conceptual technology visualization</p>
            </div>
            <svg viewBox="250 0 700 440" className="relative w-full h-auto min-w-0" role="img" aria-label="Animated conceptual Destria enterprise network connecting manufacturing, clean energy, logistics and strategic capital">
              <defs>
                <radialGradient id="dg-core"><stop stopColor="#38536b"/><stop offset="1" stopColor="#0b192b"/></radialGradient>
                <linearGradient id="dg-gold"><stop stopColor="#80643e"/><stop offset=".5" stopColor="#f2d9a5"/><stop offset="1" stopColor="#a88752"/></linearGradient>
                <pattern id="dg-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#b5c8da" strokeOpacity=".07"/></pattern>
              </defs>
              <rect x="250" width="700" height="440" fill="url(#dg-grid)"/>
              <g fill="none" stroke="#C5A46D">
                <ellipse cx="600" cy="220" rx="255" ry="150" opacity=".14"/>
                <ellipse cx="600" cy="220" rx="205" ry="118" opacity=".25"/>
                <circle cx="600" cy="220" r="105" opacity=".3"/>
                <g className="dg-orbit"><circle cx="600" cy="220" r="122" strokeDasharray="2 15" opacity=".65"/><circle cx="722" cy="220" r="4" fill="#E2CE9E"/></g>
              </g>
              {[[390,100],[810,100],[390,340],[810,340]].map(([x,y],i)=><g key={i}>
                <path d={`M600 220 Q${x} 220 ${x} ${y}`} fill="none" stroke="#C5A46D" strokeOpacity=".25" strokeWidth="1.5"/>
                <path d={`M600 220 Q${x} 220 ${x} ${y}`} fill="none" stroke="#E2CE9E" strokeWidth="2" strokeDasharray="5 35" className="dg-flow" style={{animationDelay:`${i*-2}s`}}/>
                <g className="dg-drift" style={{animationDelay:`${i*-1.5}s`}}>
                  <rect x={x-68} y={y-35} width="136" height="70" rx="10" fill="#102338" stroke="#C5A46D" strokeOpacity=".55"/>
                  <circle cx={x} cy={y-12} r="5" fill="#E2CE9E" className="dg-pulse"/>
                  <text x={x} y={y+13} textAnchor="middle" fill="#e7edf3" fontSize="12" fontFamily="system-ui,sans-serif">{['Manufacturing','Clean energy','Logistics','Strategic capital'][i]}</text>
                </g>
              </g>)}
              <circle cx="600" cy="220" r="78" fill="url(#dg-core)" stroke="url(#dg-gold)" strokeWidth="2"/>
              <circle cx="600" cy="220" r="68" fill="none" stroke="#C5A46D" strokeOpacity=".35"/>
              <text x="600" y="215" textAnchor="middle" fill="#E2CE9E" fontFamily="Georgia,serif" fontSize="39">DG</text>
              <text x="600" y="242" textAnchor="middle" fill="#f1f5f9" fontSize="10" letterSpacing="3">DESTRIA</text>
            </svg>
          </div>
        </div>

        {/* Capital Allocation & Subsidiary Oversight Diagram */}
        <div className="bg-[#0A1628] p-4 sm:p-6 rounded-2xl border border-[#C5A46D]/30 shadow-lg overflow-hidden">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C5A46D]">
              Treasury Flow &amp; Enterprise Governance
            </span>
            <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800 px-2.5 py-0.5 rounded">
              Controlled Allocation
            </span>
          </div>
          <img
            src={assetUrl('/images/corporate/businesses_capital_allocation.svg')}
            alt="Subsidiary Capital Allocation Architecture"
            className="w-full h-auto max-h-[440px] object-contain mx-auto"
            loading="lazy"
          />
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-slate-50 border border-slate-200 rounded-lg">
          
          {/* Segmented sector filter buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Sectors' },
              { id: 'manufacturing', label: 'Advanced Precision' },
              { id: 'power', label: 'CleanTech & Grid' },
              { id: 'freight', label: 'Supply Chain Logistics' },
              { id: 'credit', label: 'Strategic Credit' }
            ].map(sector => (
              <button
                key={sector.id}
                onClick={() => setSelectedSector(sector.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  selectedSector === sector.id
                    ? 'bg-[#101D35] text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:text-[#101D35] border border-slate-200'
                }`}
              >
                {sector.label}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search entity, NAICS, or asset..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-300 rounded focus:outline-none focus:border-[#C5A46D] transition-colors"
            />
          </div>

        </div>

        {/* Entities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredEntities.map(entity => (
            <div
              key={entity.id}
              className="p-8 bg-white rounded-lg border border-slate-200 hover:border-[#C5A46D] transition-all hover:shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A46D] block mb-1">
                      {entity.entityType} · {entity.jurisdiction}
                    </span>
                    <h3 className="text-xl font-bold text-[#101D35]">
                      {entity.legalName}
                    </h3>
                    <span className="text-xs text-slate-500 font-mono mt-0.5 block">
                      {entity.naicsCode}
                    </span>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Holding Equity</span>
                    <span className="text-xl font-bold font-mono text-[#101D35]">
                      {entity.ownershipPercentage}%
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-xs text-slate-600 leading-relaxed my-5">
                  {entity.summary}
                </p>

                {/* Key Assets */}
                <div className="space-y-2 mb-6">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Strategic Infrastructure & Assets
                  </span>
                  {entity.keyAssets.map((asset, aIdx) => (
                    <div key={aIdx} className="text-xs text-slate-700 flex items-start gap-2">
                      <span className="text-[#C5A46D] mt-0.5">•</span>
                      <span>{asset}</span>
                    </div>
                  ))}
                </div>

                {/* Fast Metrics */}
                <div className="grid grid-cols-3 gap-2 p-3 bg-slate-50 border border-slate-100 rounded text-center">
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 block">Valuation</span>
                    <span className="text-xs font-bold font-mono text-[#101D35]">{entity.assetValuation}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 block">Revenue</span>
                    <span className="text-xs font-bold font-mono text-[#101D35]">{entity.consolidatedRevenue}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 block">Headcount</span>
                    <span className="text-xs font-bold font-mono text-[#101D35]">{entity.employeeCount}</span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  Director: <strong className="text-slate-800">{entity.managingDirector}</strong>
                </span>

                <button
                  onClick={() => setActiveModalEntity(entity)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#101D35] hover:text-[#C5A46D] hover:bg-slate-50 rounded border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Inspect Dossier</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Entity Deep Dossier Modal */}
        {activeModalEntity && (
          <div className="fixed inset-0 z-50 bg-[#101D35]/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto border border-slate-200">
              
              <div className="flex items-start justify-between border-b border-slate-200 pb-4">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A46D]">
                    Subsidiary Corporate Dossier
                  </span>
                  <h3 className="text-xl font-bold text-[#101D35]">
                    {activeModalEntity.legalName}
                  </h3>
                  <span className="text-xs text-slate-500 font-mono">
                    Registration No: {activeModalEntity.registrationNumber}
                  </span>
                </div>
                <button
                  onClick={() => setActiveModalEntity(null)}
                  className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs text-slate-700">
                <div className="p-4 bg-slate-50 rounded border border-slate-200 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Holding Ownership:</span>
                    <span className="font-bold text-[#101D35]">{activeModalEntity.ownershipPercentage}% Majority Interest</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Managing Director:</span>
                    <span className="font-bold text-[#101D35]">{activeModalEntity.managingDirector}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Statutory Domicile:</span>
                    <span className="font-bold text-[#101D35]">{activeModalEntity.jurisdiction}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">NAICS Industry:</span>
                    <span className="font-bold text-[#101D35]">{activeModalEntity.naicsCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Headquarters / Plant:</span>
                    <span className="font-bold text-[#101D35]">{activeModalEntity.headquarters}</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#101D35] mb-2">
                    Executive Overview & Operations
                  </h4>
                  <p className="text-slate-600 leading-relaxed">
                    {activeModalEntity.summary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#101D35] mb-2">
                    Key Portfolio Assets & Intercompany Facilities
                  </h4>
                  <ul className="space-y-1.5 pl-4 list-disc text-slate-600">
                    {activeModalEntity.keyAssets.map((asset, idx) => (
                      <li key={idx}>{asset}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded text-emerald-800 text-[11px] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Statutory compliance and annual reporting verified with state authority. Status: <strong>{activeModalEntity.status}</strong></span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setActiveModalEntity(null)}
                  className="px-5 py-2 text-xs font-bold uppercase tracking-wider bg-[#101D35] text-white rounded hover:bg-[#1A2E50] cursor-pointer"
                >
                  Close Dossier
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
