// Lead and funnel tracking through Microsoft Clarity custom events and tags.
// Clarity is loaded only in production; every call is a no-op without it.

type ClarityFn = (...args: unknown[]) => void;

function clarity(): ClarityFn | undefined {
  if (typeof window === 'undefined') return undefined;
  return (window as unknown as { clarity?: ClarityFn }).clarity;
}

export function trackEvent(name: string) {
  try {
    clarity()?.('event', name);
  } catch {
    // analytics are optional
  }
}

export function setTag(key: string, value: string) {
  try {
    clarity()?.('set', key, value);
  } catch {
    // analytics are optional
  }
}
