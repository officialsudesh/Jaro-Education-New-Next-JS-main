// types/nprogress.d.ts
declare module "nprogress" {
  const NProgress: {
    start: () => void;
    done: () => void;
    inc: () => void;
    set: (n: number) => void;
    configure: (options: {
      minimum?: number;
      easing?: string;
      speed?: number;
      trickle?: boolean;
      trickleSpeed?: number;
      showSpinner?: boolean;
      parent?: string;
      template?: string;
    }) => void;
    status: null | number;
  };

  export default NProgress;
}
