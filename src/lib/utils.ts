import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { formatEther } from 'viem';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAddress(addr: string) {
  if (addr.length < 10) return addr;
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

export function formatBNB(wei: bigint) {
  const val = formatEther(wei);
  const dot = val.indexOf('.');
  if (dot === -1) return val;
  return val.slice(0, dot + 5); // up to 4 decimal places
}

export function formatTimestamp(unix: number | bigint) {
  const ms = Number(unix) * 1000;
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function timeAgo(unix: number | bigint) {
  const seconds = Math.floor(Date.now() / 1000) - Number(unix);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export const AgentState = {
  Active: 0,
  Paused: 1,
  Terminated: 2,
} as const;

export const PermissionLevel = {
  NONE: 0,
  READ_ONLY: 1,
  WRITE: 2,
  ADMIN: 3,
} as const;

const STATE_LABELS = ['Active', 'Paused', 'Terminated'] as const;
const PERMISSION_LABELS = ['None', 'Read Only', 'Write', 'Admin'] as const;

export function stateLabel(state: number) {
  return STATE_LABELS[state] ?? 'Unknown';
}

export function permissionLabel(level: number) {
  return PERMISSION_LABELS[level] ?? 'Unknown';
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function formatNumber(num: number | bigint): string {
  const n = typeof num === 'bigint' ? Number(num) : num;
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}
