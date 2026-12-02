export interface Area {
  slug: string;
  name: string;
  intro: string;
  highlights: string[];
}

export const areas: Area[] = [
  {
    slug: 'huntersville',
    name: 'Huntersville',
    intro: 'We provide heat pump replacement, installation, and repair throughout Huntersville. From system evaluations to professional installs, we help homeowners stay comfortable year-round.',
    highlights: [
      'Local service across Huntersville neighborhoods',
      'Experience with heat pumps suited to the Charlotte metro climate',
      'Clear recommendations after every evaluation',
    ],
  },
  {
    slug: 'cornelius',
    name: 'Cornelius',
    intro: 'Cornelius homeowners rely on us for heat pump service, replacement, and ductless options. We communicate clearly and work carefully in occupied homes.',
    highlights: [
      'Coverage throughout Cornelius',
      'Support for both repair and full replacement',
      'Attention to sizing and efficiency options',
    ],
  },
  {
    slug: 'davidson',
    name: 'Davidson',
    intro: 'Davidson is part of our service area for heat pump installation and repair. Whether you need a tune-up or a new system, we respond with a practical plan.',
    highlights: [
      'Service across Davidson communities',
      'Capability with traditional and ductless heat pumps',
      'Flexible scheduling for homeowners',
    ],
  },
  {
    slug: 'mooresville',
    name: 'Mooresville',
    intro: 'Mooresville properties are within our service territory for heat pump replacement and HVAC repair. We help homeowners address aging systems and comfort issues.',
    highlights: [
      'Service for Mooresville residents',
      'Focus on lasting installations and honest repair advice',
      'Clear estimates before work begins',
    ],
  },
  {
    slug: 'north-charlotte',
    name: 'North Charlotte',
    intro: 'North Charlotte homeowners can request heat pump service, installation, and maintenance. We bring careful evaluation to every property.',
    highlights: [
      'Coverage for north Charlotte neighborhoods',
      'Experience with a range of system ages and brands',
      'Clear communication from estimate through completion',
    ],
  },
  {
    slug: 'concord',
    name: 'Concord',
    intro: 'Concord residents can count on us for heat pump replacement and repair. We provide practical solutions for efficiency upgrades and emergency service.',
    highlights: [
      'Convenient service for Concord properties',
      'Replacement and repair options',
      'Respectful work in occupied homes',
    ],
  },
  {
    slug: 'denver-nc',
    name: 'Denver',
    intro: 'Denver, NC is within our service area for residential heat pump work. We help homeowners with installations, repairs, and seasonal maintenance.',
    highlights: [
      'Service for Denver and nearby Lake Norman communities',
      'Support for full system replacement and targeted repairs',
      'Practical scheduling and clear pricing',
    ],
  },
  {
    slug: 'kannapolis',
    name: 'Kannapolis',
    intro: 'Kannapolis homeowners can request heat pump installation, repair, and tune-ups. We extend reliable service across the greater Huntersville region.',
    highlights: [
      'Coverage for Kannapolis properties',
      'Range of heat pump and HVAC services',
      'Focus on durable installations and honest advice',
    ],
  },
];

export function getAreaBySlug(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}
