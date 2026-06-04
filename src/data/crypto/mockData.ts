export type Asset = {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  circulatingSupply: number;
  allTimeHigh: number;
  holdings: number;
  color: string;
  sparkline: number[];
  history: { d: string; p: number }[];
};

function gen(base: number, n: number, vol = 0.05, seed = 1, drift = 0): number[] {
  const out: number[] = [];
  let v = base;
  let s = seed;
  const driftPerStep = drift / n;
  for (let i = 0; i < n; i++) {
    s = (s * 9301 + 49297) % 233280;
    const r = s / 233280 - 0.5;
    v = Math.max(0.01, v * (1 + r * vol + driftPerStep));
    out.push(v);
  }
  return out;
}

function buildHistory(base: number, days: number, seed: number) {
  const points = gen(base, days, 0.03, seed);
  return points.map((p, i) => ({
    d: new Date(Date.now() - (days - i) * 86400000).toISOString().slice(5, 10),
    p: +p.toFixed(2),
  }));
}

export const ASSETS: Asset[] = [
  {
    id: "btc",
    symbol: "BTC",
    name: "Bitcoin",
    price: 67432.18,
    change24h: 2.45,
    marketCap: 1325000000000,
    volume24h: 28400000000,
    circulatingSupply: 19700000,
    allTimeHigh: 73750,
    holdings: 0.4821,
    color: "#F7931A",
    sparkline: gen(67000, 24, 0.02, 7, 0.04),
    history: buildHistory(67000, 365, 3),
  },
  {
    id: "eth",
    symbol: "ETH",
    name: "Ethereum",
    price: 3521.44,
    change24h: -1.12,
    marketCap: 423000000000,
    volume24h: 14200000000,
    circulatingSupply: 120200000,
    allTimeHigh: 4878,
    holdings: 4.2,
    color: "#627EEA",
    sparkline: gen(3500, 24, 0.025, 13, -0.03),
    history: buildHistory(3500, 365, 11),
  },
  {
    id: "sol",
    symbol: "SOL",
    name: "Solana",
    price: 168.92,
    change24h: 5.31,
    marketCap: 78500000000,
    volume24h: 3100000000,
    circulatingSupply: 465000000,
    allTimeHigh: 259.96,
    holdings: 32.5,
    color: "#14F195",
    sparkline: gen(160, 24, 0.04, 21),
    history: buildHistory(160, 365, 17),
  },
  {
    id: "ada",
    symbol: "ADA",
    name: "Cardano",
    price: 0.4623,
    change24h: -0.84,
    marketCap: 16400000000,
    volume24h: 380000000,
    circulatingSupply: 35500000000,
    allTimeHigh: 3.09,
    holdings: 1240,
    color: "#0033AD",
    sparkline: gen(0.46, 24, 0.03, 33),
    history: buildHistory(0.46, 365, 29),
  },
  {
    id: "doge",
    symbol: "DOGE",
    name: "Dogecoin",
    price: 0.1521,
    change24h: 3.92,
    marketCap: 22100000000,
    volume24h: 720000000,
    circulatingSupply: 145000000000,
    allTimeHigh: 0.7376,
    holdings: 3200,
    color: "#C2A633",
    sparkline: gen(0.15, 24, 0.05, 41),
    history: buildHistory(0.15, 365, 37),
  },
  {
    id: "link",
    symbol: "LINK",
    name: "Chainlink",
    price: 14.82,
    change24h: 1.67,
    marketCap: 8900000000,
    volume24h: 290000000,
    circulatingSupply: 600000000,
    allTimeHigh: 52.7,
    holdings: 48,
    color: "#2A5ADA",
    sparkline: gen(14.5, 24, 0.03, 53),
    history: buildHistory(14.5, 365, 47),
  },
  {
    id: "avax",
    symbol: "AVAX",
    name: "Avalanche",
    price: 35.21,
    change24h: -2.13,
    marketCap: 13800000000,
    volume24h: 410000000,
    circulatingSupply: 392000000,
    allTimeHigh: 144.96,
    holdings: 22,
    color: "#E84142",
    sparkline: gen(35, 24, 0.035, 61),
    history: buildHistory(35, 365, 59),
  },
];

export type Transaction = {
  id: string;
  type: "buy" | "sell";
  symbol: string;
  amount: number;
  price: number;
  total: number;
  date: string;
  status: "completed" | "pending" | "failed";
};

export const TRANSACTIONS: Transaction[] = [
  {
    id: "t1",
    type: "buy",
    symbol: "BTC",
    amount: 0.05,
    price: 65200,
    total: 3260,
    date: "2026-06-01",
    status: "completed",
  },
  {
    id: "t2",
    type: "sell",
    symbol: "ETH",
    amount: 1.2,
    price: 3580,
    total: 4296,
    date: "2026-05-30",
    status: "completed",
  },
  {
    id: "t3",
    type: "buy",
    symbol: "SOL",
    amount: 10,
    price: 162.4,
    total: 1624,
    date: "2026-05-28",
    status: "completed",
  },
  {
    id: "t4",
    type: "buy",
    symbol: "LINK",
    amount: 20,
    price: 14.1,
    total: 282,
    date: "2026-05-27",
    status: "pending",
  },
  {
    id: "t5",
    type: "sell",
    symbol: "DOGE",
    amount: 500,
    price: 0.148,
    total: 74,
    date: "2026-05-25",
    status: "completed",
  },
  {
    id: "t6",
    type: "buy",
    symbol: "ADA",
    amount: 200,
    price: 0.45,
    total: 90,
    date: "2026-05-22",
    status: "failed",
  },
  {
    id: "t7",
    type: "buy",
    symbol: "AVAX",
    amount: 5,
    price: 34.2,
    total: 171,
    date: "2026-05-20",
    status: "completed",
  },
];

export function formatUSD(v: number, opts: Intl.NumberFormatOptions = {}) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: v < 1 ? 4 : 2,
    ...opts,
  }).format(v);
}

export function formatCompact(v: number) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(v);
}

export function sampleSeries<T>(data: readonly T[], count: number): T[] {
  if (data.length <= count) return [...data];
  const step = (data.length - 1) / (count - 1);
  return Array.from({ length: count }, (_, i) => data[Math.round(i * step)]);
}

export function computePortfolioSeries(assets: Asset[], days = 30) {
  const slice = assets[0].history.slice(-days);
  return slice.map((h, i) => ({
    d: h.d,
    v: assets.reduce(
      (sum, asset) => sum + asset.history.slice(-days)[i].p * asset.holdings,
      0,
    ),
  }));
}
