export const COLORS = [
  '#534AB7',
  '#1D9E75',
  '#D85A30',
  '#378ADD',
  '#D4537E',
  '#639922',
  '#BA7517',
];

export const pieData = [
  { name: 'IN', value: 4120 },
  { name: 'GB', value: 2881 },
  { name: 'US', value: 6904 },
  { name: 'DE', value: 1742 },
  { name: 'SG', value: 3010 },
];

export const barData = [
  { month: 'Jan', volume: 18600 },
  { month: 'Feb', volume: 15200 },
  { month: 'Mar', volume: 21400 },
  { month: 'Apr', volume: 19800 },
  { month: 'May', volume: 23100 },
  { month: 'Jun', volume: 20500 },
];

export const trendData = [
  { month: 'Jan', queries: 45, views: 12 },
  { month: 'Feb', queries: 62, views: 18 },
  { month: 'Mar', queries: 78, views: 24 },
  { month: 'Apr', queries: 95, views: 31 },
  { month: 'May', queries: 120, views: 42 },
  { month: 'Jun', queries: 148, views: 55 },
];

export const areaData = [
  { month: 'Jan', audit: 320, risk: 180, finance: 240 },
  { month: 'Feb', audit: 380, risk: 210, finance: 260 },
  { month: 'Mar', audit: 290, risk: 250, finance: 310 },
  { month: 'Apr', audit: 410, risk: 190, finance: 280 },
  { month: 'May', audit: 360, risk: 270, finance: 330 },
  { month: 'Jun', audit: 440, risk: 230, finance: 300 },
];

export const catalogTables = [
  {
    name: 'party',
    domain: 'Core',
    cols: 14,
    desc: 'Counterparty master records — legal entities, individuals, and SPVs',
    updated: '2 days ago',
    certified: true,
  },
  {
    name: 'account',
    domain: 'Core',
    cols: 11,
    desc: 'Account records linked to parties — savings, current, trading',
    updated: '1 day ago',
    certified: true,
  },
  {
    name: 'transaction',
    domain: 'Payments',
    cols: 18,
    desc: 'All financial transactions with amounts, dates, and statuses',
    updated: '4 hours ago',
    certified: true,
  },
  {
    name: 'kyc_status',
    domain: 'Compliance',
    cols: 8,
    desc: 'KYC verification state per party — pending, verified, expired',
    updated: '1 day ago',
    certified: true,
  },
  {
    name: 'audit_exception',
    domain: 'Audit',
    cols: 12,
    desc: 'Flagged items from internal audit reviews with severity levels',
    updated: '6 hours ago',
    certified: false,
  },
  {
    name: 'fx_rate',
    domain: 'Market',
    cols: 6,
    desc: 'Daily foreign exchange rates — base/quote pairs with bid/ask',
    updated: '12 hours ago',
    certified: true,
  },
  {
    name: 'risk_exposure',
    domain: 'Risk',
    cols: 15,
    desc: 'Aggregated counterparty exposure by product and geography',
    updated: '3 days ago',
    certified: false,
  },
];

export const auditLogs = [
  {
    time: '10:42 AM',
    user: 'Priya S.',
    action: 'Created view',
    detail: 'party_summary_v2',
    status: 'success',
    agent: 'AI',
  },
  {
    time: '10:38 AM',
    user: 'Priya S.',
    action: 'Reviewed SQL',
    detail: 'Approved by reviewer agent',
    status: 'success',
    agent: 'AI',
  },
  {
    time: '10:35 AM',
    user: 'Priya S.',
    action: 'Prompt submitted',
    detail: 'Monthly txn volumes by country',
    status: 'info',
    agent: '—',
  },
  {
    time: '09:15 AM',
    user: 'Rahul M.',
    action: 'Exported Excel',
    detail: 'audit_exceptions report',
    status: 'success',
    agent: '—',
  },
  {
    time: '09:02 AM',
    user: 'Rahul M.',
    action: 'Lineage query',
    detail: 'Impact: party.country_code',
    status: 'info',
    agent: 'AI',
  },
  {
    time: 'Yesterday',
    user: 'Amit K.',
    action: 'Created view',
    detail: 'kyc_coverage_by_region',
    status: 'success',
    agent: 'AI',
  },
  {
    time: 'Yesterday',
    user: 'Amit K.',
    action: 'SQL rejected',
    detail: 'Missing date filter — revised',
    status: 'warning',
    agent: 'AI',
  },
  {
    time: 'Yesterday',
    user: 'Sarah L.',
    action: 'Catalog update',
    detail: 'Added desc to fx_rate.mid_price',
    status: 'info',
    agent: '—',
  },
];

export const navItems = [
  { id: 'home', icon: '⌂', label: 'Home' },
  { id: 'selfservice', icon: '✦', label: 'Self-service' },
  { id: 'catalog', icon: '☰', label: 'Catalog' },
  { id: 'lineage', icon: '⊞', label: 'Lineage' },
  { id: 'reports', icon: '◩', label: 'Reports' },
  { id: 'audit', icon: '◎', label: 'Audit log' },
];
