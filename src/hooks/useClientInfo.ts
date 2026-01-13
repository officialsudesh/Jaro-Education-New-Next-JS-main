import { useEffect, useState } from "react";
import * as UAParser from "ua-parser-js";

export interface ClientInfo {
  browser_name: string;
  browser_version: string;
  os_name: string;
  os_version: string;
  device_type: string; // "mobile", "tablet", or "desktop"
  screenWidth: number;
  screenHeight: number;
  ip_address?: string;
  userAgent: string;
  screen_resolution: string;
}

export function useClientInfo() {
  const [info, setInfo] = useState<ClientInfo>({
    browser_name: "",
    browser_version: "",
    os_name: "",
    os_version: "",
    device_type: "",
    screenWidth: 0,
    screenHeight: 0,
    userAgent: "",
    screen_resolution: "",
  });

  useEffect(() => {
    const parser = new UAParser.UAParser();
    const result = parser.getResult();
    const screenWidth = window.screen.width;
    const screenHeight = window.screen.height;

setInfo({
          browser_name: result.browser.name || "",
          browser_version: result.browser.version || "",
          os_name: result.os.name || "",
          os_version: result.os.version || "",
          device_type: result.device.type || "desktop",
          screenWidth,
          screenHeight,
          screen_resolution: `${screenWidth} X ${screenHeight}`,
          userAgent: navigator.userAgent,
        })

    // fetch("/api/get-ip", {
    //   headers: {
    //     Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_ACCESS_TOKEN}`,
    //   },
    // })
    //   .then((r) => r.json())
    //   .then(({ ip_address }) => {
    //     setInfo({
    //       browser_name: result.browser.name || "",
    //       browser_version: result.browser.version || "",
    //       os_name: result.os.name || "",
    //       os_version: result.os.version || "",
    //       device_type: result.device.type || "desktop",
    //       screenWidth,
    //       screenHeight,
    //       screen_resolution: `${screenWidth} X ${screenHeight}`,
    //       ip_address,
    //       userAgent: navigator.userAgent,
    //     });
    //   })
    //   .catch(() => {
    //     setInfo((prev) => ({
    //       ...prev,
    //       browser_name: result.browser.name || "",
    //       browser_version: result.browser.version || "",
    //       os_name: result.os.name || "",
    //       os_version: result.os.version || "",
    //       device_type: result.device.type || "desktop",
    //       screenWidth,
    //       screenHeight,
    //       screen_resolution: `${screenWidth} X ${screenHeight}`,
    //       userAgent: navigator.userAgent,
    //     }));
    //   });
  }, []);

  return info;
}
