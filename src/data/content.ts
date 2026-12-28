import {
  CalcPreset,
  FaqItem,
  MetricItem,
  NewsItem,
  PartnerItem,
  ProductCardItem,
} from '../types';

export const BRAND_ASSETS = {
  logoHeader: 'https://drive.google.com/thumbnail?id=1pB2MGx-ZD0twwr9_Vu5RSHHsu8sFODgX&sz=w600',
  logoFooter: 'https://drive.google.com/thumbnail?id=1ttsjcywhaqtSFgZj3BxS34MHMe0yx-xv&sz=w1000',
  heroPoster: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/5e018553-cb8a-420a-819f-fcdfa08e5df0.jpg',
  heroVideo1080: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e02bb27f-80d8-445f-a03e-1b609dac4261.mp4',
  heroVideo720: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e8eb434f-d097-4b1b-b9e6-c8b46fa43040.mp4',
  aboutImage: 'https://drive.google.com/thumbnail?id=1oi78M1Hr1O1lyFo_44EY9YeO_cKsF88h&sz=w1000',
};

export const CONTACT_INFO = {
  waNumber: '6283851961762',
  waDisplay: '+62 838-5196-1762',
  email: 'enercyle@gmail.com',
  instagramHandle: '@enercyle.id',
  instagramUrl: 'https://www.instagram.com/enercyle.id',
  websiteUrl: 'https://enercyle.web.id',
  websiteDisplay: 'enercyle.web.id',
  officeName: 'Enercyle Office',
  addressLines: [
    '1st Floor, Pilot Plant Building, Faculty of Agricultural Technology (FATETA)',
    'Universitas Andalas, Limau Manis Campus',
    'Pauh District, Padang, West Sumatra 25163 Indonesia',
  ],
};

export const PARTNERS: PartnerItem[] = [
  {
    name: 'Pertamina',
    logo: 'https://drive.google.com/thumbnail?id=1Y2Psqo2WNtl8mzL4Zr5a2VzOKDEkuCbI&sz=w400',
  },
  {
    name: 'Partner Ecosystem',
    logo: 'https://drive.google.com/thumbnail?id=1mfigJz5z-TFMLkqEjQTzQsbg1qQfIUFY&sz=w400',
  },
  {
    name: 'Founders Arena',
    logo: 'https://drive.google.com/thumbnail?id=1YRl0LUQA2J-5SXoD-3ZE8a44DbNT0GqR&sz=w400',
  },
  {
    name: 'SRE UNAND',
    logo: 'https://drive.google.com/thumbnail?id=1QWw7vjor1JsJ9SbmlchrCClfZs4TGXGb&sz=w400',
  },
  {
    name: 'Pertamuda',
    logo: 'https://drive.google.com/thumbnail?id=1YWXIn19mxmg6XzM1R8oxm04jeoDWvVQ_&sz=w400',
  },
  {
    name: 'Ecosystem Partner',
    logo: 'https://drive.google.com/thumbnail?id=1q9nV0YQJz-vqbR3BMBgq5tm_-LTi_Sds&sz=w400',
  },
  {
    name: 'TIP Unand',
    logo: 'https://drive.google.com/thumbnail?id=1oshzV_-yopLuIYMevWZ5vZ-JQXEfpczB&sz=w400',
  },
  {
    name: 'SFI',
    logo: 'https://drive.google.com/thumbnail?id=1AgUGvADoPjhFKhthWq4IP-auMVlGlZWi&sz=w400',
  },
  {
    name: 'SK Innovation',
    logo: 'https://drive.google.com/thumbnail?id=1LyCWZe7TuXoyyHQ5KKL2nQmLKwbnqygG&sz=w400',
  },
  {
    name: 'MajuOn',
    logo: 'https://drive.google.com/thumbnail?id=1yDIKboEu9E0HtpBa-69MuqDpweOdVxlj&sz=w400',
  },
  {
    name: 'PATPI',
    logo: 'https://drive.google.com/thumbnail?id=1YCM9mic_uZeld7g-V8AwExu9l3zPtM3X&sz=w400',
  },
  {
    name: 'HIPMI UNAND',
    logo: 'https://drive.google.com/thumbnail?id=1qGkcqYbiS2JiIk_z8kqCV5gc_ChxLd4h&sz=w400',
  },
];

export const METRICS: MetricItem[] = [
  { id: 'funding', prefix: 'IDR ', target: 3, suffix: 'M+', label: 'Grant Funding' },
  { id: 'competitions', target: 3, suffix: '+', label: 'Competitions Won' },
  { id: 'students', target: 50, suffix: '+', label: 'Students Educated' },
  { id: 'trl', prefix: 'TRL ', target: 3, suffix: '', label: 'Tech Readiness' },
  { id: 'calorie', target: 5000, format: 'comma', suffix: '+', label: 'kcal/kg Calorie' },
  { id: 'waste', target: 2, suffix: '+ kg', label: 'Waste Processed' },
];

export const PRODUCT_CARDS: ProductCardItem[] = [
  {
    id: 'solutions',
    titleLines: ['Enercyle', 'Solutions'],
    description:
      'Business consulting, energy transition, feasibility studies, and sustainable industrial solutions.',
    stats: [
      { value: 'End-to-End', label: 'feasibility & energy transition strategy' },
      { value: 'B2B', label: 'tailored industrial decarbonization' },
    ],
    image: 'https://drive.google.com/thumbnail?id=10UejiQwUhOnQ9BdKnrkAmqYF9h0I6vct&sz=w1000',
    alt: 'Enercyle Solutions',
    gradientClass:
      'bg-[radial-gradient(circle_at_88%_12%,#165B43_0%,#0B3B2B_72%,#07261C_100%)]',
    fallbackBg: 'from-[#165B43] to-[#0B3B2B]',
  },
  {
    id: 'production',
    titleLines: ['Enercyle', 'Production'],
    description:
      'Transforming agricultural and agro-industrial waste into biocoal, Coffriendly, and value-added products.',
    stats: [
      { value: '5,566', label: 'kcal/kg high-calorie biocoal output' },
      { value: '2 Products', label: 'biocoal & Coffriendly salak seed coffee' },
    ],
    image: 'https://drive.google.com/thumbnail?id=1iz-xjWN3PEcdpIY1oQKexyK1vInCTclY&sz=w1000',
    alt: 'Enercyle Production',
    gradientClass:
      'bg-[linear-gradient(145deg,#0B3B2B_0%,#165B43_52%,#10B981_100%)]',
    fallbackBg: 'from-[#165B43] to-[#10B981]',
  },
  {
    id: 'innovations',
    titleLines: ['Enercyle', 'Innovations'],
    description:
      'Research, technology development, prototype engineering, and intellectual property commercialization.',
    stats: [
      { value: 'TRL 3→7', label: 'pilot roadmap & R&D scaling' },
      { value: 'IP-Backed', label: 'prototype & patent engineering' },
    ],
    image: 'https://drive.google.com/thumbnail?id=1V5zb5Wa6yLh1u_REIL3YveEvho_AKK_O&sz=w1000',
    alt: 'Enercyle Innovations',
    gradientClass:
      'bg-[radial-gradient(circle_at_88%_12%,#165B43_0%,#07261C_100%)]',
    fallbackBg: 'from-[#0B3B2B] to-[#07261C]',
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'pertamuda-2026',
    badge: 'New Post',
    date: '2026',
    caption: 'Top 15 Pertamuda 2026',
    title: 'Enercyle Reaches Top 60 & Top 15 Energy Future Pertamuda 2026',
    excerpt:
      'Enercyle advanced to the Top 60 of Pertamuda Seed & Scale 2026 and reached the Top 15 in the Energy Future category.',
    details:
      'Enercyle earned national recognition at Pertamuda Seed & Scale 2026, advancing to the Top 60 overall and securing a Top 15 finalist position in the Energy Future category for its circular agro-waste biocoal innovation.',
    image: 'https://drive.google.com/thumbnail?id=1Ft2g3CydGkiZndgPWRXN4VSgC6hBsto3&sz=w800',
    alt: 'Pertamuda 2026',
  },
  {
    id: 'majuon-2026',
    badge: 'New Post',
    date: '2026–2027',
    caption: 'Top 15 MAJU:ON Hackathon',
    title: 'Top 15 MAJU:ON University Hackathon — Energy & Climate',
    excerpt:
      'Enercyle reaches Top 15 at the 2026–2027 MAJU:ON University Hackathon in the Energy & Climate Track.',
    details:
      'Representing Universitas Andalas in the 2026–2027 MAJU:ON University Hackathon, Enercyle reached the Top 15 in the Energy & Climate Track by demonstrating practical pathways to scale low-emission biocoal co-firing.',
    image: 'https://drive.google.com/thumbnail?id=18JksahnCoGzGtlJ71x2FGL9xqrOLKdXX&sz=w800',
    alt: 'MAJU:ON Hackathon',
  },
  {
    id: 'iatc-2024',
    badge: 'Achievement',
    date: 'October 21, 2024',
    caption: 'Bronze Medal IATC 2024',
    title: 'COFFRIENDLY TEAM Wins Bronze Medal at IATC 2024',
    excerpt:
      'An international innovation competition hosted by FTIP UNPAD & FTP UNAND, showcasing low-caffeine, high-antioxidant salak seed coffee.',
    details:
      'Competing at the international IATC 2024 innovation event hosted by FTIP UNPAD and FTP UNAND, the COFFRIENDLY team won the Bronze Medal for upcycling Pondoh salak seeds into a low-caffeine, high-antioxidant functional coffee.',
    image: 'https://drive.google.com/thumbnail?id=13yThQUwbF6V74WFZ9I96xXdH9y1a4A46&sz=w800',
    alt: 'IATC 2024 Bronze Medal',
  },
  {
    id: 'preneur-feast-2025',
    badge: 'Award',
    date: '2025',
    caption: '1st Place Preneur Feast',
    title: 'Enercyle Wins 1st Place at Preneur Feast 2025',
    excerpt:
      'Secured 1st Place at Preneur Feast 2025, organized by HIPMI PT UIN Imam Bonjol.',
    details:
      'Enercyle earned 1st Place at Preneur Feast 2025 organized by HIPMI PT UIN Imam Bonjol, validating the commercial viability and environmental impact of our dual waste valorisation business model.',
    image: 'https://drive.google.com/thumbnail?id=1MOmDztAaEPdhYUBW8BEpcZUFWaoPudHK&sz=w800',
    alt: 'Preneur Feast 2025',
  },
  {
    id: 'upi-yptk-2025',
    badge: 'Award',
    date: '2025',
    caption: '1st Place UPI YPTK BPC',
    title: '1st Place at Gebyar Manajemen UPI YPTK BPC',
    excerpt:
      'Enercyle wins 1st Place at the Gebyar Manajemen UPI YPTK Business Plan Competition for its circular economy solution.',
    details:
      'Awarded 1st Place at the Gebyar Manajemen UPI YPTK Business Plan Competition for presenting an actionable circular economy enterprise converting local agricultural waste into industrial energy and consumer products.',
    image: 'https://drive.google.com/thumbnail?id=16oWMTzFXwTb44tGfRgAoSBsOFv7Vo6fS&sz=w800',
    alt: 'Gebyar Manajemen UPI YPTK',
  },
  {
    id: 'trl-3-2026',
    badge: 'R&D',
    date: '2026',
    caption: 'Enercyle Achieves TRL 3',
    title: 'Enercyle Achieves Technology Readiness Level 3 (TRL 3)',
    excerpt:
      'Lab-validated high-calorie biocoal (5,556–5,566 kcal/kg) made from agricultural residues and used cooking oil.',
    details:
      'Through rigorous laboratory testing and process optimization, Enercyle achieved Technology Readiness Level 3 (TRL 3) with validated biocoal calorific output of 5,556–5,566 kcal/kg from agricultural residues and used cooking oil.',
    image: 'https://drive.google.com/thumbnail?id=16cwyL4ni5ymfzBUqTKiILJ_mJ4CHRlfL&sz=w800',
    alt: 'TRL 3 Achieved',
  },
  {
    id: 'sma-14-padang',
    badge: 'Outreach',
    date: '2026',
    caption: 'SMA 14 Padang Visit',
    title: 'Enercyle Engages with Students at SMA 14 Padang',
    excerpt:
      'Educating students at SMA 14 Padang on circular economy principles, clean energy, and agro-industrial innovation.',
    details:
      'Part of our community education mission, the Enercyle team visited SMA 14 Padang to engage 50+ students in hands-on discussions around circular economy principles, renewable bioenergy, and sustainable agro-industrial startups.',
    image: 'https://drive.google.com/thumbnail?id=18XTsqTCkNAuCWCAKD-l5y1Ukx8RFWGit&sz=w800',
    alt: 'SMA 14 Padang',
  },
  {
    id: 'pnp-2024',
    badge: 'Award',
    date: '2024',
    caption: '1st Place PNP 2024',
    title: 'COFFRIENDLY TEAM Wins 1st Place at BPC Dies Natalis PNP 2024',
    excerpt:
      'Won 1st Place at the Dies Natalis Politeknik Negeri Padang 2024 Business Plan Competition with its salak seed coffee product.',
    details:
      'Our COFFRIENDLY team won 1st Place at the Dies Natalis Politeknik Negeri Padang 2024 Business Plan Competition, highlighting strong early consumer appeal for functional salak seed coffee.',
    image: 'https://drive.google.com/thumbnail?id=1TpFaFzWJnG_lq4RHHc6xdn2bbXKnbGH2&sz=w800',
    alt: 'BPC Dies Natalis PNP 2024',
  },
  {
    id: 'uin-ib-2024',
    badge: 'Award',
    date: '2024',
    caption: '3rd Place UIN IB 2024',
    title: 'COFFRIENDLY TEAM Wins 3rd Place at BPC Preneur Fest UIN IB 2024',
    excerpt:
      'Won 3rd Place at the Preneur Fest UIN Imam Bonjol Padang 2024 Business Plan Competition with its salak seed coffee innovation.',
    details:
      'Secured 3rd Place at the Preneur Fest UIN Imam Bonjol Padang 2024 Business Plan Competition, marking an early milestone in turning agricultural byproducts into marketable sustainable goods.',
    image: 'https://drive.google.com/thumbnail?id=1N9eMptDJA7kbAlGzY8pYN-0Z5S1wPWDh&sz=w800',
    alt: 'Preneur Fest UIN IB 2024',
  },
];

export const CALC_PRESETS: CalcPreset[] = [
  { id: 'ukm', label: 'SME Boiler (100 tons/mo)', consumption: 100, ratio: 20 },
  { id: 'pabrik', label: 'Mid-Size Factory (500 tons/mo)', consumption: 500, ratio: 30 },
  { id: 'pltu', label: 'Large Industry / Power Plant (2,000 tons/mo)', consumption: 2000, ratio: 15 },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    number: '01',
    question: 'What makes Enercyle biocoal comparable to Grade B coal?',
    answer:
      'Enercyle converts agricultural residues—such as rice straw, palm empty fruit bunches, and sawdust—combined with used cooking oil into high-calorie biocoal reaching 5,556–5,566 kcal/kg, providing a clean, low-emission drop-in alternative for industrial boilers and power plant co-firing.',
  },
  {
    number: '02',
    question: 'Can Enercyle biocoal be used directly in existing industrial boilers?',
    answer:
      'Yes. Our biocoal is engineered as a drop-in replacement designed for seamless co-firing in existing industrial boilers and PLTU facilities without requiring major equipment modifications.',
  },
  {
    number: '03',
    question: 'What is Coffriendly and how is it produced?',
    answer:
      'Coffriendly (Coffee for Ecofriendly) is our functional coffee brand crafted from roasted Pondoh salak seed powder. It upcycles agro-waste into a low-caffeine, high-antioxidant beverage under our circular economy principle.',
  },
  {
    number: '04',
    question: 'What services does Enercyle Solutions offer to industrial partners?',
    answer:
      'We provide end-to-end business consulting, energy transition planning, feasibility studies, and tailored sustainable industrial decarbonization strategies for factories, mills, and energy operators.',
  },
  {
    number: '05',
    question: 'How can businesses or researchers collaborate with Enercyle?',
    answer:
      'We welcome partnerships for pilot projects, feedstock supply, co-firing trials, and R&D innovation. Reach out to our team via the Contact section to discuss tailored collaboration opportunities.',
  },
];
