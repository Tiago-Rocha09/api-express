export type InstanceParams = {
  id: number;
  userId?: number;
  ownerId?: number;
  internalId?: number;
  apiKey?: string;
  name?: string;
  googleTokens?: string;
  status?: "connected" | "disconnected";
  automaticallySaveContactInCrm?: boolean;
};
