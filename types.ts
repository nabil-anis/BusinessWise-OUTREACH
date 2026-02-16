export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  role: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Converted';
  source: 'n8n Webhook' | 'Manual' | 'n8n Webhook (Simulated)';
  generatedAt: Date;
}

export interface StatMetric {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
}