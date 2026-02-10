import type { Log } from 'viem';
import { decodeEventLog } from 'viem';
import { client } from './client';
import { NFA_CONTRACT_ADDRESS, NFA_ABI } from '@/config/contracts';

export interface NFAEvent {
  eventName: string;
  tokenId: bigint | undefined;
  blockNumber: bigint;
  transactionHash: string;
  timestamp?: number;
  args: Record<string, unknown>;
}

const EVENT_ABI_ITEMS = NFA_ABI.filter((item) => item.type === 'event');

function decodeLog(log: Log): { eventName: string; args: Record<string, unknown> } | null {
  try {
    const decoded = decodeEventLog({
      abi: EVENT_ABI_ITEMS,
      data: log.data,
      topics: log.topics,
    });
    return {
      eventName: decoded.eventName,
      args: (decoded.args ?? {}) as Record<string, unknown>,
    };
  } catch {
    return null;
  }
}

function logToNFAEvent(log: Log): NFAEvent {
  const decoded = decodeLog(log);
  const args = decoded?.args ?? {};
  const tokenId = typeof args.tokenId === 'bigint' ? args.tokenId : undefined;

  return {
    eventName: decoded?.eventName ?? 'Unknown',
    tokenId,
    blockNumber: log.blockNumber ?? 0n,
    transactionHash: log.transactionHash ?? '0x',
    args,
  };
}

// Block range chunking to avoid RPC limits
const MAX_BLOCK_RANGE = 5000n;

async function getLogsChunked(fromBlock: bigint, toBlock: bigint): Promise<Log[]> {
  if (toBlock - fromBlock <= MAX_BLOCK_RANGE) {
    return client.getLogs({
      address: NFA_CONTRACT_ADDRESS,
      fromBlock,
      toBlock,
    }) as Promise<Log[]>;
  }

  const allLogs: Log[] = [];
  let start = fromBlock;
  while (start <= toBlock) {
    const end = start + MAX_BLOCK_RANGE > toBlock ? toBlock : start + MAX_BLOCK_RANGE;
    const chunk = await client.getLogs({
      address: NFA_CONTRACT_ADDRESS,
      fromBlock: start,
      toBlock: end,
    });
    allLogs.push(...(chunk as Log[]));
    start = end + 1n;
  }
  return allLogs;
}

export async function getNFAEvents(options?: {
  tokenId?: bigint;
  eventName?: string;
  fromBlock?: bigint;
  toBlock?: bigint;
}) {
  const blockNumber = await client.getBlockNumber();
  const fromBlock = options?.fromBlock ?? (blockNumber > 5000n ? blockNumber - 5000n : 0n);
  const toBlock = options?.toBlock ?? blockNumber;

  const logs = await getLogsChunked(fromBlock, toBlock);
  let events = logs.map(logToNFAEvent);

  if (options?.eventName) {
    events = events.filter((e) => e.eventName === options.eventName);
  }

  if (options?.tokenId !== undefined) {
    events = events.filter((e) => e.tokenId === options.tokenId);
  }

  return events;
}

export async function getAgentEvents(tokenId: bigint) {
  return getNFAEvents({ tokenId });
}

export async function getLatestEvents(count = 50) {
  const events = await getNFAEvents();
  return events.slice(-count).reverse();
}

export function parseEventName(log: Log & { eventName?: string }): string {
  return log.eventName ?? 'Unknown';
}

// Get latest logic address from LogicAddressUpdated events
export async function getLatestLogicAddress(tokenId: bigint): Promise<string | null> {
  const events = await getNFAEvents({ tokenId, eventName: 'LogicAddressUpdated' });
  if (events.length === 0) return null;

  // Sort by block number descending
  const sorted = [...events].sort((a, b) =>
    a.blockNumber > b.blockNumber ? -1 : a.blockNumber < b.blockNumber ? 1 : 0
  );

  const latestEvent = sorted[0];
  return typeof latestEvent.args.newLogic === 'string'
    ? latestEvent.args.newLogic
    : null;
}

// Get learning root update history
export async function getLearningRootHistory(tokenId: bigint) {
  const events = await getNFAEvents({ tokenId, eventName: 'LearningUpdated' });

  // Sort by block number descending (newest first)
  return [...events].sort((a, b) =>
    a.blockNumber > b.blockNumber ? -1 : a.blockNumber < b.blockNumber ? 1 : 0
  );
}
