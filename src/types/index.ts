export interface PartnerItem {
  name: string;
  logo: string;
}

export interface MetricItem {
  id: string;
  prefix?: string;
  target: number;
  suffix: string;
  format?: 'comma';
  label: string;
}

export interface ProductCardItem {
  id: 'solutions' | 'production' | 'innovations';
  titleLines: [string, string];
  description: string;
  stats: Array<{
    value: string;
    label: string;
  }>;
  image: string;
  alt: string;
  gradientClass: string;
  fallbackBg: string;
}

export interface NewsItem {
  id: string;
  badge: string;
  date: string;
  caption: string;
  title: string;
  excerpt: string;
  details: string;
  image: string;
  alt: string;
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export interface CalcPreset {
  id: 'ukm' | 'pabrik' | 'pltu';
  label: string;
  consumption: number;
  ratio: number;
}
