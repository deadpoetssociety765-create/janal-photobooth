export interface CdnGsap {
  registerPlugin: (...plugins: unknown[]) => void;
  to: (target: unknown, vars: Record<string, unknown>) => unknown;
  fromTo: (
    target: unknown,
    fromVars: Record<string, unknown>,
    toVars: Record<string, unknown>,
  ) => unknown;
  timeline: (vars?: Record<string, unknown>) => {
    to: (target: unknown, vars: Record<string, unknown>, position?: string | number) => unknown;
    fromTo: (
      target: unknown,
      fromVars: Record<string, unknown>,
      toVars: Record<string, unknown>,
      position?: string | number,
    ) => unknown;
    kill: () => void;
  };
  context: (func: () => void, scope?: unknown) => { revert: () => void };
}

export interface CdnLenis {
  raf: (time: number) => void;
  scrollTo: (target: string | number | HTMLElement, options?: Record<string, unknown>) => void;
  destroy: () => void;
  on: (event: string, cb: (data: { velocity: number; scroll: number }) => void) => void;
}

declare global {
  interface Window {
    gsap?: CdnGsap;
    ScrollTrigger?: {
      refresh: () => void;
      update: () => void;
      create: (vars: Record<string, unknown>) => { kill: () => void };
    };
    Lenis?: new (options?: Record<string, unknown>) => CdnLenis;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    __THREE__?: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    __RoomEnvironment__?: any;
  }
}
