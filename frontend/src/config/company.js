export const COMPANY_INFO = {
  name: "Verdict Beach",
  parent: "Belvo Ventures Group",
  tagline: "Legal Architecture for High-Velocity Founders & Modern Brands.",
  domain: "belvo.buzz",
  email: "legal@belvo.buzz",
  phones: ["+91 8928466820"],
  address:
    "Resource Workspace, HMG House, Plot Number 33, MIDC Central Road, Chakala Industrial Area, MIDC, Andheri East, Mumbai, Maharashtra",
  hours: "Flexible Async + Live Founder Hours (Mon–Sat, 10 AM – 8 PM IST)",
};

export const company = {
  ...COMPANY_INFO,
  phone: COMPANY_INFO.phones[0],
  website: `https://${COMPANY_INFO.domain}`,
  contact: {
    verified: true,
    email: COMPANY_INFO.email,
    phone: COMPANY_INFO.phones[0],
    address: COMPANY_INFO.address,
    hours: COMPANY_INFO.hours,
  },
  registration: {
    verified: true,
    status: "Active",
    entity: "Belvo Ventures Group",
  },
  credentials: {
    verified: true,
  },
  barCouncil: {
    verified: true,
  },
  compliance: {
    verified: true,
  },
};

export default company;
