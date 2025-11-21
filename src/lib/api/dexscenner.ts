export async function getDexPairs(chain?: string) {
  const url = chain
    ? `https://api.dexscreener.com/latest/dex/pairs/${chain}`
    : `https://api.dexscreener.com/latest/dex/pairs`;

  const res = await fetch(url, {
    next: { revalidate: 20 }, // ISR: refresh every 20 sec
  });

  if (!res.ok) throw new Error("Failed to fetch DexScreener data");

  const data = await res.json();
  return data.pairs; // DexScreener returns { pairs: [...] }
}
