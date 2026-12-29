export type Core = typeof import('./core.js')
export function loadCore(
  url: string | URL,
  options?: { onFallback?: (error: unknown) => void },
): Promise<{ engine: 'wasm' | 'js'; core: Core }>
