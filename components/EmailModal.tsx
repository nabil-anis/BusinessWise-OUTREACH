import React, { useState, useEffect } from 'react';
import { X, Send, Paperclip, Loader2 } from 'lucide-react';
import { Lead } from '../types';

interface EmailModalProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
  onSend: (leadId: string) => void;
}

export const EmailModal: React.FC<EmailModalProps> = ({ lead, isOpen, onClose, onSend }) => {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (lead) {
      if (lead.role.includes("Visa") || lead.role.includes("Immigration")) {
        setSubject("USCIS-Compliant Business Plan for your application");
        setBody(`Hi ${lead.name.split(' ')[0]},

I noticed you are in the process of preparing your immigration application. 

At Business Wise Plans, we specialize in crafting USCIS-compliant business plans for E-2, L-1, and EB-5 visas. Our plans are designed to meet strict adjudicator standards.

Do you have time this week to discuss your documentation needs?

Best,
The Business Wise Plans Team`);
      } else if (lead.role.includes("SBA") || lead.role.includes("Loan")) {
        setSubject("Lender-Ready Business Plan for your SBA Loan");
        setBody(`Hi ${lead.name.split(' ')[0]},

Congratulations on taking the next step with ${lead.company}.

I understand you are looking into SBA funding. We work directly with lenders to ensure your business plan meets all financial projection and risk analysis requirements for 7(a) and 504 loans.

Let's get your capital readiness streamlined. Are you free Tuesday?

Best,
The Business Wise Plans Team`);
      } else {
        setSubject("Strategic Planning for Capital Raising");
        setBody(`Hi ${lead.name.split(' ')[0]},

I saw that ${lead.company} is reaching a pivotal growth stage.

Whether you are approaching angel investors or preparing for a Series A, our team creates data-driven business plans that demonstrate clear ROI to stakeholders.

Let's connect to discuss your roadmap.

Best,
The Business Wise Plans Team`);
      }
    }
  }, [lead]);

  if (!isOpen || !lead) return null;

  const handleSend = () => {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      onSend(lead.id);
      onClose();
    }, 1500);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Card */}
      <div className="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-white/50 backdrop-blur-xl">
          <div>
            <h3 className="text-xl font-bold text-slate-900 font-serif">Compose Outreach</h3>
            <p className="text-xs text-slate-500 font-medium">Wise Business Plans</p>
          </div>
          <button 
            onClick={onClose} 
            className="w-8 h-8 rounded-full bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-900 flex items-center justify-center transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-8 space-y-6 overflow-y-auto">
          {/* Recipient Chip */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-slate-400 w-16 text-right">To</span>
            <div className="flex items-center gap-2 pl-3 pr-4 py-1.5 bg-slate-50 rounded-full border border-slate-100">
               <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                 {getInitials(lead.name)}
               </div>
               <span className="text-sm font-semibold text-slate-700">{lead.name}</span>
               <span className="text-xs text-slate-400">&lt;{lead.email}&gt;</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-slate-400 w-16 text-right">Subject</span>
            <input 
              type="text" 
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="flex-1 py-2 text-lg font-medium text-slate-900 placeholder:text-slate-300 border-none focus:ring-0 p-0"
              placeholder="Write a subject..."
            />
          </div>

          <div className="h-px bg-slate-100 w-full" />

          <textarea 
            className="w-full h-64 text-slate-600 text-base leading-relaxed resize-none border-none focus:ring-0 p-0 placeholder:text-slate-300"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Start typing your email..."
          />
        </div>

        {/* Footer */}
        <div className="px-8 py-6 border-t border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <button className="text-slate-400 hover:text-slate-600 transition-colors p-2 hover:bg-slate-100 rounded-lg">
            <Paperclip size={20} />
          </button>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={onClose}
              className="px-6 py-3 text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleSend}
              disabled={isSending}
              className="flex items-center gap-2 px-8 py-3 bg-black hover:bg-slate-900 text-white rounded-xl font-bold shadow-lg shadow-slate-900/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-70 disabled:scale-100"
            >
              {isSending ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send size={18} />
                  <span>Send Now</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};