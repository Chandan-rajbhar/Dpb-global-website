export const PROJECT_CATEGORIES = [
  'Consulting / Advisory',
  'Procurement',
  'Services',
  'Works',
];

export const CARIBBEAN_LOCATIONS = [
  'Regional (Caribbean)',
  'Barbados',
  'Jamaica',
  'Trinidad & Tobago',
  'United States Virgin Islands',
  'Saint Lucia',
  'Grenada',
  'Guyana',
  'Belize',
  'Antigua & Barbuda',
  'Dominica',
  'St. Vincent & the Grenadines',
  'Bahamas',
  'Remote',
];

export const INITIAL_PROJECTS = [
  {
    id: 'proj-live-1',
    reference_number: 'USVI-DPP-MCH-2026',
    title: 'Medical Supplies for the Div. of MCH Clinic – STT',
    organization: 'Department of Property and Procurement',
    location: 'United States Virgin Islands',
    is_remote: false,
    category: 'Procurement',
    published_date: '2026-12-24',
    deadline: '2027-01-22',
    status: 'open',
    is_premium_only: true,
    short_description:
      'Procurement of clinical and medical supplies for the Division of Maternal and Child Health (MCH) Clinic in St. Thomas.',
    full_description:
      'Listed on Project Calls: The Department of Property and Procurement invites qualified vendors to submit bids for medical supplies supporting the Division of MCH Clinic – STT. (Additional specification fields below are illustrative demo details.)',
    scope_of_work: [
      'Supply and deliver approved medical and maternal-child clinical consumables.',
      'Ensure compliance with USVI Department of Health quality and packaging standards.',
      'Provide itemized delivery schedules to the St. Thomas clinic.',
    ],
    eligibility_requirements: [
      'Valid vendor registration and business license.',
      'Compliance with local procurement and tax clearance rules.',
    ],
    submission_instructions:
      'Submit sealed or electronic bid packages through the Department of Property and Procurement vendor portal.',
    source_url: 'https://dpp.vi.gov/',
  },
  {
    id: 'proj-live-2',
    reference_number: 'BADMC-ME-2026',
    title: 'Monitoring and Evaluation Specialist (Part-Time)',
    organization: 'Barbados Agricultural Development and Marketing Corporation',
    location: 'Barbados',
    is_remote: false,
    category: 'Consulting / Advisory',
    published_date: '2026-12-24',
    deadline: '2027-01-19',
    status: 'open',
    is_premium_only: true,
    short_description:
      'Part-time consulting engagement to lead Monitoring and Evaluation frameworks for agricultural development and marketing initiatives in Barbados.',
    full_description:
      'Listed on Project Calls: The Barbados Agricultural Development and Marketing Corporation (BADMC) seeks a part-time Monitoring and Evaluation Specialist to track programme outcomes and performance indicators. (Additional specification fields below are illustrative demo details.)',
    scope_of_work: [
      'Design and maintain M&E indicators across agricultural support programmes.',
      'Compile quarterly progress and impact evaluation reports.',
      'Advise programme leads on data collection and results-based reporting.',
    ],
    eligibility_requirements: [
      'Degree in Agricultural Economics, Statistics, Development Studies, or related field.',
      'Demonstrated M&E consulting experience in the Caribbean.',
    ],
    submission_instructions:
      'Submit CV and cover letter per BADMC procurement instructions.',
    source_url: 'https://www.badmc.org/',
  },
  {
    id: 'proj-live-3',
    reference_number: 'MHW-QEH-2026',
    title: 'Construction of a new parking area at the Queen Elizabeth Hospital in Barbados',
    organization: 'Ministry of Health and Wellness',
    location: 'Barbados',
    is_remote: false,
    category: 'Works',
    published_date: '2026-12-24',
    deadline: '2027-02-04',
    status: 'open',
    is_premium_only: true,
    short_description:
      'Civil works tender for the construction and surfacing of a new parking area at the Queen Elizabeth Hospital in Barbados.',
    full_description:
      'Listed on Project Calls: The Ministry of Health and Wellness invites experienced civil works contractors to tender for the construction of a new parking facility at the Queen Elizabeth Hospital. (Additional specification fields below are illustrative demo details.)',
    scope_of_work: [
      'Site preparation, grading, drainage, and asphalt/concrete paving.',
      'Installation of lighting, signage, and pedestrian safety markings.',
      'Traffic management and hospital access coordination during construction.',
    ],
    eligibility_requirements: [
      'Proven civil engineering and paving track record on institutional sites.',
      'Valid national contractor registration and insurance coverage.',
    ],
    submission_instructions:
      'Follow the Ministry of Health and Wellness tender submission instructions in the official bid package.',
    source_url: 'https://www.gov.bb/',
  },
  {
    id: 'proj-1',
    reference_number: 'CDB-TA-2026-041',
    title: 'Climate-Resilient Coastal Infrastructure Advisory Services',
    organization: 'Caribbean Development Bank (CDB)',
    location: 'Barbados',
    is_remote: false,
    category: 'Consulting / Advisory',
    published_date: '2026-12-18',
    deadline: '2027-01-28',
    status: 'open',
    is_premium_only: true,
    short_description:
      'Seeking a lead coastal engineering & climate adaptation consultancy to assess shoreline vulnerability and prepare preliminary designs across priority sites.',
    full_description:
      'Demo Listing (Illustrative): The Caribbean Development Bank invites expressions of interest from qualified consulting firms and senior independent specialists to conduct coastal vulnerability assessments, hydrological modelling, and climate-resilient design recommendations for municipal sea-defense upgrades.',
    scope_of_work: [
      'Conduct baseline coastal erosion and storm-surge risk assessments.',
      'Develop climate-resilient engineering options with cost-benefit analysis.',
      'Facilitate stakeholder consultations with national planning agencies.',
      'Deliver final feasibility report and tender-ready technical specifications.',
    ],
    eligibility_requirements: [
      'Minimum 8 years of regional coastal engineering or climate adaptation experience.',
      'Proven track record with multilateral development bank procurement guidelines.',
      'Registered consultancy or consortium operating within CDB member countries.',
    ],
    submission_instructions:
      'Submit Expressions of Interest (PDF, max 15 pages) via the CDB e-Procurement Portal referencing CDB-TA-2026-041 prior to 16:00 AST.',
    source_url: 'https://www.caribank.org/work-with-us/procurement',
  },
  {
    id: 'proj-2',
    reference_number: 'OECS-EDU-2026-112',
    title: 'Digital Curriculum Modernization & LMS Implementation Specialist',
    organization: 'OECS Commission',
    location: 'Saint Lucia',
    is_remote: true,
    category: 'Consulting / Advisory',
    published_date: '2026-12-16',
    deadline: '2027-01-20',
    status: 'open',
    is_premium_only: true,
    short_description:
      'Individual consultant required to guide digital curriculum alignment and Learning Management System rollout across six Eastern Caribbean member states.',
    full_description:
      'Demo Listing (Illustrative): The OECS Education Development Management Unit seeks an experienced EdTech and Curriculum Specialist to support ministries of education in standardizing digital learning modules and teacher readiness frameworks.',
    scope_of_work: [
      'Audit existing digital learning assets across participating member states.',
      'Design an interoperable LMS governance and content tagging framework.',
      'Deliver virtual training workshops for 120+ curriculum officers.',
    ],
    eligibility_requirements: [
      'Advanced degree in Educational Technology, Curriculum Design, or related field.',
      'At least 5 years of experience in Caribbean education systems.',
      'Fluency in English; working knowledge of French/Creole is an asset.',
    ],
    submission_instructions:
      'Email technical proposal, CV, and financial quote in USD to procurement@oecs.int with subject line OECS-EDU-2026-112.',
    source_url: 'https://oecs.int/en/work-with-us/procurement',
  },
  {
    id: 'proj-3',
    reference_number: 'GOJ-MOH-2026-089',
    title: 'Supply & Installation of Solar-Powered Cold Chain Equipment',
    organization: 'Ministry of Health & Wellness Jamaica',
    location: 'Jamaica',
    is_remote: false,
    category: 'Procurement',
    published_date: '2026-12-15',
    deadline: '2027-02-05',
    status: 'open',
    is_premium_only: true,
    short_description:
      'Procurement, delivery, and commissioning of WHO PQS-certified solar direct-drive vaccine refrigerators for 24 rural health centres.',
    full_description:
      'Demo Listing (Illustrative): The Ministry invites sealed bids from eligible suppliers for the supply, installation, commissioning, and 24-month preventative maintenance of solar-powered cold chain units across regional health authorities.',
    scope_of_work: [
      'Supply 24 solar direct-drive vaccine refrigerators with remote temperature monitoring.',
      'Complete site installation, roof mounting, and electrical commissioning.',
      'Provide on-site operator training and 2-year warranty support.',
    ],
    eligibility_requirements: [
      'Valid Tax Compliance Certificate (TCC) and Public Procurement Commission registration.',
      'Equipment must meet WHO PQS standards.',
      'Minimum 3 similar regional installations completed within the last 5 years.',
    ],
    submission_instructions:
      'Bids must be uploaded electronically via the GOJEP portal before 14:00 EST on the closing date.',
    source_url: 'https://www.gojep.gov.jm/',
  },
  {
    id: 'proj-4',
    reference_number: 'CARICOM-IT-2026-019',
    title: 'Regional Trade Statistics Portal Redesign & API Integration',
    organization: 'CARICOM Secretariat',
    location: 'Guyana',
    is_remote: true,
    category: 'Services',
    published_date: '2026-12-12',
    deadline: '2027-01-15',
    status: 'closing_soon',
    is_premium_only: false,
    short_description:
      'Web development and data visualization agency needed to modernize the regional merchandise trade portal with automated SDMX data feeds.',
    full_description:
      'Demo Listing (Illustrative): The CARICOM Secretariat seeks a qualified software engineering firm or senior full-stack consultancy to redesign its Regional Trade Statistics Portal, improving public data accessibility, API performance, and interactive charting.',
    scope_of_work: [
      'Conduct UX discovery with regional statistical offices.',
      'Build responsive React/Node or Python data visualization portal.',
      'Integrate automated SDMX-JSON data pipelines and export tools.',
    ],
    eligibility_requirements: [
      'Demonstrated portfolio of public sector data portals or statistical dashboards.',
      'Experience with SDMX or open data standards.',
    ],
    submission_instructions:
      'Submit combined technical and financial proposal via the CARICOM Procurement Portal.',
    source_url: 'https://caricom.org/procurement/',
  },
  {
    id: 'proj-5',
    reference_number: 'TT-WASA-2026-204',
    title: 'Rehabilitation of Municipal Water Distribution Mains — Phase II',
    organization: 'Water and Sewerage Authority (WASA)',
    location: 'Trinidad & Tobago',
    is_remote: false,
    category: 'Works',
    published_date: '2026-12-10',
    deadline: '2027-02-14',
    status: 'open',
    is_premium_only: true,
    short_description:
      'Civil works contract for trenching, replacement of 14 km of aging ductile iron pipelines, and road surface restoration.',
    full_description:
      'Demo Listing (Illustrative): WASA invites experienced civil engineering contractors to bid on Phase II of the municipal water network rehabilitation programme aimed at reducing non-revenue water losses.',
    scope_of_work: [
      'Excavation and installation of 14 km of HDPE and ductile iron mains.',
      'Pressure testing, disinfection, and service lateral reconnections.',
      'Full asphaltic road reinstatement and traffic management.',
    ],
    eligibility_requirements: [
      'Valid Certificate of Environmental Clearance compliance.',
      'Minimum average annual construction turnover of USD 3.5M over the past 3 years.',
    ],
    submission_instructions:
      'Tender documents may be collected upon registration at the WASA Procurement Office.',
    source_url: 'https://www.wasa.gov.tt/',
  },
  {
    id: 'proj-6',
    reference_number: 'GRE-AGRI-2026-077',
    title: 'Value Chain & Export Readiness Assessment for Spice Producers',
    organization: 'Ministry of Agriculture & Lands',
    location: 'Grenada',
    is_remote: true,
    category: 'Consulting / Advisory',
    published_date: '2026-12-08',
    deadline: '2027-01-12',
    status: 'closing_soon',
    is_premium_only: false,
    short_description:
      'Short-term agribusiness consultancy to evaluate post-harvest handling, organic certification pathways, and EU/North American market entry.',
    full_description:
      'Demo Listing (Illustrative): The Ministry seeks an agribusiness and trade specialist to conduct a rapid value-chain diagnostic for nutmeg, mace, and cinnamon cooperatives.',
    scope_of_work: [
      'Interview 15+ local producer cooperatives and processors.',
      'Map regulatory and phytosanitary requirements for target export markets.',
      'Deliver an actionable 3-year export readiness roadmap.',
    ],
    eligibility_requirements: [
      'Masters in Agribusiness, Agricultural Economics, or International Trade.',
      'Prior work with Caribbean agricultural cooperatives.',
    ],
    submission_instructions:
      'Send CV and 3-page methodology note to agriculture.procurement@gov.gd.',
    source_url: 'https://www.gov.gd/',
  },
  {
    id: 'proj-7',
    reference_number: 'BLZ-TOUR-2026-053',
    title: 'Sustainable Eco-Tourism Marketing & Brand Strategy',
    organization: 'Belize Tourism Board',
    location: 'Belize',
    is_remote: true,
    category: 'Services',
    published_date: '2026-12-04',
    deadline: '2027-01-30',
    status: 'open',
    is_premium_only: true,
    short_description:
      'Creative and strategic agency sought to develop a multi-market digital campaign highlighting community-based conservation tourism.',
    full_description:
      'Demo Listing (Illustrative): The Belize Tourism Board is commissioning a 12-month sustainable tourism brand strategy and digital asset toolkit targeting eco-conscious travelers.',
    scope_of_work: [
      'Develop brand messaging architecture and creative campaign concepts.',
      'Produce digital video and editorial storyboards.',
      'Provide KPI measurement framework for seasonal bookings.',
    ],
    eligibility_requirements: [
      'Proven experience in destination marketing or sustainable hospitality.',
      'Sample portfolio of at least 3 comparable regional campaigns.',
    ],
    submission_instructions:
      'Upload proposals to the BTB Vendor Portal before 17:00 CST.',
    source_url: 'https://www.belizetourismboard.org/',
  },
  {
    id: 'proj-8',
    reference_number: 'REG-UNDP-2026-031',
    title: 'Blue Economy Grant Facility — Monitoring & Evaluation Consultant',
    organization: 'UNDP Multi-Country Office (Barbados & Eastern Caribbean)',
    location: 'Regional (Caribbean)',
    is_remote: true,
    category: 'Consulting / Advisory',
    published_date: '2026-12-01',
    deadline: '2027-01-18',
    status: 'open',
    is_premium_only: true,
    short_description:
      'Independent M&E specialist to design impact indicators and conduct mid-term reviews for 12 community-led marine conservation grants.',
    full_description:
      'Demo Listing (Illustrative): UNDP seeks an experienced Monitoring & Evaluation consultant to establish a results-based management framework across blue economy MSMEs and fisherfolk associations.',
    scope_of_work: [
      'Develop M&E data collection instruments and gender-disaggregated indicators.',
      'Conduct virtual and on-site mid-term verification visits.',
      'Compile synthesis report for donor steering committee.',
    ],
    eligibility_requirements: [
      '7+ years of M&E experience in UN, GEF, or donor-funded environmental programmes.',
      'Strong quantitative and qualitative analysis skills.',
    ],
    submission_instructions:
      'Apply via UNDP Quantum Procurement Portal under reference REG-UNDP-2026-031.',
    source_url: 'https://procurement-notices.undp.org/',
  },
];

export const INITIAL_TESTIMONIALS = [
  {
    id: 'test-1',
    quote:
      'I consult the Project Calls website for a concise collection of available projects to consider. No week is complete without reviewing its content as part of my preparation.',
    author_name: 'Dr. Lyndell St. Ville',
    designation: 'Owner/Chief Technology Officer, Datashore',
    is_active: true,
  },
  {
    id: 'test-2',
    quote:
      'Project Calls isn’t just a listings site—it’s a growth engine. By centralizing opportunities and delivering them directly to me, it has helped me expand my reach. It’s a game-changer for independent professionals in the Caribbean market.',
    author_name: 'D. Phillips',
    designation: 'Independent Consultant',
    is_active: true,
  },
  {
    id: 'test-3',
    quote:
      'Projectcalls.com is an invaluable resource that centralizes all tender opportunities in one place, saving consultants hours of searching across multiple government sites. It has been a game-changer for my consulting work, directly contributing to winning a major project by giving me easy, timely access to critical bid information.',
    author_name: 'Ms. Lisa Callender',
    designation:
      'EMBA, MA(Industrial Design), BSc. (Industrial Engineering), Founder- ProTradeConsult & Independent Technical Assistance Contractor',
    is_active: true,
  },
];

export const INITIAL_ARTICLES = [
  {
    id: 'art-1',
    slug: 'winning-caribbean-consultancy-tenders',
    title: '5 Common Pitfalls to Avoid When Submitting Caribbean Consultancy Tenders',
    category: 'Tender Tips',
    excerpt:
      'From missed compliance certificates to generic methodologies, learn how regional consultants can sharpen their proposals and stand out to evaluation committees.',
    content: `Winning public-sector and donor-funded consulting contracts in the Caribbean requires more than technical expertise. Evaluation committees regularly disqualify strong firms over avoidable administrative or structural mistakes.

1. Overlooking Mandatory Compliance Documents
Always verify tax compliance, business registration, and conflict-of-interest declarations first. Missing a single signed form often leads to immediate non-responsiveness before your technical score is even calculated.

2. Submitting Generic Methodologies
Evaluation panels look for contextual understanding of Caribbean institutions, local stakeholder dynamics, and realistic field timelines. Tailor your workplan explicitly to the Terms of Reference (ToR).

3. Underestimating Team CV Formatting
Many multilateral agencies (such as CDB, IDB, and UNDP) score CVs strictly against stated criteria. Highlight years of relevant regional experience clearly at the top of each bio.

4. Weak Financial Breakdown
Ensure your reimbursable expenses, daily professional fees, and applicable withholding taxes are transparent and reconciled with your technical level-of-effort table.

5. Waiting Until Submission Day
Portal uploads frequently slow down in the final hour before a deadline. Aim to upload your complete PDF package at least 24 hours ahead of the closing time.`,
    author: 'Project Calls Editorial',
    is_featured: true,
    published_date: '2026-12-14',
    read_time: '5 min read',
  },
  {
    id: 'art-2',
    slug: 'caribbean-climate-finance-opportunities-2027',
    title: 'How Climate Finance Is Expanding Consulting Opportunities Across CARICOM',
    category: 'News & Developments',
    excerpt:
      'Multilateral climate funds and regional resilience programmes are driving unprecedented demand for local engineering, environmental, and M&E specialists.',
    content: `Across the Caribbean, climate resilience has moved from policy dialogue to funded capital execution. With new allocations from regional development banks and international climate facilities, demand for qualified local and diaspora specialists is growing rapidly.

Key growth areas include:
- Coastal protection and nature-based shoreline engineering
- Renewable energy microgrids and cold-chain procurement
- Environmental and Social Impact Assessments (ESIA)
- Monitoring, Evaluation, and Learning (MEL) frameworks

Independent consultants who position themselves with clear compliance readiness and regional track records are best placed to capture these multi-year advisory engagements.`,
    author: 'Project Calls Editorial',
    is_featured: false,
    published_date: '2026-12-09',
    read_time: '4 min read',
  },
  {
    id: 'art-3',
    slug: 'why-centralized-project-tracking-matters',
    title: 'Why Centralized Opportunity Tracking Gives Small Firms an Unfair Advantage',
    category: 'Articles',
    excerpt:
      'Large international consultancies have dedicated business development teams. Here is how independent Caribbean professionals level the playing field.',
    content: `Independent consultants and boutique firms often spend 5 to 8 hours every week manually checking government gazettes, UN portals, and regional bank websites—time that could be spent delivering billable client work.

By centralizing opportunities and receiving curated Monday and Thursday alerts, small firms can:
- Spot relevant RFPs days or weeks earlier
- Decide quickly whether to bid solo or form a joint venture
- Focus energy on writing winning proposals rather than hunting for links.`,
    author: 'Project Calls Editorial',
    is_featured: false,
    published_date: '2026-12-02',
    read_time: '4 min read',
  },
];

export const INITIAL_FAQS = [
  {
    category: 'Getting Started & Registration',
    question: 'How do I create a Project Calls account?',
    answer:
      'Click "Get Started" in the navigation bar, enter your full name, optional company name, and email address, and choose a password. You will immediately receive access to our Basic (Free) plan.',
  },
  {
    category: 'Subscription Plans',
    question: 'What is the difference between the Basic and Premium packages?',
    answer:
      'The Basic (Free) plan gives you high-level awareness of regional opportunities, limited project details, email notifications, tender submission resources, and our newsletter. The Premium plan ($20/month or $199/year) unlocks full, unrestricted access to every project listing, complete scope details, eligibility criteria, and direct submission links.',
  },
  {
    category: 'Subscription Plans',
    question: 'How much do I save with the Premium Yearly plan?',
    answer:
      'Choosing the Premium Yearly plan at $199/year saves you approximately 25% compared to paying $20/month over 12 months.',
  },
  {
    category: 'Upgrades & Payments',
    question: 'How do I upgrade or manage my subscription?',
    answer:
      'Log into your account dashboard, open the "My Subscription" tab, select your preferred Premium plan (Monthly or Yearly), and complete secure checkout via PayPal. You can also cancel or manage your renewal directly from your dashboard.',
  },
  {
    category: 'Upgrades & Payments',
    question: 'What should I do if a PayPal payment fails or is interrupted?',
    answer:
      'If your PayPal checkout is interrupted, log back into your dashboard, visit the "My Subscription" tab, and click "Finish payment" or re-select your plan to complete the transaction securely.',
  },
  {
    category: 'Project Access & Notifications',
    question: 'How often are new project opportunities sent via email?',
    answer:
      'Curated project opportunity updates are typically dispatched twice a week (Mondays and Thursdays) to subscribers who have email alerts enabled in their preferences.',
  },
  {
    category: 'Project Access & Notifications',
    question: 'What types of projects are listed on Project Calls?',
    answer:
      'We track public-sector, government, regional institutional, and donor-funded opportunities across the Caribbean in four main categories: Consulting / Advisory, Procurement, Services, and Works.',
  },
  {
    category: 'Resources & Support',
    question: 'Does Project Calls provide tender submission guidance?',
    answer:
      'Yes! Both Basic and Premium members have access to our Tender Resources library and editorial articles covering proposal structure, compliance checklists, and regional procurement best practices.',
  },
];

export const TENDER_RESOURCES = [
  {
    id: 'res-1',
    title: 'Caribbean Tender Compliance Checklist',
    description:
      'A pre-submission verification guide covering tax clearance, business registration, declarations, and formatting rules.',
    tag: 'Checklist',
  },
  {
    id: 'res-2',
    title: 'Technical Proposal Structure Template',
    description:
      'Recommended section breakdown: Executive Summary, Understanding of ToR, Methodology, Workplan, and Team Matrix.',
    tag: 'Template Guide',
  },
  {
    id: 'res-3',
    title: 'Consortium & Joint Venture Agreement Basics',
    description:
      'Key considerations when teaming up with complementary Caribbean specialists to meet multilateral eligibility thresholds.',
    tag: 'Strategy',
  },
  {
    id: 'res-4',
    title: 'Pricing Consulting Days & Reimbursables',
    description:
      'How to structure transparent daily rates, travel allowances, and applicable regional taxes in financial proposals.',
    tag: 'Financials',
  },
];
