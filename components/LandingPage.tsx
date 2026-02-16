import React from 'react';
import { ArrowRight, BarChart3, ShieldCheck, Globe, Zap, Server, Layout, Mail, Database, Network, Cpu, Radio, CheckCircle2 } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col relative overflow-hidden font-sans">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" 
        style={{ backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
      </div>

      {/* Navigation Bar */}
      <nav className="relative z-10 w-full px-8 py-6 flex justify-between items-center bg-white/80 backdrop-blur-md border-b border-slate-200/60 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#0f172a] text-white flex items-center justify-center font-extrabold text-xl rounded-lg shadow-lg shadow-blue-900/20">
            W
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-extrabold text-[#0f172a] tracking-tight">WISE</span>
            <span className="text-[10px] font-bold text-[#f97316] uppercase tracking-widest">Business Plans</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-blue-50/50 rounded-full border border-blue-100">
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
          <span className="text-xs font-semibold text-blue-900">System Operational</span>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pt-20 pb-10">
        
        <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-bold text-slate-500 uppercase tracking-widest">
            Internal Lead Intelligence V2.4
          </span>
        </div>

        <h1 className="max-w-4xl text-5xl md:text-7xl font-extrabold text-[#0f172a] tracking-tight leading-[1.1] mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
          Precision Targeting for <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f97316] to-[#c2410c]">
            Capital Acquisition.
          </span>
        </h1>

        <p className="max-w-2xl text-lg md:text-xl text-slate-600 mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 font-medium">
          Deploy automated prospecting algorithms to identify high-value candidates for SBA 7(a) funding, EB-5 investment visas, and venture capital planning.
        </p>

        {/* Action Button */}
        <div className="animate-in fade-in zoom-in duration-700 delay-300">
          <button 
            onClick={onStart}
            className="group relative bg-[#0f172a] hover:bg-blue-900 text-white px-10 py-5 rounded-2xl shadow-xl shadow-blue-900/20 transition-all duration-300 transform hover:-translate-y-1 active:scale-95 overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <div className="relative flex items-center justify-center gap-4">
              <span className="text-lg font-bold tracking-wide">INITIALIZE GENERATION</span>
              <ArrowRight className="text-[#f97316] group-hover:translate-x-1 transition-transform" size={22} />
            </div>
          </button>
        </div>

        {/* Features Grid */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500 opacity-0 fill-mode-forwards" style={{ animationFillMode: 'forwards' }}>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-left group">
            <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#0f172a] transition-colors duration-300">
              <Globe className="text-[#0f172a] group-hover:text-white transition-colors" size={24} />
            </div>
            <h3 className="font-bold text-[#0f172a] text-lg mb-2">Immigration Plans</h3>
            <p className="text-sm text-slate-500 leading-relaxed">Targeting attorneys and applicants for E-2, L-1, and EB-5 visa documentation.</p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-left group">
            <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#0f172a] transition-colors duration-300">
              <BarChart3 className="text-[#0f172a] group-hover:text-white transition-colors" size={24} />
            </div>
            <h3 className="font-bold text-[#0f172a] text-lg mb-2">Bank Financing</h3>
            <p className="text-sm text-slate-500 leading-relaxed">Identifying SMBs requiring compliant 5-year financial projections for SBA loans.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-left group">
            <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#0f172a] transition-colors duration-300">
              <ShieldCheck className="text-[#0f172a] group-hover:text-white transition-colors" size={24} />
            </div>
            <h3 className="font-bold text-[#0f172a] text-lg mb-2">Internal Verification</h3>
            <p className="text-sm text-slate-500 leading-relaxed">All leads are pre-vetted against exclusion lists and qualified for outreach.</p>
          </div>
        </div>

        {/* Workflow Visualization (Animated Pipeline) */}
        <div className="mt-32 w-full max-w-6xl pb-20 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-700">
           <div className="flex flex-col items-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-[#f97316] text-xs font-bold uppercase tracking-wider mb-4 border border-orange-100">
                System Architecture
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a]">
                Automated Outreach Pipeline
              </h2>
           </div>

           {/* Live Flowchart Container */}
           <div className="relative py-10 px-4">
              
              {/* SVG Animated Connector Background */}
              <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 hidden md:block z-0 px-10">
                 <svg className="w-full h-24 overflow-visible">
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#e2e8f0" />
                        <stop offset="50%" stopColor="#f97316" />
                        <stop offset="100%" stopColor="#e2e8f0" />
                      </linearGradient>
                      <mask id="mask">
                         <rect x="0" y="0" width="100%" height="100%" fill="white" />
                      </mask>
                    </defs>
                    {/* Static Track */}
                    <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
                    {/* Animated Pulse */}
                    <line x1="0" y1="50%" x2="100%" y2="50%" stroke="url(#gradient)" strokeWidth="4" strokeLinecap="round" strokeDasharray="20 10" className="animate-flow" />
                 </svg>
              </div>

              {/* Steps Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                 
                 {/* Node 1 */}
                 <div className="flex flex-col items-center relative group">
                    <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-50 shadow-xl flex items-center justify-center mb-6 z-10 group-hover:border-[#f97316] transition-colors duration-300">
                       <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
                          <Cpu className="text-[#f97316]" size={32} />
                       </div>
                       <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#f97316] rounded-full border-4 border-white animate-pulse"></div>
                    </div>
                    <h3 className="text-lg font-bold text-[#0f172a]">Trigger</h3>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Manual Start</p>
                 </div>

                 {/* Node 2 */}
                 <div className="flex flex-col items-center relative group delay-100">
                    <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-50 shadow-xl flex items-center justify-center mb-6 z-10 group-hover:border-blue-500 transition-colors duration-300">
                       <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
                          <Network className="text-blue-600" size={32} />
                       </div>
                       <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full border-4 border-white animate-bounce delay-100"></div>
                    </div>
                    <h3 className="text-lg font-bold text-[#0f172a]">n8n Webhook</h3>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Data Enrichment</p>
                 </div>

                 {/* Node 3 */}
                 <div className="flex flex-col items-center relative group delay-200">
                    <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-50 shadow-xl flex items-center justify-center mb-6 z-10 group-hover:border-purple-500 transition-colors duration-300">
                       <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
                          <Database className="text-purple-600" size={32} />
                       </div>
                       <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full border-4 border-white animate-pulse delay-200"></div>
                    </div>
                    <h3 className="text-lg font-bold text-[#0f172a]">Dashboard</h3>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Review & Filter</p>
                 </div>

                 {/* Node 4 */}
                 <div className="flex flex-col items-center relative group delay-300">
                    <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-50 shadow-xl flex items-center justify-center mb-6 z-10 group-hover:border-emerald-500 transition-colors duration-300">
                       <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
                          <Mail className="text-emerald-500" size={32} />
                       </div>
                       <div className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full border-4 border-white">
                         <CheckCircle2 size={12} className="text-white" />
                       </div>
                    </div>
                    <h3 className="text-lg font-bold text-[#0f172a]">Outreach</h3>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Batch Email</p>
                 </div>

              </div>
           </div>
           
           {/* Detailed Sub-flow (Mock Code Visual) */}
           <div className="mt-16 bg-[#0f172a] rounded-xl p-6 md:p-8 text-left shadow-2xl overflow-hidden relative group border border-slate-800">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Radio size={120} className="text-white" />
              </div>
              
              {/* Terminal Window Header */}
              <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-4">
                 <div className="flex gap-1.5">
                   <div className="w-3 h-3 rounded-full bg-red-500"></div>
                   <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                   <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                 </div>
                 <div className="ml-4 text-xs font-mono text-slate-500 flex-1 text-center">system_monitor.log — bash — 80x24</div>
              </div>

              <div className="relative z-10 font-mono text-xs md:text-sm leading-relaxed">
                 <div className="space-y-1">
                    <p className="text-slate-500">[10:42:01] <span className="text-white">Initializing n8n workflow connection...</span></p>
                    <p className="text-slate-500">[10:42:02] <span className="text-emerald-400">✓ Connected to secure gateway (wss://api.wiseplans.internal)</span></p>
                    <p className="text-slate-500">[10:42:02] <span className="text-blue-400">POST /webhook/generate-leads</span> payload={"{"}"criteria": ["SBA-7a", "E2-Visa"]{"}"}</p>
                    <p className="text-slate-500">[10:42:03] <span className="text-amber-400">WAITING</span> Data enrichment in progress (Crunchbase, LinkedIn Sales Nav)...</p>
                    <div className="pl-4 border-l-2 border-slate-700 my-2 py-1">
                       <p className="text-slate-400">→ Found: "Elena Rodriguez" (Score: 98)</p>
                       <p className="text-slate-400">→ Found: "Marcus Thorne" (Score: 94)</p>
                       <p className="text-slate-500 italic">... 48 more records retrieved</p>
                    </div>
                    <p className="text-slate-500">[10:42:08] <span className="text-emerald-400">✓ Batch process complete. 50 leads queued in dashboard.</span></p>
                    <p className="text-slate-500">[10:42:08] <span className="text-purple-400">READY</span> Waiting for user outreach confirmation...</p>
                 </div>
                 
                 {/* Blinking Cursor */}
                 <div className="mt-2 flex items-center">
                    <span className="text-emerald-500 mr-2">➜</span>
                    <span className="w-2 h-4 bg-slate-400 animate-pulse"></span>
                 </div>
              </div>
           </div>

        </div>

      </div>

      <footer className="w-full py-6 text-center text-slate-400 text-xs font-semibold tracking-wide border-t border-slate-100">
        &copy; 2024 WISE BUSINESS PLANS | PROPRIETARY INTERNAL SYSTEM
      </footer>
    </div>
  );
};