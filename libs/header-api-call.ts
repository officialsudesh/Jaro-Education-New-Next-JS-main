let menuCache: any = null;
let menuCacheTimestamp: number | null = null;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export const getMenuData = async () => {
  const now = Date.now();
  if (menuCache && menuCacheTimestamp && now - menuCacheTimestamp < CACHE_TTL) {
    return menuCache;
  }

  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}header-nav`, {
    method: "POST",
  });

  if (!res.ok) throw new Error("Failed to fetch menu");

  const data = await res.json();
  menuCache = data;
  menuCacheTimestamp = now;
  return data;
};
