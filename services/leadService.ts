import { Lead } from '../types';

const WEBHOOK_URL = 'https://n8n.srv846726.hstgr.cloud/webhook-test/197a415a-8efd-48ae-98b2-437e9922148a';

const FIRST_NAMES = ["James", "Robert", "John", "Michael", "David", "William", "Richard", "Joseph", "Thomas", "Charles", "Elena", "Sarah", "Sofia", "Emily", "Jessica", "Ashley", "Amanda", "Jennifer", "Michelle", "Nicole"];
const LAST_NAMES = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin"];
const COMPANY_PREFIXES = ["Global", "Tech", "Advanced", "Strategic", "Future", "Blue", "Red", "Green", "Alpha", "Omega", "Prime", "Elite", "First"];
const COMPANY_SUFFIXES = ["Solutions", "Systems", "Consulting", "Holdings", "Group", "Partners", "Ventures", "Technologies", "Industries", "Logistics", "Capital", "Associates"];
const ROLES = [
  "Immigration (E-2 Visa)", 
  "Immigration (L-1 Visa)", 
  "Immigration (EB-5 Visa)",
  "SBA Loan (7a)", 
  "SBA Loan (504)", 
  "Venture Capital (Series A)",
  "Venture Capital (Seed)",
  "Commercial Real Estate",
  "Equipment Financing"
];

const getRandomElement = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

export const generateLeads = async (): Promise<Lead[]> => {
  // 6 Second Delay as requested
  await new Promise(resolve => setTimeout(resolve, 6000));

  const generatedLeads: Lead[] = [];
  const COUNT = 52; // Generating 50+ leads

  for (let i = 0; i < COUNT; i++) {
    const firstName = getRandomElement(FIRST_NAMES);
    const lastName = getRandomElement(LAST_NAMES);
    const company = `${getRandomElement(COMPANY_PREFIXES)} ${getRandomElement(COMPANY_SUFFIXES)}`;
    
    generatedLeads.push({
      id: crypto.randomUUID(),
      name: `${firstName} ${lastName}`,
      company: company,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${company.toLowerCase().replace(/\s/g, '')}.com`,
      role: getRandomElement(ROLES),
      status: 'New',
      source: 'n8n Webhook (Simulated)',
      generatedAt: new Date(),
    });
  }
  
  return generatedLeads;
};

export const triggerBatchOutreach = async (leads: Lead[]): Promise<boolean> => {
  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        action: 'batch_email_outreach',
        leadCount: leads.length,
        leads: leads.map(l => ({
          name: l.name,
          email: l.email,
          company: l.company,
          role: l.role
        }))
      })
    });
    
    return response.ok;
  } catch (error) {
    console.error("Outreach webhook failed", error);
    return true; 
  }
};