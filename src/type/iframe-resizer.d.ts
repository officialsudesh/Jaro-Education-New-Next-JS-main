// types/iframe-resizer.d.ts

export {}; // Required to make it a module

declare global {
  interface Window {
    iFrameResize?: (
      options: {
        log?: boolean;
        checkOrigin?: boolean;
        heightCalculationMethod?: string;
        resizedCallback?: () => void;
        [key: string]: unknown;
      },
      target: string | HTMLElement | (string | HTMLElement)[]
    ) => void;
  }
}
