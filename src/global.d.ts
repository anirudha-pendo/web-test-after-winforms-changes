type PendoMetadataValue = string | number | boolean | string[] | null;

type PendoIdentity = {
  visitor: { id: string } & Record<string, PendoMetadataValue>;
  account?: { id: string } & Record<string, PendoMetadataValue>;
};

type PendoAgent = {
  initialize: (options: PendoIdentity & Record<string, unknown>) => void;
  identify: (identity: PendoIdentity) => void;
  // Not part of the install snippet stub, so it exists only after the agent loads.
  clearSession?: () => void;
};

declare let pendo: PendoAgent;
