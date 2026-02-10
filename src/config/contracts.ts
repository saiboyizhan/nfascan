// NFA Contract address — update after deployment
export const NFA_CONTRACT_ADDRESS = '0x0000000000000000000000000000000000000000' as const;

// Read-only ABI (view functions + events only)
export const NFA_ABI = [
  // ─── Events ───
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }, { indexed: true, internalType: 'address', name: 'delegate', type: 'address' }, { indexed: false, internalType: 'uint8', name: 'level', type: 'uint8' }, { indexed: false, internalType: 'uint256', name: 'expiryTime', type: 'uint256' }], name: 'AccessDelegated', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }, { indexed: true, internalType: 'address', name: 'delegate', type: 'address' }], name: 'AccessRevoked', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }, { indexed: false, internalType: 'bytes', name: 'result', type: 'bytes' }], name: 'ActionExecuted', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }, { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' }], name: 'AgentFunded', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }], name: 'AgentPaused', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }], name: 'AgentTerminated', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }, { indexed: false, internalType: 'address', name: 'target', type: 'address' }, { indexed: false, internalType: 'uint256', name: 'value', type: 'uint256' }], name: 'AgentTradeExecuted', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }], name: 'AgentUnpaused', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }, { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' }], name: 'AgentWithdrawn', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'address', name: 'owner', type: 'address' }, { indexed: true, internalType: 'address', name: 'approved', type: 'address' }, { indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }], name: 'Approval', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'address', name: 'owner', type: 'address' }, { indexed: true, internalType: 'address', name: 'operator', type: 'address' }, { indexed: false, internalType: 'bool', name: 'approved', type: 'bool' }], name: 'ApprovalForAll', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }, { indexed: false, internalType: 'uint256', name: 'maxPerTrade', type: 'uint256' }, { indexed: false, internalType: 'uint256', name: 'maxDaily', type: 'uint256' }, { indexed: false, internalType: 'uint256', name: 'expiresAt', type: 'uint256' }], name: 'AutoTradeAuthorized', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }], name: 'AutoTradeRevoked', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }, { indexed: false, internalType: 'uint256', name: 'totalInteractions', type: 'uint256' }], name: 'InteractionRecorded', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }, { indexed: false, internalType: 'bytes32', name: 'newRoot', type: 'bytes32' }], name: 'LearningUpdated', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }, { indexed: false, internalType: 'address', name: 'newLogic', type: 'address' }], name: 'LogicAddressUpdated', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }], name: 'MetadataUpdated', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }, { indexed: true, internalType: 'address', name: 'moduleAddress', type: 'address' }], name: 'ModuleDeactivated', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }, { indexed: true, internalType: 'address', name: 'moduleAddress', type: 'address' }], name: 'ModuleRegistered', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }], name: 'ProfileUpdated', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'address', name: 'from', type: 'address' }, { indexed: true, internalType: 'address', name: 'to', type: 'address' }, { indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }], name: 'Transfer', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' }, { indexed: false, internalType: 'string', name: 'vaultURI', type: 'string' }, { indexed: false, internalType: 'bytes32', name: 'vaultHash', type: 'bytes32' }], name: 'VaultUpdated', type: 'event' },

  // ─── View Functions ───
  { inputs: [], name: 'MINT_PRICE', outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }], stateMutability: 'view', type: 'function' },
  { inputs: [{ internalType: 'address', name: 'owner', type: 'address' }], name: 'balanceOf', outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }], stateMutability: 'view', type: 'function' },
  { inputs: [{ internalType: 'uint256', name: 'tokenId', type: 'uint256' }], name: 'getAgentBalance', outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }], stateMutability: 'view', type: 'function' },
  {
    inputs: [{ internalType: 'uint256', name: 'tokenId', type: 'uint256' }],
    name: 'getAgentMetadata',
    outputs: [{
      components: [
        { internalType: 'string', name: 'name', type: 'string' },
        { internalType: 'string', name: 'persona', type: 'string' },
        { internalType: 'bytes32', name: 'voiceHash', type: 'bytes32' },
        { internalType: 'string', name: 'animationURI', type: 'string' },
        { internalType: 'string', name: 'vaultURI', type: 'string' },
        { internalType: 'bytes32', name: 'vaultHash', type: 'bytes32' },
      ],
      internalType: 'struct IBAP578.AgentMetadata', name: '', type: 'tuple',
    }],
    stateMutability: 'view', type: 'function',
  },
  { inputs: [{ internalType: 'uint256', name: 'tokenId', type: 'uint256' }], name: 'getApproved', outputs: [{ internalType: 'address', name: '', type: 'address' }], stateMutability: 'view', type: 'function' },
  {
    inputs: [{ internalType: 'uint256', name: 'tokenId', type: 'uint256' }],
    name: 'getAutoTradeAuth',
    outputs: [{
      components: [
        { internalType: 'bool', name: 'authorized', type: 'bool' },
        { internalType: 'uint256', name: 'maxAmountPerTrade', type: 'uint256' },
        { internalType: 'uint256', name: 'maxDailyAmount', type: 'uint256' },
        { internalType: 'uint256', name: 'dailyUsed', type: 'uint256' },
        { internalType: 'uint256', name: 'lastResetDay', type: 'uint256' },
        { internalType: 'uint256', name: 'expiresAt', type: 'uint256' },
      ],
      internalType: 'struct NFA.AutoTradeAuth', name: '', type: 'tuple',
    }],
    stateMutability: 'view', type: 'function',
  },
  {
    inputs: [{ internalType: 'uint256', name: 'tokenId', type: 'uint256' }],
    name: 'getLearningMetrics',
    outputs: [{
      components: [
        { internalType: 'uint256', name: 'totalInteractions', type: 'uint256' },
        { internalType: 'uint256', name: 'successfulOutcomes', type: 'uint256' },
        { internalType: 'bytes32', name: 'learningRoot', type: 'bytes32' },
        { internalType: 'uint256', name: 'lastUpdated', type: 'uint256' },
      ],
      internalType: 'struct ILearningModule.LearningMetrics', name: '', type: 'tuple',
    }],
    stateMutability: 'view', type: 'function',
  },
  {
    inputs: [{ internalType: 'uint256', name: 'tokenId', type: 'uint256' }, { internalType: 'address', name: 'moduleAddress', type: 'address' }],
    name: 'getModule',
    outputs: [{
      components: [
        { internalType: 'address', name: 'moduleAddress', type: 'address' },
        { internalType: 'string', name: 'metadata', type: 'string' },
        { internalType: 'bytes32', name: 'metadataHash', type: 'bytes32' },
        { internalType: 'uint256', name: 'registrationTime', type: 'uint256' },
        { internalType: 'bool', name: 'isActive', type: 'bool' },
      ],
      internalType: 'struct IMemoryModuleRegistry.MemoryModule', name: '', type: 'tuple',
    }],
    stateMutability: 'view', type: 'function',
  },
  {
    inputs: [{ internalType: 'uint256', name: 'tokenId', type: 'uint256' }, { internalType: 'address', name: 'delegate', type: 'address' }],
    name: 'getPermission',
    outputs: [{
      components: [
        { internalType: 'address', name: 'delegate', type: 'address' },
        { internalType: 'uint8', name: 'level', type: 'uint8' },
        { internalType: 'uint256', name: 'expiryTime', type: 'uint256' },
        { internalType: 'bool', name: 'isActive', type: 'bool' },
      ],
      internalType: 'struct IVaultPermissionManager.Permission', name: '', type: 'tuple',
    }],
    stateMutability: 'view', type: 'function',
  },
  {
    inputs: [{ internalType: 'uint256', name: 'tokenId', type: 'uint256' }],
    name: 'getProfile',
    outputs: [{
      components: [
        { internalType: 'uint256', name: 'totalPredictions', type: 'uint256' },
        { internalType: 'uint256', name: 'correctPredictions', type: 'uint256' },
        { internalType: 'bytes32', name: 'styleRoot', type: 'bytes32' },
        { internalType: 'uint256', name: 'reputationScore', type: 'uint256' },
      ],
      internalType: 'struct NFA.PredictionProfile', name: '', type: 'tuple',
    }],
    stateMutability: 'view', type: 'function',
  },
  { inputs: [{ internalType: 'uint256', name: 'tokenId', type: 'uint256' }], name: 'getState', outputs: [{ internalType: 'uint8', name: '', type: 'uint8' }], stateMutability: 'view', type: 'function' },
  { inputs: [{ internalType: 'address', name: 'owner', type: 'address' }, { internalType: 'address', name: 'operator', type: 'address' }], name: 'isApprovedForAll', outputs: [{ internalType: 'bool', name: '', type: 'bool' }], stateMutability: 'view', type: 'function' },
  { inputs: [], name: 'name', outputs: [{ internalType: 'string', name: '', type: 'string' }], stateMutability: 'view', type: 'function' },
  { inputs: [], name: 'owner', outputs: [{ internalType: 'address', name: '', type: 'address' }], stateMutability: 'view', type: 'function' },
  { inputs: [{ internalType: 'uint256', name: 'tokenId', type: 'uint256' }], name: 'ownerOf', outputs: [{ internalType: 'address', name: '', type: 'address' }], stateMutability: 'view', type: 'function' },
  { inputs: [], name: 'paused', outputs: [{ internalType: 'bool', name: '', type: 'bool' }], stateMutability: 'view', type: 'function' },
  { inputs: [], name: 'predictionMarket', outputs: [{ internalType: 'address', name: '', type: 'address' }], stateMutability: 'view', type: 'function' },
  { inputs: [], name: 'symbol', outputs: [{ internalType: 'string', name: '', type: 'string' }], stateMutability: 'view', type: 'function' },
  { inputs: [{ internalType: 'uint256', name: 'index', type: 'uint256' }], name: 'tokenByIndex', outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }], stateMutability: 'view', type: 'function' },
  { inputs: [{ internalType: 'address', name: 'owner', type: 'address' }, { internalType: 'uint256', name: 'index', type: 'uint256' }], name: 'tokenOfOwnerByIndex', outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }], stateMutability: 'view', type: 'function' },
  { inputs: [{ internalType: 'uint256', name: 'tokenId', type: 'uint256' }], name: 'tokenURI', outputs: [{ internalType: 'string', name: '', type: 'string' }], stateMutability: 'view', type: 'function' },
  { inputs: [], name: 'totalSupply', outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }], stateMutability: 'view', type: 'function' },
] as const;
