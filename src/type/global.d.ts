// types/global.d.ts
declare module "gsap";
interface HTMLDivElement {
  requestFullscreen?: () => void;
  mozRequestFullScreen?: () => void; // Firefox
  webkitRequestFullscreen?: () => void; // Chrome, Safari, Opera
  msRequestFullscreen?: () => void; // IE/Edge
}

declare global {
  interface Document {
    fullscreenElement: Element | null;
    webkitFullscreenElement: Element | null; // Safari
    mozFullscreenElement: Element | null; // Firefox
    msFullscreenElement: Element | null; // IE/Edge
  }
}
declare module "*.vtt" {
  const content: string;
  export default content;
}
