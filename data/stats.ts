/**
 * Animated stats displayed in the Home page Stats Band.
 * Replace these placeholder numbers with your live agency metrics.
 */
export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  helperText: string;
}

export const statsData: StatItem[] = [
  {
    id: "creators",
    label: "Creators onboarded",
    value: 2400,
    suffix: "+",
    helperText: "Vetted nano to macro voices",
  },
  {
    id: "campaigns",
    label: "Campaigns delivered",
    value: 380,
    suffix: "+",
    helperText: "Paid & curated barter runs",
  },
  {
    id: "brands",
    label: "Brands served",
    value: 145,
    suffix: "+",
    helperText: "D2C, SaaS & consumer labels",
  },
  {
    id: "reach",
    label: "Total campaign reach",
    value: 48,
    suffix: "M+",
    helperText: "Organic impressions tracked",
  },
];
