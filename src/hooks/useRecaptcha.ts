// hooks/useRecaptcha.ts
import {useCallback} from "react";

declare global {
  interface Window {
    grecaptcha: any;
  }
}

export function useRecaptcha() {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

  const executeRecaptcha = useCallback(
    async (action: string): Promise<string | null> => {
      if (!window.grecaptcha) {
        console.error("reCAPTCHA not loaded");
        return null;
      }
      try {
        const token = await window.grecaptcha.execute(siteKey, {action});
        return token;
      } catch (error) {
        console.error("reCAPTCHA execution failed:", error);
        return null;
      }
    },
    [siteKey]
  );

  return {executeRecaptcha};
}
