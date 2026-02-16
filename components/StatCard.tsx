import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { StatMetric } from '../types';

interface StatCardProps {
  metric: StatMetric;
  icon: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ metric, icon }) => {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-slate-50 rounded-lg text-slate-600">
          {icon}
        </div>
        <div className={`flex items-center text-xs font-medium px-2 py-1 rounded-full ${
          metric.trend === 'up' 
            ? 'bg-emerald-50 text-emerald-700' 
            : metric.trend === 'down' 
            ? 'bg-rose-50 text-rose-700' 
            : 'bg-slate-100 text-slate-600'
        }`}>
          {metric.trend === 'up' && <ArrowUpRight size={14} className="mr-1" />}
          {metric.trend === 'down' && <ArrowDownRight size={14} className="mr-1" />}
          {metric.trend === 'neutral' && <Minus size={14} className="mr-1" />}
          {metric.change}
        </div>
      </div>
      <h3 className="text-slate-500 text-sm font-medium mb-1">{metric.label}</h3>
      <p className="text-2xl font-bold text-slate-900">{metric.value}</p>
    </div>
  );
};
