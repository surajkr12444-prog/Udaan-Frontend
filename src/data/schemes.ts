export type Scheme = {
  id: string;
  name: string;
  shortName: string;
  provider: string;
  type: "Loan" | "Subsidy" | "Support" | "Grant";
  amount: string;
  loanMin: number;
  loanMax: number;
  sectors: string[];
  stages: string[];
  locations: string[];
  categories: string[];
  benefits: string[];
  description: string;
  applyUrl: string;
};

export const SCHEMES: Scheme[] = [
  {
    id: "pmegp", name: "Prime Minister's Employment Generation Programme", shortName: "PMEGP", provider: "Ministry of MSME · KVIC", type: "Subsidy", amount: "Project funding up to ₹25 lakh", loanMin: 1, loanMax: 25,
    sectors: ["manufacturing","services","food","handicraft"], stages: ["idea","new"], locations: ["rural","urban","semi_urban"], categories: ["general","woman","sc_st","obc","minority","disability"],
    benefits: ["Credit-linked subsidy", "Higher subsidy for special categories", "Collateral-free eligibility for smaller loans"], description: "A flagship credit-linked subsidy programme for new micro-enterprises in manufacturing and services.", applyUrl: "https://www.kviconline.gov.in/pmegpeportal/pmegphome/index.jsp"
  },
  {
    id: "mudra", name: "Pradhan Mantri MUDRA Yojana", shortName: "MUDRA Loan", provider: "MUDRA / Banks / NBFCs", type: "Loan", amount: "Collateral-free credit up to ₹20 lakh", loanMin: 0, loanMax: 20,
    sectors: ["manufacturing","trading","services","food","handicraft","vending"], stages: ["idea","new","existing"], locations: ["rural","urban","semi_urban"], categories: ["general","woman","sc_st","obc","minority","disability"],
    benefits: ["No collateral", "Shishu, Kishor, Tarun and Tarun Plus tiers", "Widely available through banks"], description: "Micro-enterprise financing for non-corporate small businesses and first-time entrepreneurs.", applyUrl: "https://www.mudra.org.in/"
  },
  {
    id: "standup", name: "Stand-Up India Scheme", shortName: "Stand-Up India", provider: "Department of Financial Services", type: "Loan", amount: "₹10 lakh to ₹1 crore", loanMin: 10, loanMax: 100,
    sectors: ["manufacturing","trading","services","agriculture"], stages: ["idea","new"], locations: ["rural","urban","semi_urban"], categories: ["woman","sc_st"],
    benefits: ["Composite term + working capital loan", "Greenfield enterprise support", "Handholding assistance"], description: "Bank loans for women and SC/ST entrepreneurs setting up greenfield enterprises.", applyUrl: "https://www.standupmitra.in/"
  },
  {
    id: "seedfund", name: "Startup India Seed Fund Scheme", shortName: "Startup Seed Fund", provider: "DPIIT", type: "Grant", amount: "Seed support up to ₹50 lakh", loanMin: 0, loanMax: 50,
    sectors: ["technology","services","manufacturing"], stages: ["idea","new"], locations: ["urban","semi_urban"], categories: ["general","woman","sc_st","obc","minority","disability"],
    benefits: ["Prototype and proof-of-concept support", "Incubator-led funding", "Market-entry support"], description: "Early-stage support for innovative startups through approved incubators.", applyUrl: "https://seedfund.startupindia.gov.in/"
  },
  {
    id: "scsthub", name: "National SC-ST Hub", shortName: "SC-ST Hub", provider: "Ministry of MSME", type: "Support", amount: "Credit and market linkage support", loanMin: 0, loanMax: 30,
    sectors: ["manufacturing","trading","services"], stages: ["new","existing","established"], locations: ["rural","urban","semi_urban"], categories: ["sc_st"],
    benefits: ["Government procurement support", "Mentoring and capacity building", "Credit facilitation"], description: "Professional support, market access and capacity building for SC/ST entrepreneurs.", applyUrl: "https://www.scsthub.in/"
  },
  {
    id: "nmdfc", name: "NMDFC Term Loan Schemes", shortName: "NMDFC", provider: "Ministry of Minority Affairs", type: "Loan", amount: "Concessional finance up to ₹20 lakh", loanMin: 0.5, loanMax: 20,
    sectors: ["manufacturing","trading","services","handicraft","food"], stages: ["idea","new","existing"], locations: ["rural","urban","semi_urban"], categories: ["minority"],
    benefits: ["Concessional interest", "Term loan and micro-credit options", "Women-focused components"], description: "Concessional credit for eligible minority-community entrepreneurs.", applyUrl: "https://www.nmdfc.org/"
  },
  {
    id: "nhfdc", name: "NHFDC Self Employment Loan", shortName: "NHFDC", provider: "Department of Empowerment of Persons with Disabilities", type: "Loan", amount: "Concessional loans up to ₹25 lakh", loanMin: 0.25, loanMax: 25,
    sectors: ["manufacturing","trading","services","handicraft"], stages: ["idea","new","existing"], locations: ["rural","urban","semi_urban"], categories: ["disability"],
    benefits: ["Low concessional rates", "Flexible repayment", "Self-employment focus"], description: "Concessional loans for persons with disabilities seeking self-employment.", applyUrl: "https://www.nhfdc.nic.in/"
  },
  {
    id: "udyogini", name: "Udyogini Scheme", shortName: "Udyogini", provider: "State Women Development Corporations", type: "Subsidy", amount: "Small business loans up to ₹3 lakh", loanMin: 0.1, loanMax: 3,
    sectors: ["trading","food","handicraft","services"], stages: ["idea","new"], locations: ["rural","semi_urban"], categories: ["woman"],
    benefits: ["Women-focused subsidy", "Small business trades covered", "Simple state-level application"], description: "Targeted subsidised finance for women starting small income-generating activities.", applyUrl: "https://www.myscheme.gov.in/"
  }
];

export const CATEGORY_OPTIONS = [
  ["general","General"],["woman","Woman Entrepreneur"],["sc_st","SC / ST"],["obc","OBC"],["minority","Minority Community"],["disability","Person with Disability"]
] as const;
export const STAGE_OPTIONS = [["idea","Idea stage"],["new","Just started"],["existing","Growing business"],["established","Established business"]] as const;
export const SECTOR_OPTIONS = [["agriculture","Agriculture"],["trading","Shop / Retail"],["services","Services"],["manufacturing","Manufacturing"],["food","Food / Catering"],["technology","Technology"],["handicraft","Handicraft"],["vending","Street Vending"]] as const;
export const LOCATION_OPTIONS = [["rural","Rural"],["semi_urban","Semi-Urban"],["urban","Urban"]] as const;
export const FUNDING_OPTIONS = [
  {label:"Under ₹1 lakh", min:0, max:1}, {label:"₹1–10 lakh", min:1, max:10}, {label:"₹10–25 lakh", min:10, max:25}, {label:"₹25–50 lakh", min:25, max:50}, {label:"₹50 lakh–₹1 crore", min:50, max:100}
];
