
import { addDays, subDays, subHours } from "date-fns";

export interface Token {
  symbol: string;
  name: string;
  logo: string; // Placeholder color or char
}

export const TOKENS: Token[] = [
  { symbol: "SOL", name: "Solana", logo: "bg-purple-500" },
  { symbol: "USDC", name: "USD Coin", logo: "bg-blue-500" },
  { symbol: "BONK", name: "Bonk", logo: "bg-orange-500" },
  { symbol: "JUP", name: "Jupiter", logo: "bg-green-500" },
  { symbol: "PYTH", name: "Pyth Network", logo: "bg-red-500" },
];

export type IntentStatus = "pending" | "filled" | "expired" | "cancelled";

export interface Intent {
  id: string;
  tokenIn: Token;
  amountIn: number;
  tokenOut: Token;
  minAmountOut: number;
  status: IntentStatus;
  createdAt: string;
  expiresAt: string;
  filledAt?: string;
  solver?: string;
  txHash?: string;
}

export const MOCK_INTENTS: Intent[] = [
  {
    id: "INT-8X92-AL41",
    tokenIn: TOKENS[0], // SOL
    amountIn: 10,
    tokenOut: TOKENS[1], // USDC
    minAmountOut: 1450.50,
    status: "pending",
    createdAt: new Date().toISOString(),
    expiresAt: addDays(new Date(), 1).toISOString(),
  },
  {
    id: "INT-3B77-ZK99",
    tokenIn: TOKENS[2], // BONK
    amountIn: 1000000,
    tokenOut: TOKENS[0], // SOL
    minAmountOut: 15.2,
    status: "filled",
    createdAt: subHours(new Date(), 5).toISOString(),
    expiresAt: addDays(new Date(), 1).toISOString(),
    filledAt: subHours(new Date(), 4).toISOString(),
    solver: "0xSolver...7721",
    txHash: "5X...92ka",
  },
  {
    id: "INT-9921-MM22",
    tokenIn: TOKENS[1], // USDC
    amountIn: 500,
    tokenOut: TOKENS[3], // JUP
    minAmountOut: 450,
    status: "expired",
    createdAt: subDays(new Date(), 2).toISOString(),
    expiresAt: subDays(new Date(), 1).toISOString(),
  },
  {
    id: "INT-1102-PP01",
    tokenIn: TOKENS[0], // SOL
    amountIn: 5,
    tokenOut: TOKENS[4], // PYTH
    minAmountOut: 1200,
    status: "pending",
    createdAt: subHours(new Date(), 1).toISOString(),
    expiresAt: addDays(new Date(), 1).toISOString(),
  },
  {
    id: "INT-7721-KK88",
    tokenIn: TOKENS[3], // JUP
    amountIn: 200,
    tokenOut: TOKENS[1], // USDC
    minAmountOut: 220,
    status: "filled",
    createdAt: subDays(new Date(), 1).toISOString(),
    expiresAt: new Date().toISOString(),
    filledAt: subHours(new Date(), 12).toISOString(),
    solver: "0xFast...9912",
    txHash: "2L...11qq",
  }
];

export const STATS = {
  totalVolume: "$1,245,920",
  activeIntents: 12,
  avgFillTime: "45s",
  solversOnline: 8,
};
