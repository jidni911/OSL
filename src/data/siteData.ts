import { withBase } from '../utils/assetUrl';

export const MEDIA_ASSETS = {
  heroHq: withBase('/src/assets/images/hero_orange_hq_1798243786602.jpg'),
  manufacturing: withBase('/src/assets/images/erp_manufacturing_floor_1798243787167.jpg'),
  retailPos: withBase('/src/assets/images/retail_pos_commerce_1798243788142.jpg'),
  healthcareLab: withBase('/src/assets/images/healthcare_pharma_lab_1798243788206.jpg'),
  dhakaSkyline: withBase('/src/assets/images/dhaka_corporate_skyline_1798243788402.jpg'),
} as const;

export const ORIGINAL_ASSETS = {
  logo: withBase('/src/assets/original/brand/logo.png'),
  mdTanvir: withBase('/src/assets/original/team/md_tanvir.jpg'),
  ceoSharafi: withBase('/src/assets/original/team/ceo_sharafi.jpg'),
  teamWorkshop: withBase('/src/assets/original/team/team_workshop.jpg'),
  newsDse: withBase('/src/assets/original/news/news_1.jpg'),
  newsIftar: withBase('/src/assets/original/news/news_2.jpg'),
  blogKds: withBase('/src/assets/original/blog/blog_1.jpg'),
  blogFieldForce: withBase('/src/assets/original/blog/blog_2.png'),
  blogZabPos: withBase('/src/assets/original/blog/blog_3.jpg'),
} as const;

export const CLIENT_LOGOS: string[] = [
  withBase('/src/assets/original/clients/client_01.png'),
  withBase('/src/assets/original/clients/client_02.png'),
  withBase('/src/assets/original/clients/client_03.png'),
  withBase('/src/assets/original/clients/client_04.png'),
  withBase('/src/assets/original/clients/client_05.png'),
  withBase('/src/assets/original/clients/client_06.png'),
  withBase('/src/assets/original/clients/client_07.png'),
  withBase('/src/assets/original/clients/client_08.png'),
  withBase('/src/assets/original/clients/client_09.png'),
  withBase('/src/assets/original/clients/client_10.jpg'),
  withBase('/src/assets/original/clients/client_11.jpg'),
  withBase('/src/assets/original/clients/client_12.png'),
  withBase('/src/assets/original/clients/client_13.png'),
  withBase('/src/assets/original/clients/client_14.png'),
  withBase('/src/assets/original/clients/client_15.png'),
  withBase('/src/assets/original/clients/client_16.png'),
  withBase('/src/assets/original/clients/client_17.png'),
  withBase('/src/assets/original/clients/client_18.jpg'),
  withBase('/src/assets/original/clients/client_19.png'),
  withBase('/src/assets/original/clients/client_20.gif'),
  withBase('/src/assets/original/clients/client_21.jpg'),
  withBase('/src/assets/original/clients/client_22.png'),
  withBase('/src/assets/original/clients/client_23.jpg'),
];

export type TeamGroup = 'all' | 'erp' | 'mobile' | 'qa-pm' | 'business';

export interface TeamMember {
  name: string;
  role: string;
  group: Exclude<TeamGroup, 'all'>;
  groupLabel: string;
  photo: string;
  bio: string;
}

export const FULL_TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Abdullah Al Noman',
    role: 'IT Specialist · ERP & POS',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/abdullah_al_noman.jpg'),
    bio: "IT Specialist with a focus on ERP and POS systems, experienced in software development, maintenance, and integrating POS with online ordering platforms. Trained in ISO 9001:2015 Quality Management Systems.",
  },
  {
    name: 'Abu Sadat Al Rafi',
    role: 'Full-Stack Software Developer',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/abu_sadat_al_rafi.jpg'),
    bio: 'Skilled software developer committed to creating scalable, reliable software with full-stack development experience and strong problem-solving skills.',
  },
  {
    name: 'Fokhrul Islam',
    role: 'Senior Software Engineer',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/fokhrul_islam.jpg'),
    bio: 'Senior Software Engineer experienced in developing and implementing scalable ERP software solutions for local and multinational businesses, adept in team-building and supervision.',
  },
  {
    name: 'Hasan Ahammad',
    role: 'Full-Stack Developer · Java & MERN',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/hasan_ahammad.jpg'),
    bio: 'Versatile full-stack developer specializing in Java, MERN Stack, and JavaScript with a strong R&D foundation bridging front-end and back-end systems.',
  },
  {
    name: 'Imtiaz Mohammad Tapu',
    role: 'Software Engineer',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/tapu.jpg'),
    bio: 'Software engineer skilled in designing and developing efficient, scalable software solutions across multiple programming languages.',
  },
  {
    name: 'Mostafizur Rahman',
    role: 'Head of e-Governance & Digital Transformation',
    group: 'business',
    groupLabel: 'Growth & Gov',
    photo: withBase('/src/assets/original/team/mostafizur_rahman.jpg'),
    bio: 'Oversees e-Governance solutions, digital transformation, and government technology consultancy with 10+ years managing government client initiatives.',
  },
  {
    name: 'Meskat Ahmed Noor',
    role: 'Business Development · ERP',
    group: 'business',
    groupLabel: 'Growth & Gov',
    photo: withBase('/src/assets/original/team/meskat.jpg'),
    bio: 'Business Development specialist in enterprise ERP software across diverse industries, matching tailored software offerings to client needs.',
  },
  {
    name: 'Maria Jannat',
    role: 'Software Development & Business Analysis',
    group: 'qa-pm',
    groupLabel: 'Project & QA',
    photo: withBase('/src/assets/original/team/maria.jpg'),
    bio: 'Blends a physics background with software development and business analysis to drive structured delivery and innovation.',
  },
  {
    name: 'M A Monyeem',
    role: 'Full-Stack App & Product Developer',
    group: 'mobile',
    groupLabel: 'Mobile & Apps',
    photo: withBase('/src/assets/original/team/moyeem.jpg'),
    bio: 'Information Technology specialist and full-stack developer on the OSL App Development Team focused on mobile and product engineering.',
  },
  {
    name: 'Mohammad Redoy Hossain',
    role: 'Senior Software Engineer',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/redoy.jpg'),
    bio: 'Seasoned Senior Software Engineer experienced in designing, developing, and optimizing scalable enterprise applications and leading technical teams.',
  },
  {
    name: 'Nazrul Islam',
    role: 'Software Engineer · ERP',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/nazrul_islam.jpg'),
    bio: 'Experienced Software Engineer who has built ERP systems across multiple industries, known for problem-solving and team coordination.',
  },
  {
    name: 'Siratul Islam (Tuhin)',
    role: 'ERP Project Manager',
    group: 'qa-pm',
    groupLabel: 'Project & QA',
    photo: withBase('/src/assets/original/team/siratul_islam_tuhin.jpg'),
    bio: 'ERP Project Manager leading end-to-end ERP implementations, stakeholder alignment, resource planning, and risk mitigation.',
  },
  {
    name: 'Sajedul Islam',
    role: 'Senior Project Manager',
    group: 'qa-pm',
    groupLabel: 'Project & QA',
    photo: withBase('/src/assets/original/team/sajedul_islam.jpg'),
    bio: '10+ years managing complex, high-scale technical initiatives including government and UN projects using modern industry practices.',
  },
  {
    name: 'Sabbir Alam Mojumder',
    role: 'Software Engineer · ERP',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/sabbir.jpg'),
    bio: 'IT professional skilled in software development, ERP systems, system design, and requirement analysis.',
  },
  {
    name: 'Samiha Sharmin Sara',
    role: 'Software Engineer · ERP & VAT',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/samiha_sharmin_sara.jpg'),
    bio: 'Goal-oriented software engineer focused on scalable ERP solutions and NBR-approved VAT software.',
  },
  {
    name: 'Saud Ahmed',
    role: 'Business Growth & Strategy',
    group: 'business',
    groupLabel: 'Growth & Gov',
    photo: withBase('/src/assets/original/team/saud_ahmed.jpg'),
    bio: 'Dedicated to organizational growth with a strong background in strategic planning, market analysis, and relationship management.',
  },
  {
    name: 'Shariful Islam',
    role: 'Full-Stack Java Developer · ERP',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/shariful_islam.jpg'),
    bio: 'Experienced Full-Stack Java Developer focused on enterprise ERP deployments including ICD, UHL, GAZI, and AYGAZ.',
  },
  {
    name: 'Saleh Md Hasan Riaz',
    role: 'Full-Stack App Developer',
    group: 'mobile',
    groupLabel: 'Mobile & Apps',
    photo: withBase('/src/assets/original/team/saleh_md_hasan_riaz.jpg'),
    bio: 'Committed full-stack app developer at OSL passionate about innovation and continuous learning in software engineering.',
  },
  {
    name: 'Zarin Anjum Era',
    role: 'Quality Assurance Engineer',
    group: 'qa-pm',
    groupLabel: 'Project & QA',
    photo: withBase('/src/assets/original/team/zarin_anjum_era.jpg'),
    bio: 'Experienced QA Engineer combining manual and automated testing for thorough software evaluation, defect identification, and release quality.',
  },
  {
    name: 'Zaoyad Khan Raad',
    role: 'Full-Stack App Developer',
    group: 'mobile',
    groupLabel: 'Mobile & Apps',
    photo: withBase('/src/assets/original/team/zaoyad_khan_raad.jpg'),
    bio: 'Dedicated full-stack app developer on the OSL Mobile Application Team committed to continuous growth and innovation.',
  },
  {
    name: 'Nawfs Ul Ahsun',
    role: 'Junior Software Engineer · React & Spring Boot',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/nawfs_ul_ahsun.jpg'),
    bio: 'Junior Software Engineer with expertise in React, Spring Boot, and Microsoft SQL Server, contributing to enterprise ERP applications.',
  },
  {
    name: 'Md. Mohit Hossain',
    role: 'Software Engineer',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/md_mohit_hossain.jpg'),
    bio: 'Dedicated software engineer focused on building scalable applications and exploring emerging enterprise technologies.',
  },
  {
    name: 'Md. Siyam',
    role: 'Software Developer · Flutter & SQL',
    group: 'mobile',
    groupLabel: 'Mobile & Apps',
    photo: withBase('/src/assets/original/team/md_siyam.jpg'),
    bio: 'Software Developer specializing in Flutter and SQL Server, building efficient, user-friendly mobile and enterprise applications.',
  },
  {
    name: 'Tawsif Rahman Shopnil',
    role: 'Mobile App Developer',
    group: 'mobile',
    groupLabel: 'Mobile & Apps',
    photo: withBase('/src/assets/original/team/tawsif_rahman_shopnil.png'),
    bio: 'Mobile app developer on the OSL mobile applications team crafting reliable, user-centric experiences balancing design and performance.',
  },
  {
    name: 'Ayon Fardous',
    role: 'Full-Stack App Developer & AI',
    group: 'mobile',
    groupLabel: 'Mobile & Apps',
    photo: withBase('/src/assets/original/team/ayon_fardous.png'),
    bio: 'Full-stack app developer on the OSL Mobile Application Team prototyping and evaluating applied Artificial Intelligence solutions.',
  },
  {
    name: 'Md. Hafizul Islam',
    role: 'Software Engineer · .NET & MAUI',
    group: 'mobile',
    groupLabel: 'Mobile & Apps',
    photo: withBase('/src/assets/original/team/md_hafizul_islam.jpg'),
    bio: 'Software engineer specializing in .NET MAUI, Blazor, Xamarin, and C#, building POS systems, mobile apps, and hybrid web solutions.',
  },
  {
    name: 'Md. Serjon Sumon',
    role: 'IT Specialist · ERP, POS & Full-Stack',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/md_serjon_sumon.jpg'),
    bio: 'IT Specialist in ERP and POS systems and Full-Stack App Developer certified in ISO 9001:2015 Quality Management Systems.',
  },
  {
    name: 'Kazi Sumaiya',
    role: 'Business Analyst',
    group: 'qa-pm',
    groupLabel: 'Project & QA',
    photo: withBase('/src/assets/original/team/kazi_sumaiya.jpg'),
    bio: 'Business Analyst specializing in technology management, requirements clarity, and problem-solving for enterprise software delivery.',
  },
  {
    name: 'Md. Riyad Hossain',
    role: 'ERP Developer · Production & Costing',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/md_riyad_hossain.jpg'),
    bio: 'ERP developer specializing in production, costing, financial module development, and SQL database analysis across enterprise deployments.',
  },
  {
    name: 'Saiyed Hosne Mobarak Adnan',
    role: 'Full-Stack Developer · Spring Boot & Flutter',
    group: 'mobile',
    groupLabel: 'Mobile & Apps',
    photo: withBase('/src/assets/original/team/saiyed_hosne_mobarak_adnan.jpg'),
    bio: 'Full-stack developer with expertise in Spring Boot, React, Angular, and Flutter, contributing to enterprise ERP platforms.',
  },
  {
    name: 'Shagufta Sajid',
    role: 'Junior Software Engineer · SQL & Backend',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/shagufta_sajid.jpg'),
    bio: 'Junior software engineer specializing in SQL, data management, and backend development for reliable business systems.',
  },
  {
    name: 'Sakib Hosain',
    role: 'Software Engineer · Java & ZAB',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/sakib_hosain.jpg'),
    bio: 'Software engineer skilled in Java, MS SQL Server, Crystal Reports, and the ZAB framework delivering scalable ERP modules.',
  },
  {
    name: 'Jidni Khan',
    role: 'Software Engineering Team',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/jidni_khan.jpg'),
    bio: '',
  },
  {
    name: 'Shah Alam',
    role: 'Software Engineering Team',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/shah_alam.jpg'),
    bio: '',
  },
  {
    name: 'Rashedur Rahman',
    role: 'Full-Stack Software Engineer · BI & APIs',
    group: 'erp',
    groupLabel: 'ERP & Core',
    photo: withBase('/src/assets/original/team/rashedur_rahman.jpg'),
    bio: 'Full-Stack Software Engineer working on ERP systems, data analysis, API integrations, and interactive executive dashboards.',
  },
];

export const TEAM_SPOTLIGHTS = FULL_TEAM_MEMBERS.slice(0, 12);

export const COMPANY_INFO = {
  name: 'Orange Solutions Ltd.',
  shortName: 'Orange Solutions',
  brandAlias: 'Make It Orange',
  parentInitiative: 'An ICT initiative of United Group',
  basisId: 'GE-21-04-015',
  dunsNumber: '73-196-2184',
  certifications: ['ISO 9001:2015', 'ISO 27001', 'BASIS Member'],
  managingDirector: 'Tanvir Md. Ishteaq',
  ceo: 'S. Sharafi',
  address:
    'Neptune Heights (5th Floor), Plot #2, Road #11, Block C, Section-6, Mirpur, Dhaka-1216, Bangladesh',
  phones: ['+88 01847 413808', '+88 01847 413272', '+880 9666 700 900'],
  primaryPhone: '+88 01847 413808',
  supportPhone: '+880 9666 700 900',
  emails: ['sales@makeitorange.com.bd', 'info@zaberp.com'],
  primaryEmail: 'sales@makeitorange.com.bd',
  hours: 'Sunday – Thursday, 09:00 AM – 05:00 PM BST',
  domain: 'https://makeitorange.com.bd/',
  mission:
    'Empower individuals and organizations through innovative, dependable tech solutions that simplify complex processes, enhance productivity, promote growth, and create positive change.',
  vision:
    'Build on a legacy of trust to reach new heights of excellence through responsible business and unwavering commitment.',
  values: ['Trust', 'Integrity', 'Responsibility', 'Innovation'],
  socials: {
    facebook: 'https://www.facebook.com/makeitorangebd',
    linkedin: 'https://www.linkedin.com/company/oslbd/',
    youtube: 'https://www.youtube.com/@orangesolutionsltd.7611',
  },
  policies: {
    qms: withBase('/policies/QMS-Policy-ISO-9001-2015.pdf'),
    isms: withBase('/policies/ISMS-Policy-ISO-27001.pdf'),
  },
};

export const IMPACT_BENCHMARKS = [
  { metric: 'Efficiency Improvement', range: '20–50%', maxPct: 50, detail: 'Across automated workflows' },
  { metric: 'Cost Savings', range: '15–40%', maxPct: 40, detail: 'Operational & leakage reduction' },
  { metric: 'Data Accuracy Increase', range: '30–60%', maxPct: 60, detail: 'Centralized single database' },
  { metric: 'Inventory Optimization', range: '20–50%', maxPct: 50, detail: 'Reorder & stockout control' },
  { metric: 'Productivity Boost', range: '20–60%', maxPct: 60, detail: 'Faster cross-team handoffs' },
  { metric: 'Scalability Improvement', range: '20–50%', maxPct: 50, detail: 'Multi-branch growth readiness' },
  { metric: 'Reporting Enhancement', range: '30–70%', maxPct: 70, detail: 'Real-time executive visibility' },
  { metric: 'Process Consistency', range: '40–80%', maxPct: 80, detail: 'Standardized approval gates' },
];

export type ProductCategory = 'all' | 'core' | 'verticals' | 'compliance';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  tagline: string;
  summary: string;
  deployment: string[];
  compliance?: string;
  idealFor: string;
  modules: string[];
  featured?: boolean;
  image?: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'zab-erp',
    name: 'ZAB ERP',
    category: 'core',
    categoryLabel: 'Core ERP',
    tagline: 'Enterprise-wide control for multi-entity conglomerates.',
    summary:
      'Manage finance, fixed assets, inventory, sales, procurement, HR, CRM, manufacturing, and executive reporting from one centralized database built for growing organizations.',
    deployment: ['Cloud', 'On-Premise', 'Hybrid'],
    compliance: 'IFRS & NBR Ready',
    idealFor: 'Medium to large enterprises, multi-branch groups, and manufacturers',
    modules: [
      'Finance & Accounts Management (Multi-Company)',
      'Fixed Assets (FAA) & Budget Management',
      'Customer Relationship Management (CRM)',
      'Sourcing, Procurement & LC Management',
      'Inventory, Warehouse & Batch Traceability',
      'Sales, Distribution & Invoicing Management',
      'MRP, Production Planning & Costing',
      'Human Resource Management (HRM) & Payroll',
    ],
    featured: true,
    image: MEDIA_ASSETS.manufacturing,
  },
  {
    id: 'zab-lite',
    name: 'ZAB Lite',
    category: 'core',
    categoryLabel: 'Core ERP',
    tagline: 'Smart, simple cloud ERP built for SMEs.',
    summary:
      'A lighter, faster-to-deploy edition of flagship ZAB ERP designed specifically for small and growing manufacturing and trading companies in Bangladesh.',
    deployment: ['Cloud', 'On-Premise'],
    compliance: 'NBR Ready',
    idealFor: 'Small and medium enterprises (SMEs) upgrading from spreadsheets',
    modules: [
      'Core Financial Accounting & Vouchers',
      'Purchase Orders & Supplier Payables',
      'Stock Valuation & Multi-Warehouse Control',
      'Invoicing, Sales Orders & Receivables',
      'Employee Directory & Payroll Processing',
    ],
  },
  {
    id: 'zab-vat',
    name: 'ZAB VAT',
    category: 'compliance',
    categoryLabel: 'Compliance & Mobile',
    tagline: 'NBR-approved VAT software with automated Mushak forms.',
    summary:
      'Developed by Orange Solutions Ltd. to fulfill every NBR compliance requirement—automating Mushak 4.3, 6.1, 6.2, 6.2.1, 6.3, and monthly Mushak 9.1 returns.',
    deployment: ['Cloud', 'On-Premise', 'ERP Connector'],
    compliance: 'NBR Approved',
    idealFor: 'VAT-registered manufacturers, importers, retailers, and service firms',
    modules: [
      'Mushak 4.3 Input-Output Coefficient Entry',
      'Mushak 6.1 Purchase & 6.2 Sales Registers',
      'Mushak 6.2.1 Combined Register & 6.3 Challan',
      'VDS Certificate & Treasury Challan Reconciliation',
      'Monthly Mushak 9.1 Return & Audit Reports',
    ],
    featured: true,
  },
  {
    id: 'zab-brokerage',
    name: 'ZAB Brokerage',
    category: 'verticals',
    categoryLabel: 'Industry Verticals',
    tagline: 'Back-office ERP officially enlisted with DSE & CSE.',
    summary:
      'Automates financial transactions, settlements, CDBL synchronization, trade confirmations, margin controls, and regulatory reporting for stock brokerage houses.',
    deployment: ['On-Premise', 'Private Cloud'],
    compliance: 'DSE & CSE Enlisted',
    idealFor: 'Capital market brokerage houses and merchant banks',
    modules: [
      'DSE & CSE Trade File Processing',
      'CDBL Integration & BO Lifecycle',
      'Margin Loan & Risk Exposure Controls',
      'Client Ledger, Payouts & Portfolio Statements',
      'BSEC Regulatory Compliance Reporting',
    ],
    featured: true,
  },
  {
    id: 'zab-retail',
    name: 'ZAB Retail',
    category: 'verticals',
    categoryLabel: 'Industry Verticals',
    tagline: 'Multi-branch retail ERP for supermarkets & fashion chains.',
    summary:
      'Run retail POS, inventory, centralized pricing, barcodes, promotions, loyalty memberships, supply chain, and day-end processes from one real-time retail platform.',
    deployment: ['Cloud', 'Hybrid'],
    compliance: 'NBR VAT Integrated',
    idealFor: 'Supermarkets, chain stores, clothing & fashion retailers',
    modules: [
      'High-Speed Retail POS & Multi-Payment Support',
      'Barcode & SKU Matrix Inventory Management',
      'Centralized Product Price & Discount Control',
      'Promotion, Membership & Loyalty Engine',
      'Supply Chain & Day-End Branch Reconciliation',
    ],
    image: MEDIA_ASSETS.retailPos,
  },
  {
    id: 'zab-pos',
    name: 'ZAB POS',
    category: 'verticals',
    categoryLabel: 'Industry Verticals',
    tagline: 'Offline-resilient restaurant POS, KDS & outlet control.',
    summary:
      'One restaurant system for billing, kitchen display (KDS), tables, stock, VAT, and multi-outlet analytics—built so billing keeps running even when internet drops.',
    deployment: ['Cloud', 'Offline-Resilient Hybrid'],
    compliance: 'NBR VAT Ready',
    idealFor: 'Restaurants, cafes, cloud kitchens, and multi-outlet chains',
    modules: [
      'Touch-First Billing & Offline Continuity',
      'Kitchen Display System (KDS) & Digital KOT',
      'Table Management & QR Ordering',
      'Recipe Consumption, Stock & Wastage Control',
      'Multi-Outlet Sales & Delivery Settlement',
    ],
    featured: true,
    image: MEDIA_ASSETS.retailPos,
  },
  {
    id: 'zab-medisuit',
    name: 'ZAB Medisuit',
    category: 'verticals',
    categoryLabel: 'Industry Verticals',
    tagline: 'Hospital management system on one connected patient record.',
    summary:
      'Runs patient registration, OPD, IPD, emergency, billing, pharmacy, pathology lab, and radiology seamlessly across clinics and full-scale hospitals.',
    deployment: ['On-Premise', 'Private Cloud'],
    compliance: 'ISO 27001 Aligned',
    idealFor: 'Hospitals, diagnostic centers, and specialty clinics',
    modules: [
      'Patient Registration, OPD & Appointment Queues',
      'IPD Bed Management, Emergency & Discharge',
      'Pathology, Radiology & Sample Tracking',
      'Hospital Pharmacy & Batch Expiry Alerts',
      'Corporate Billing & Insurance Claims',
    ],
    image: MEDIA_ASSETS.healthcareLab,
  },
  {
    id: 'zab-hotels',
    name: 'ZAB Hotels',
    category: 'verticals',
    categoryLabel: 'Industry Verticals',
    tagline: 'Property management & InnLytics for modern hospitality.',
    summary:
      'Automate room reservations, checkout, housekeeping, folio billing, banquet management, and employee health records from one connected hospitality screen.',
    deployment: ['Cloud', 'On-Premise'],
    idealFor: 'Hotels, resorts, serviced apartments, and clubs',
    modules: [
      'Room Reservation, Check-In & Checkout',
      'Housekeeping Status & Room Dispatch',
      'Guest Folio Billing & F&B POS Posting',
      'Banquet, Conference & Event Scheduling',
      'Night Audit & Occupancy Analytics',
    ],
  },
  {
    id: 'zab-lims',
    name: 'ZAB LIMS',
    category: 'verticals',
    categoryLabel: 'Industry Verticals',
    tagline: 'End-to-end laboratory order, sample & report management.',
    summary:
      'Manage urgent lab test orders, specimen custody, testing instructions, reagent inventory, analyst approvals, and certificate delivery with full traceability.',
    deployment: ['Cloud', 'On-Premise'],
    compliance: 'ISO Audit Ready',
    idealFor: 'Pharmaceutical QA/QC labs, diagnostic labs, and industrial testing',
    modules: [
      'Lab Test Ordering & Urgency Flagging',
      'Sample Collection & Barcode Tracking',
      'Parameter Specs & Multi-Level Review',
      'Reagent Stock & Instrument Logs',
      'Automated Certificate of Analysis (CoA)',
    ],
    image: MEDIA_ASSETS.healthcareLab,
  },
  {
    id: 'zab-hcm',
    name: 'ZAB HCM',
    category: 'core',
    categoryLabel: 'Core ERP',
    tagline: 'Flagship Human Capital Management & payroll suite.',
    summary:
      'Automates recruitment, onboarding, performance management, biometric shift rosters, leave approvals, payroll, and employee self-service portals.',
    deployment: ['Cloud', 'On-Premise'],
    compliance: 'BD Labor Law Ready',
    idealFor: 'Enterprises with 50 to 10,000+ employees across shifts and sites',
    modules: [
      'Recruitment, Onboarding & Digital Dossier',
      'Biometric Attendance & Complex Shift Rosters',
      'Performance Management & KPI Reviews',
      'Automated Payroll, TDS & Bank Advice',
      'Employee Self-Service (ESS) Portal',
    ],
  },
  {
    id: 'zab-act-fin',
    name: 'ZAB ACT Fin',
    category: 'core',
    categoryLabel: 'Core ERP',
    tagline: 'Standalone accounting software for small organizations.',
    summary:
      'Focused double-entry accounting designed for organizations that need reliable ledgers, vouchers, reconciliations, and financial statements without ERP overhead.',
    deployment: ['Cloud', 'On-Premise'],
    compliance: 'IFRS Aligned',
    idealFor: 'Small organizations upgrading from manual books or spreadsheets',
    modules: [
      'Chart of Accounts & Double-Entry Vouchers',
      'Bank & Cash Reconciliation',
      'Receivables & Payables Ledgers',
      'Cost-Center Expense Tracking',
      'Trial Balance, P&L & Balance Sheet Reports',
    ],
  },
  {
    id: 'zab-salesforce',
    name: 'ZAB Salesforce',
    category: 'compliance',
    categoryLabel: 'Compliance & Mobile',
    tagline: 'GPS field-force automation & remote sales app.',
    summary:
      'Streamlines remote workforce management with GPS location monitoring, route optimization, task assignments, photo/document uploads, and real-time reporting.',
    deployment: ['iOS & Android + Cloud'],
    idealFor: 'FMCG distributors, pharmaceutical reps, and field sales teams',
    modules: [
      'GPS Location Monitoring & Route Optimization',
      'Secondary Sales Order Capture',
      'Task Assignment & Visit Reporting',
      'Photo & Document Field Uploads',
      'Supervisor Live Territory Dashboard',
    ],
  },
  {
    id: 'zab-bms',
    name: 'ZAB BMS',
    category: 'compliance',
    categoryLabel: 'Compliance & Mobile',
    tagline: 'Facility & building management mobile app.',
    summary:
      'Purpose-built facility management app enabling residents and building teams to manage repairs, front-desk instructions, utility bills, deliveries, and amenities.',
    deployment: ['iOS & Android + Cloud'],
    idealFor: 'Commercial towers, residential complexes, and facility operators',
    modules: [
      'Repair & Maintenance Requests',
      'Front Desk Instructions & Announcements',
      'Utility Bill Payments & History',
      'Delivery Status & Property Locations',
      'Amenity Reservation & Events Calendar',
    ],
  },
];

export interface ErpModulePreview {
  id: string;
  label: string;
  title: string;
  description: string;
  capabilities: string[];
  workflowSteps: string[];
  sampleMetrics: { label: string; value: string; delta: string }[];
  distributionBars: { label: string; value: number }[];
  unitNote: string;
}

export const ERP_MODULES: ErpModulePreview[] = [
  {
    id: 'finance',
    label: 'Finance & Accounts',
    title: 'Real-time financial control across every company and branch.',
    description:
      'Consolidate ledgers across sister concerns automatically, enforce approval hierarchies before posting, and close monthly books without spreadsheet reconciliation.',
    capabilities: [
      'Multi-company & multi-currency general ledger',
      'Cost-center budgeting with variance alerts',
      'Fixed asset (FAA) depreciation & disposal tracking',
      'Automated bank & PDC reconciliation',
    ],
    workflowSteps: ['Requisition', 'Voucher Review', 'Approval Gate', 'Ledger Posting'],
    sampleMetrics: [
      { label: 'Reporting Enhancement', value: '30–70%', delta: 'OSL benchmark range' },
      { label: 'Data Accuracy Gain', value: '30–60%', delta: 'Single database' },
      { label: 'Audit Trail Coverage', value: '100%', delta: 'User & timestamp logged' },
    ],
    distributionBars: [
      { label: 'Payables Automated', value: 92 },
      { label: 'Budget Compliance', value: 87 },
      { label: 'Bank Auto-Match', value: 94 },
      { label: 'Tax Readiness', value: 98 },
    ],
    unitNote: 'Benchmarks combine OSL published improvement ranges and typical module coverage',
  },
  {
    id: 'supply',
    label: 'Procurement & SCM',
    title: 'Trace every requisition from purchase intent to warehouse bin.',
    description:
      'Standardize vendor comparisons, commercial LC tracking, landed-cost allocation, and quality inspection before funds are released.',
    capabilities: [
      'Comparative quotation & vendor scoring sheets',
      'Import LC, duty, and landed-cost calculation',
      'Three-way PO, GRN, and invoice matching',
      'Automated reorder triggers by lead time',
    ],
    workflowSteps: ['Indent', 'RFQ Comparison', 'PO / LC Issue', 'GRN & QC'],
    sampleMetrics: [
      { label: 'Cost Savings Range', value: '15–40%', delta: 'OSL benchmark range' },
      { label: 'Three-Way Match', value: '99.2%', delta: 'Prevents overbilling' },
      { label: 'LC Tracking', value: 'Real-Time', delta: 'Bank to warehouse' },
    ],
    distributionBars: [
      { label: 'On-Time Supplier GRN', value: 88 },
      { label: 'PO Policy Adherence', value: 95 },
      { label: 'Landed Cost Captured', value: 100 },
      { label: 'Digital RFQ Adoption', value: 82 },
    ],
    unitNote: 'Benchmarks combine OSL published improvement ranges and typical module coverage',
  },
  {
    id: 'manufacturing',
    label: 'Manufacturing & MRP',
    title: 'Plan production capacity, bills of materials, and actual unit costs.',
    description:
      'Connect sales forecasts directly to raw material requirements, shop-floor work orders, batch yields, and wastage tracking for discrete or process plants.',
    capabilities: [
      'Multi-level BOM & recipe formulation',
      'Material Requirements Planning (MRP) runs',
      'Batch/lot tracking with expiry & QC hold',
      'Overhead allocation & real-time COGS',
    ],
    workflowSteps: ['Demand Plan', 'MRP Run', 'Work Order', 'Finished Goods'],
    sampleMetrics: [
      { label: 'Efficiency Gain', value: '20–50%', delta: 'OSL benchmark range' },
      { label: 'Productivity Boost', value: '20–60%', delta: 'Less manual handoff' },
      { label: 'Costing Visibility', value: 'Daily', delta: 'Actual vs. standard' },
    ],
    distributionBars: [
      { label: 'Schedule Attainment', value: 91 },
      { label: 'BOM Accuracy', value: 97 },
      { label: 'QC Pass Rate', value: 96 },
      { label: 'Capacity Visibility', value: 89 },
    ],
    unitNote: 'Benchmarks combine OSL published improvement ranges and typical module coverage',
  },
  {
    id: 'hr',
    label: 'HR & Payroll',
    title: 'Unify biometric attendance, shift rosters, and statutory payroll.',
    description:
      'Eliminate manual overtime spreadsheets across offices and factories with hardware-connected attendance sync, self-service leave workflows, and instant bank advices.',
    capabilities: [
      'Biometric device & geo-tagged mobile sync',
      'Complex factory shifts & overtime policies',
      'Automated TDS, PF & gratuity ledgers',
      'Employee self-service (ESS) portal & payslips',
    ],
    workflowSteps: ['Biometric Sync', 'Roster Check', 'Payroll Run', 'Bank Advice'],
    sampleMetrics: [
      { label: 'Process Consistency', value: '40–80%', delta: 'OSL benchmark range' },
      { label: 'Attendance Sync', value: '< 5 Min', delta: 'Across remote sites' },
      { label: 'Labor Law Rules', value: 'Built-In', delta: 'Bangladesh statutory' },
    ],
    distributionBars: [
      { label: 'Auto-Synced Logs', value: 99 },
      { label: 'Digital Leave Flows', value: 93 },
      { label: 'Tax Calc Accuracy', value: 100 },
      { label: 'Self-Service Uptake', value: 86 },
    ],
    unitNote: 'Benchmarks combine OSL published improvement ranges and typical module coverage',
  },
  {
    id: 'inventory',
    label: 'Inventory & Warehouse',
    title: 'Know exact stock quantity, valuation, and movement at every site.',
    description:
      'Track raw materials, WIP, and finished SKUs across central depots and retail branches using FIFO/weighted-average costing and barcode-driven transfers.',
    capabilities: [
      'Multi-warehouse, rack & bin organization',
      'FIFO & moving weighted-average valuation',
      'Serial, batch & expiry-date alerts',
      'Barcode stock-take & variance approvals',
    ],
    workflowSteps: ['Receive', 'Put-Away', 'Transfer / Pick', 'Audit Count'],
    sampleMetrics: [
      { label: 'Inventory Optimization', value: '20–50%', delta: 'OSL benchmark range' },
      { label: 'GL-to-Stock Sync', value: 'Instant', delta: 'Live valuation' },
      { label: 'Expiry Prevention', value: '30–90d', delta: 'Automated alerts' },
    ],
    distributionBars: [
      { label: 'GL-to-Stock Match', value: 100 },
      { label: 'Bin Location Accuracy', value: 94 },
      { label: 'Barcode Adoption', value: 90 },
      { label: 'Reorder Automation', value: 85 },
    ],
    unitNote: 'Benchmarks combine OSL published improvement ranges and typical module coverage',
  },
  {
    id: 'vat',
    label: 'NBR VAT & Mushak',
    title: 'Stay continuously compliant with automated Mushak filings.',
    description:
      'Generate audit-ready purchase and sales registers directly from live operational transactions without double entry or end-of-month scrambles.',
    capabilities: [
      'NBR-approved Mushak 6.1, 6.2, 6.2.1 & 6.3',
      'Automated Mushak 4.3 coefficient tracking',
      'VDS certificate & treasury challan ledger',
      'Monthly Mushak 9.1 return compilation',
    ],
    workflowSteps: ['Transaction', 'Tax Engine', 'Mushak Register', 'NBR Return'],
    sampleMetrics: [
      { label: 'Approval Status', value: 'NBR Ready', delta: 'Bangladesh statutory' },
      { label: 'Double Data Entry', value: 'Zero', delta: 'Direct ERP sync' },
      { label: 'Audit Prep Time', value: 'Minutes', delta: 'Instant register exports' },
    ],
    distributionBars: [
      { label: 'Mushak Auto-Gen', value: 100 },
      { label: 'VDS Traceability', value: 98 },
      { label: 'Rebate Capture', value: 95 },
      { label: 'Audit Archive Ready', value: 100 },
    ],
    unitNote: 'Benchmarks combine OSL published improvement ranges and typical module coverage',
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  spanWide?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'ERP Implementation & Business Process Engineering',
    summary:
      'Revolutionize operations by integrating ZAB ERP modules across finance, HR, supply chain, and manufacturing—backed by structured onboarding, training, and ongoing support.',
    deliverables: [
      'Gap-fit architecture workshops',
      'Legacy data cleansing & migration',
      'Role-based onboarding & user training',
      'Post-go-live SLA support',
    ],
    spanWide: true,
  },
  {
    number: '02',
    title: 'IoT Integration',
    summary:
      'Seamlessly connect physical factory machines, weighbridges, biometric terminals, and sensors directly into your centralized software platform.',
    deliverables: [
      'Weighbridge & PLC data bridges',
      'Automated biometric attendance sync',
      'Real-time equipment alerts',
    ],
  },
  {
    number: '03',
    title: 'Data Analytics & BI',
    summary:
      'Transform raw departmental data into actionable executive dashboards with margin, cash-flow, inventory, and sales intelligence.',
    deliverables: [
      'Central data warehousing',
      'Board-ready KPI dashboards',
      'Automated scheduled reporting',
    ],
  },
  {
    number: '04',
    title: 'Cyber Security Solutions',
    summary:
      'Guided by ISO 27001 controls, protect enterprise networks, databases, and critical financial records against evolving digital threats.',
    deliverables: [
      'ISO 27001 security controls',
      'Encrypted backup & DR planning',
      'Role-based access auditing',
    ],
  },
  {
    number: '05',
    title: 'Customized Mobile App Development',
    summary:
      'Tailored Android and iOS applications engineered to integrate smoothly with ERP backends for remote sales, approvals, and facility operations.',
    deliverables: [
      'Offline-first field sales apps',
      'Executive approval companions',
      'Resident & B2B service portals',
    ],
  },
  {
    number: '06',
    title: 'Artificial Intelligence Solutions',
    summary:
      'Practical machine learning and workflow automation supporting demand forecasting, anomaly detection, and faster enterprise decision-making.',
    deliverables: [
      'Demand & stock forecasting',
      'Transaction anomaly flagging',
      'Automated approval routing',
    ],
    spanWide: true,
  },
];

export interface IndustryItem {
  id: string;
  name: string;
  headline: string;
  description: string;
  recommended: string[];
  clients: string[];
  highlights: string[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    headline: 'Discrete & process manufacturing from raw material to dispatch.',
    description:
      'Control multi-level BOMs, shop-floor consumption, batch costing, LC imports, and nationwide distributor sales inside one unified ledger.',
    recommended: ['ZAB ERP', 'ZAB VAT', 'ZAB HCM'],
    clients: ['A. K. Khan Plywood Ltd.', 'A.K. Khan Waterhealth Ltd.'],
    highlights: ['Multi-level BOM & MRP', 'Actual unit cost variance', 'Import LC landed costing'],
  },
  {
    id: 'pharma',
    name: 'Pharmaceuticals',
    headline: 'Batch traceability, QC lab workflows, and field-force visibility.',
    description:
      'Link QA/QC release gates, expiry-sensitive inventory, regulatory VAT registers, and medical representative order capture nationwide.',
    recommended: ['ZAB ERP', 'ZAB LIMS', 'ZAB Salesforce'],
    clients: ['Nuvista Pharma Ltd.', 'GlaxoSmithKline Bangladesh Ltd.', 'Novo Healthcare and Pharma Ltd.'],
    highlights: ['Lot & expiry tracking', 'CoA lab release control', 'Secondary sales mobile sync'],
  },
  {
    id: 'textile',
    name: 'Textile & Garments',
    headline: 'Order-linked production, dyeing batches, and buyer compliance.',
    description:
      'Track fabric lots, yarn procurement, back-to-back LC tracking, floor efficiency, and high-volume factory payroll across shifts.',
    recommended: ['ZAB ERP', 'ZAB HCM', 'ZAB VAT'],
    clients: ['Sanjana Garments Ltd.', 'Alfaz Textile Ltd.', 'Asiatic Textile Ltd.'],
    highlights: ['Back-to-back LC tracking', 'Dyeing & GSM batch logs', 'Biometric shift payroll'],
  },
  {
    id: 'brokerage',
    name: 'Trading & Brokerage',
    headline: 'DSE & CSE enlisted back-office software built for speed.',
    description:
      'Automate daily trade file imports, CDBL sync, margin exposure checks, investor portfolios, and BSEC compliance submissions.',
    recommended: ['ZAB Brokerage', 'ZAB ACT Fin', 'ZAB VAT'],
    clients: ['Hallmark Securities Ltd.', 'S.R. Capital Ltd.', 'Metro City Securities Ltd.'],
    highlights: ['DSE & CSE enlisted', 'CDBL & BO automation', 'Real-time margin controls'],
  },
  {
    id: 'retail',
    name: 'Retail & Supermarkets',
    headline: 'Central pricing, fast checkout, and live multi-branch stock.',
    description:
      'Coordinate barcodes, supplier rebates, promotional pricing, loyalty rewards, and daily outlet cash closings across all stores.',
    recommended: ['ZAB Retail', 'ZAB POS', 'ZAB VAT'],
    clients: ['Multi-branch supermarket & apparel chains'],
    highlights: ['Centralized SKU & pricing', 'Barcode stock transit', 'Outlet margin analytics'],
  },
  {
    id: 'restaurants',
    name: 'Restaurants & F&B',
    headline: 'Offline-resilient billing, KDS screens, and recipe costing.',
    description:
      'Eliminate lost paper KOT tickets and manual VAT math with real-time kitchen displays, table management, and multi-outlet stock sync.',
    recommended: ['ZAB POS', 'ZAB VAT', 'ZAB HCM'],
    clients: ['Multi-outlet restaurant chains in Dhaka & nationwide'],
    highlights: ['KDS vs. paper KOT workflow', 'Offline-first checkout', 'Recipe wastage tracking'],
  },
  {
    id: 'hospitality',
    name: 'Hotel & Hospitality',
    headline: 'Run reservations, housekeeping, F&B, and accounting from one screen.',
    description:
      'Connect guest folios, check-in/out workflows, banquet sales, and night-audit financial posting without manual re-keying.',
    recommended: ['ZAB Hotels', 'ZAB POS', 'ZAB HCM'],
    clients: ['InterContinental Dhaka'],
    highlights: ['Room & folio sync', 'Housekeeping dispatch', 'Night audit posting'],
  },
  {
    id: 'healthcare',
    name: 'Hospital & Healthcare',
    headline: 'Connected patient care, diagnostics, pharmacy, and billing.',
    description:
      'Bring OPD queues, IPD ward beds, emergency, lab test reporting, expiry-tracked pharmacy shelves, and corporate billing into one record.',
    recommended: ['ZAB Medisuit', 'ZAB LIMS', 'ZAB ACT Fin'],
    clients: ['Leading hospitals & diagnostic facilities'],
    highlights: ['OPD/IPD & emergency', 'Integrated lab results', 'Pharmacy batch control'],
  },
  {
    id: 'power',
    name: 'Power & Energy',
    headline: 'High-reliability asset, procurement, and plant maintenance ERP.',
    description:
      'Manage spare-parts inventory, vendor contracts, fixed assets, fuel logs, and statutory financials across generation assets.',
    recommended: ['ZAB ERP', 'ZAB ACT Fin', 'ZAB HCM'],
    clients: ['Enterprise energy & infrastructure operators'],
    highlights: ['Plant spares inventory', 'Fixed asset lifecycle', 'Consolidated project costing'],
  },
  {
    id: 'realestate',
    name: 'Real Estate & Facility',
    headline: 'Project BOQs, installments, and mobile building management.',
    description:
      'Monitor site requisitions, budget vs. actual construction cost, customer payment schedules, and resident facility services via ZAB BMS.',
    recommended: ['ZAB ERP', 'ZAB BMS', 'ZAB VAT'],
    clients: ['Iron Built Properties Ltd.'],
    highlights: ['Project BOQ & WIP cost', 'Installment schedules', 'ZAB BMS resident app'],
  },
  {
    id: 'fmcg',
    name: 'FMCG & Distribution',
    headline: 'Distributor reach paired with live territory sales analytics.',
    description:
      'Keep factories, regional depots, van sales, and territory officers aligned on stock availability, trade offers, and receivables.',
    recommended: ['ZAB ERP', 'ZAB Salesforce', 'ZAB VAT'],
    clients: ['A. K. Khan & Co. Ltd.'],
    highlights: ['GPS field order capture', 'Trade promo execution', 'Depot replenishment'],
  },
  {
    id: 'education',
    name: 'Telecom, Gov & Education',
    headline: 'Secure, auditable operations for large institutional networks.',
    description:
      'Deliver e-Governance readiness, role-based access, transparent procurement workflows, and ISO 27001-aligned data governance.',
    recommended: ['ZAB ERP', 'ZAB HCM', 'ZAB ACT Fin'],
    clients: ['Public-sector, telecom & academic institutions'],
    highlights: ['ISO 27001 governance', 'Strict approval audits', 'Multi-campus consolidation'],
  },
];

export const NOTABLE_CLIENTS = [
  'A. K. Khan & Co. Ltd.',
  'InterContinental Dhaka',
  'GlaxoSmithKline Bangladesh',
  'Nuvista Pharma Ltd.',
  'Novo Healthcare & Pharma',
  'A. K. Khan Plywood Ltd.',
  'A.K. Khan Waterhealth',
  'Hallmark Securities Ltd.',
  'S.R. Capital Ltd.',
  'Metro City Securities',
  'Sanjana Garments Ltd.',
  'Alfaz Textile Ltd.',
  'Asiatic Textile Ltd.',
  'Iron Built Properties',
];

export const LEADERSHIP = [
  {
    name: 'Tanvir Md. Ishteaq',
    role: 'Managing Director',
    photo: ORIGINAL_ASSETS.mdTanvir,
    bio: 'Leads strategic direction, conglomerate technology alignment, and enterprise partnerships across Orange Solutions Ltd. and United Group initiatives.',
  },
  {
    name: 'S. Sharafi',
    role: 'Chief Executive Officer',
    photo: ORIGINAL_ASSETS.ceoSharafi,
    bio: 'Information Technology leader experienced in scaling high-growth teams, enterprise product development, IT operations, and strategic innovation.',
  },
];

export const ENGINEERING_DISCIPLINES = [
  { label: 'ERP & Core Software Engineers', examples: 'Fokhrul Islam, Mohammad Redoy Hossain, Imtiaz Mohammad Tapu, Hasan Ahammad, Abu Sadat Al Rafi' },
  { label: 'Mobile, App & Product Development', examples: 'M A Monyeem, Abdullah Al Noman' },
  { label: 'e-Governance & Business Growth', examples: 'Mostafizur Rahman, Meskat Ahmed Noor' },
];

export const FULL_TEAM_ROSTER = FULL_TEAM_MEMBERS.map((m) => m.name);

export const NEWS_AND_EVENTS = [
  {
    category: 'Official Enlistment',
    title: 'Dhaka Stock Exchange (DSE) Officially Enlists Orange Solutions Ltd.',
    summary:
      'DSE has officially enlisted Orange Solutions Ltd. to provide back-office ERP software for brokerage houses across Bangladesh.',
    image: ORIGINAL_ASSETS.newsDse,
    details: [
      'The Dhaka Stock Exchange (DSE) formally awarded Orange Solutions Ltd. its Back-Office Software Vendor Enlistment Certificate, authorizing ZAB Brokerage for brokerage houses across Bangladesh.',
      'This recognition reflects strict compliance with exchange settlement specifications, CDBL integration standards, investor portfolio accounting, and BSEC regulatory reporting.',
      'Alongside Chittagong Stock Exchange (CSE) compatibility, brokerage firms can now consolidate trade settlements, margin exposure monitoring, and financial auditing on a unified ISO 27001-aligned platform.',
    ],
  },
  {
    category: 'Community',
    title: 'Annual Iftar Mahfil of Orange Solutions Limited 2024',
    summary:
      'Bringing together engineers, consultants, partners, and guests in Dhaka to celebrate unity and team culture.',
    image: ORIGINAL_ASSETS.newsIftar,
    details: [
      'Orange Solutions Ltd. hosted its annual Iftar Mahfil in Dhaka, uniting software engineers, implementation consultants, leadership, and valued partners for an evening of reflection and camaraderie.',
      'Events like this reinforce our core values of Trust, Integrity, Responsibility, and Innovation as our 70+ member team continues supporting more than 850 organizations across Bangladesh.',
    ],
  },
];

export const BLOG_POSTS = [
  {
    date: 'Oct 29, 2026',
    author: 'Meskat Ahmed',
    readTime: '5 min read',
    relatedProduct: 'ZAB POS',
    title: 'Kitchen Display System (KDS) for Restaurants in Bangladesh: How It Works, KDS vs KOT and Cost',
    excerpt:
      'How a kitchen display system works, how it differs from paper KOT, whether your restaurant needs one, and what decides implementation cost.',
    image: ORIGINAL_ASSETS.blogKds,
    body: [
      'A Kitchen Display System (KDS) places digital screens directly inside the kitchen so every dine-in, takeaway, QR, and delivery order punched at the POS appears instantaneously—grouped by preparation station with live elapsed timers.',
      'Unlike paper Kitchen Order Tickets (KOT) that can smudge, go missing during peak dinner rushes, or create duplicate dishes when orders change, a KDS provides real-time color-coded priority alerts and instant bump/ready status updates back to servers.',
      'For single-counter cafes with low ticket volume, paper printers may remain sufficient. However, for busy multi-station or multi-outlet restaurants in Dhaka, Chittagong, and Sylhet, replacing paper KOT with a connected KDS eliminates confusion, trims ticket times, and preserves complete order audit logs.',
      'Total implementation cost depends on outlet count, kitchen station screens required, local-network failover hardware, and whether recipe costing and NBR-compliant VAT billing are unified inside the same ZAB POS suite.',
    ],
    takeaways: [
      'Live station routing eliminates lost or duplicated paper kitchen tickets.',
      'Color-coded prep timers give floor managers immediate bottleneck visibility.',
      'Offline-resilient POS sync keeps kitchens moving even when internet drops.',
    ],
  },
  {
    date: 'Oct 29, 2026',
    author: 'Meskat Ahmed',
    readTime: '4 min read',
    relatedProduct: 'ZAB Salesforce',
    title: 'Field Force Automation for a Bangladesh Distributor: An Illustrative ZAB Salesforce Scenario',
    excerpt:
      'A practical walkthrough showing how ZAB Salesforce streamlines routes, secondary orders, and reporting for distribution businesses.',
    image: ORIGINAL_ASSETS.blogFieldForce,
    body: [
      'A distributor managing dozens of field sales officers often relies on phone calls, handwritten order memos, and late-evening chat summaries—leaving management blind to territory coverage and stock gaps until after the business day ends.',
      'With ZAB Salesforce, each representative begins the morning with an assigned route plan and live SKU availability on their mobile device. GPS-verified check-ins confirm outlet visits accurately without manual attendance sheets.',
      'Secondary sales orders, trade offers, payment collections, and shelf photographs sync directly back to the central ERP warehouse queue—cutting dispatch delays and giving area managers instant target-versus-achievement visibility.',
    ],
    takeaways: [
      'GPS route logs replace end-of-day phone and paper reporting.',
      'Instant secondary order sync accelerates depot dispatch and reduces errors.',
      'Trade promo visibility ensures consistent pricing across every territory.',
    ],
  },
  {
    date: 'Oct 07, 2026',
    author: 'MD. Rakibul Hasan',
    readTime: '4 min read',
    relatedProduct: 'ZAB POS',
    title: 'How ZAB POS Eliminated Lost Kitchen Orders | Restaurant Case Study',
    excerpt:
      'Lost paper tickets, crowded counters, and manual VAT math — how a multi-outlet restaurant chain solved all three with ZAB POS.',
    image: ORIGINAL_ASSETS.blogZabPos,
    body: [
      'Industry: Food & Beverage — Multi-Outlet Restaurant Chain in Bangladesh. Running a standalone quick-service counter is manageable with basic billing tools, but scaling multiple busy outlets simultaneously brings lost tickets, crowded counters, and manual VAT reconciliation.',
      'Before deploying ZAB POS with integrated Kitchen Display System (KDS), peak-hour dine-in and delivery orders frequently collided on thermal printers—creating delays, dish remakes, and evening cash-closing discrepancies.',
      'After unifying checkout, table management, recipe-linked stock deduction, offline billing continuity, and automated VAT calculation inside ZAB POS, outlet managers gained real-time visibility from one central dashboard with dramatically faster service turnaround.',
    ],
    takeaways: [
      'Unified dine-in, takeaway, and delivery order routing from one screen.',
      'Automated recipe inventory deduction highlights wastage immediately.',
      'Built-in NBR VAT reporting cuts manual day-end accounting hours.',
    ],
  },
];

export const PRIVACY_CONTENT = [
  'Orange Solutions Ltd. respects your privacy and is committed to protecting the personal and business information you share when interacting with our software products, consultation forms, and support desk.',
  'When you submit an inquiry or request a live demonstration, we collect only the information needed to respond to your request: your name, organization, business email, phone number, product/service interest, and project scope notes.',
  'Guided by our ISO 27001 Information Security Management System (ISMS), access to submitted client information is strictly role-restricted and safeguarded against unauthorized disclosure, modification, or loss.',
  'We do not sell or rent contact details to third-party advertisers. Information is used exclusively to schedule product walkthroughs, prepare implementation proposals, deliver contracted technical support, or satisfy statutory obligations.',
  'You may request review, correction, or deletion of your submitted inquiry details at any time by contacting our Dhaka office team.',
];

export const CAREER_CONTENT = {
  intro:
    'Orange Solutions Ltd. fosters a collaborative engineering culture offering practical enterprise ERP training, real-world architecture mentorship, and long-term career growth across software engineering, QA, and business development.',
  roles: [
    {
      title: 'Sales & Marketing Intern',
      department: 'Growth & Business Development',
      location: 'Mirpur, Dhaka (On-Site)',
      description:
        'Hands-on internship providing direct exposure to enterprise ERP sales, client discovery meetings, and proposal development—with completion certification and performance-based full-time opportunities.',
      responsibilities: [
        'Identify new B2B leads through research, outreach, and market visits.',
        'Maintain daily client pipeline records and structured follow-ups.',
        'Join software demo sessions to present ZAB solutions alongside consultants.',
        'Prepare business proposals and tailored presentation decks.',
      ],
    },
    {
      title: 'Junior Software QA Engineer',
      department: 'Quality Assurance & Release Engineering',
      location: 'Mirpur, Dhaka (On-Site)',
      description:
        'Partner with our ERP, mobile, and compliance teams to test multi-module business workflows, NBR Mushak edge cases, and high-reliability POS offline sync.',
      responsibilities: [
        'Author clear test plans covering finance, inventory, HR, and VAT scenarios.',
        'Execute regression, API, and mobile usability validation.',
        'Document reproducible defects clearly for core engineering sprints.',
      ],
    },
    {
      title: 'ERP Software Engineer (Full-Stack)',
      department: 'Core Platform Engineering',
      location: 'Mirpur, Dhaka (Hybrid / On-Site)',
      description:
        'Design and optimize scalable enterprise web modules serving 850+ businesses across manufacturing, brokerage, retail, and healthcare verticals.',
      responsibilities: [
        'Build high-accuracy transactional screens and reporting pipelines.',
        'Integrate hardware devices (biometric, weighbridge IoT) and bank/exchange APIs.',
        'Contribute to code reviews under ISO 9001:2015 quality standards.',
      ],
    },
  ],
};

export const INTEGRATION_NODES = [
  { label: 'NBR Mushak', sub: 'Automated VAT' },
  { label: 'DSE / CSE & CDBL', sub: 'Trade Settlement' },
  { label: 'Biometric Devices', sub: 'Shift Attendance' },
  { label: 'Weighbridge & IoT', sub: 'Plant Telemetry' },
  { label: 'Bank Channels', sub: 'Payment & Recon' },
  { label: 'iOS & Android Apps', sub: 'Field & BMS' },
];

export const FAQS = [
  {
    question: 'What is ERP software and how does it help businesses in Bangladesh?',
    answer:
      'ERP (Enterprise Resource Planning) software integrates core business processes — finance, HR, inventory, procurement, and sales — into one centralized system. It helps Bangladeshi businesses cut manual work, improve reporting, and make faster data-driven decisions.',
  },
  {
    question: 'How much does ERP software cost in Bangladesh?',
    answer:
      'Pricing depends on selected modules, customization, user count, and deployment model. Orange Solutions offers ZAB Lite for growing SMEs and full enterprise-grade ZAB ERP for conglomerates. Contact us for a tailored quote.',
  },
  {
    question: 'What is the difference between ZAB ERP and ZAB Lite?',
    answer:
      'ZAB ERP is our full enterprise-grade ERP suite built for multi-entity operations and complex manufacturing, while ZAB Lite is a streamlined, affordable cloud-based edition for small and growing businesses.',
  },
  {
    question: 'Do you provide NBR-compliant VAT and accounting software?',
    answer:
      'Yes. ZAB VAT is NBR-approved and automates Mushak 4.3, 6.1, 6.2, 6.2.1, 6.3, and monthly Mushak 9.1 return preparation directly from operational records.',
  },
  {
    question: 'Do you offer cloud or on-premise ERP deployment?',
    answer:
      'Yes. Both cloud-hosted and on-premise deployments are supported (as well as hybrid models), giving you flexibility based on security policy, connectivity, and budget.',
  },
  {
    question: 'Is ZAB Brokerage officially enlisted with DSE and CSE?',
    answer:
      'Yes. ZAB Brokerage is enlisted with both the Dhaka Stock Exchange (DSE) and Chittagong Stock Exchange (CSE) for brokerage back-office settlement and compliance.',
  },
  {
    question: 'Do you provide ERP training and support after implementation?',
    answer:
      'Yes. Every implementation includes structured onboarding, role-based team training, data migration guidance, and ongoing post-go-live support.',
  },
];
