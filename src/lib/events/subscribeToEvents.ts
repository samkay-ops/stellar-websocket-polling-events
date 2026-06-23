// src/lib/events/subscribeToEvents.ts
export const subscribeToEvents = async (
  rpcUrl: string,
  contractId: string,
  onEvent: (event: any) => void
) => {
  // Check if WebSocket is supported
  if (await supportsWebSocket(rpcUrl)) {
    return createWebSocketListener(rpcUrl, contractId, onEvent);
  }
  
  // Fallback to polling
  return startPolling(contractId, onEvent, 2000);
};
