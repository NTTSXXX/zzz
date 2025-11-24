export enum PartnerTier {
  STRATEGIC = 'Strategic',
  TECHNOLOGY = 'Technology',
  ECOSYSTEM = 'Ecosystem'
}

export interface Partner {
  id: string;
  name: string;
  description: string;
  logo: string; // URL or SVG content
  tier: PartnerTier;
  color: string;
}

export type VisualizationMode = 'marquee' | 'grid' | 'network';