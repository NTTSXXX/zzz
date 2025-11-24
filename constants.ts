import { Partner, PartnerTier } from './types';

// Using a mix of colors and simple abstract SVG shapes concept for visuals
export const MOCK_PARTNERS: Partner[] = [
  {
    id: '1',
    name: 'Nebula Cloud',
    description: 'Next-generation serverless infrastructure provider.',
    logo: 'https://picsum.photos/seed/nebula/200/200',
    tier: PartnerTier.STRATEGIC,
    color: '#3b82f6' // Blue
  },
  {
    id: '2',
    name: 'Quantum Leaf',
    description: 'Sustainable AI computing solutions.',
    logo: 'https://picsum.photos/seed/quantum/200/200',
    tier: PartnerTier.STRATEGIC,
    color: '#10b981' // Emerald
  },
  {
    id: '3',
    name: 'Cyber Pulse',
    description: 'Real-time security threat detection.',
    logo: 'https://picsum.photos/seed/pulse/200/200',
    tier: PartnerTier.TECHNOLOGY,
    color: '#ef4444' // Red
  },
  {
    id: '4',
    name: 'Void Analytics',
    description: 'Deep data mining for dark web intelligence.',
    logo: 'https://picsum.photos/seed/void/200/200',
    tier: PartnerTier.TECHNOLOGY,
    color: '#8b5cf6' // Violet
  },
  {
    id: '5',
    name: 'Solaris Dynamics',
    description: 'Renewable energy grid management systems.',
    logo: 'https://picsum.photos/seed/solaris/200/200',
    tier: PartnerTier.ECOSYSTEM,
    color: '#f59e0b' // Amber
  },
  {
    id: '6',
    name: 'Aether Soft',
    description: 'Cloud-native middleware for IoT devices.',
    logo: 'https://picsum.photos/seed/aether/200/200',
    tier: PartnerTier.ECOSYSTEM,
    color: '#06b6d4' // Cyan
  },
  {
    id: '7',
    name: 'Iron Forge',
    description: 'Industrial automation and robotics control.',
    logo: 'https://picsum.photos/seed/iron/200/200',
    tier: PartnerTier.STRATEGIC,
    color: '#64748b' // Slate
  },
  {
    id: '8',
    name: 'Velocita',
    description: 'High-frequency trading capability engine.',
    logo: 'https://picsum.photos/seed/velocita/200/200',
    tier: PartnerTier.TECHNOLOGY,
    color: '#ec4899' // Pink
  },
  {
    id: '9',
    name: 'Omni Channel',
    description: 'Unified customer experience platform.',
    logo: 'https://picsum.photos/seed/omni/200/200',
    tier: PartnerTier.ECOSYSTEM,
    color: '#6366f1' // Indigo
  },
  {
    id: '10',
    name: 'Terra Base',
    description: 'Geospatial mapping and logistics.',
    logo: 'https://picsum.photos/seed/terra/200/200',
    tier: PartnerTier.ECOSYSTEM,
    color: '#84cc16' // Lime
  }
];