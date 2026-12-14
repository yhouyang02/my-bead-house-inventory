import type { Dictionary } from './zh';

/** English strings. Must have exactly the same shape as the Chinese dictionary. */
export const en: Dictionary = {
  languageName: 'English',
  tabs: {
    guide: 'Guide',
    dashboard: 'Dashboard',
    stock: 'Stock',
  },
  common: {
    bags: 'bags',
    version: (v: string) => `Version ${v}`,
    devBuild: 'Development build',
  },
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Warehouse inventory at a glance',
    switchPlaceholder: 'Sliding switch at the top: Stats | Table (swipe to switch)',
    stats: {
      totalBags: 'Total bags',
      zeroStockCodes: 'Out of stock',
      monthIn: 'Stocked in this month',
      monthOut: 'Stocked out this month',
    },
    distribution: 'Stock distribution',
    distributionPlaceholder: 'Bar chart: number of color codes with 0 / 1 / 2 / 3 / 4 / 5+ bags left',
  },
  stock: {
    title: 'Stock',
    subtitle: 'Look up stock, record stock in and out',
    query: 'Look up',
    queryPlaceholder: 'Pick a color code → bags left and recent transactions',
    change: 'Record',
    changePlaceholder:
      'Color code · Stock in (restock) / Stock out (to shelf) · Quantity (whole bags) · Date · Note',
  },
  guide: {
    title: 'Guide',
    subtitle: 'Palettes, tutorial and data management',
    terms: 'Terms',
    stockInTerm: 'Stock in (restock)',
    stockInDesc: ': beads received from the supplier and put into the warehouse.',
    stockOutTerm: 'Stock out (to shelf)',
    stockOutDesc: ': beads taken from the warehouse to the shop shelf. Consumed and counted as cost.',
    unitNote: 'Quantities are in bags and must be whole positive numbers.',
    palettes: 'Supported palettes',
    palettesPlaceholder: 'MARD 221 colors (all color codes grouped by series)',
    tutorial: 'Tutorial',
    tutorialPlaceholder: 'How to stock in, stock out, look up and back up',
    data: 'Data management',
    dataPlaceholder: 'Export ledger, import ledger, last backup time',
    language: '语言 / Language',
  },
};
