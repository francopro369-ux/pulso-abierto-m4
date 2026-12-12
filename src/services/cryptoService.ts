import type {
  Crypto,
  Currency,
  CoinGeckoResponse,
} from "../types/crypto";

const cryptos = [
  { id: "bitcoin", name: "Bitcoin", symbol: "BTC" },
  { id: "ethereum", name: "Ethereum", symbol: "ETH" },
  { id: "solana", name: "Solana", symbol: "SOL" },
];

export async function getCryptos(
  currency: Currency,
  signal?: AbortSignal
): Promise<Crypto[]> {
  const url = new URL(
    "https://api.coingecko.com/api/v3/simple/price"
  );

  url.searchParams.set("ids", "bitcoin,ethereum,solana");
  url.searchParams.set("vs_currencies", currency);

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("No se pudieron obtener las cotizaciones");
  }

  const data: CoinGeckoResponse = await response.json();

  const results: Crypto[] = [];

  for (const crypto of cryptos) {
    const price = data[crypto.id]?.[currency];

    if (typeof price === "number" && Number.isFinite(price)) {
      results.push({
        id: crypto.id,
        name: crypto.name,
        symbol: crypto.symbol,
        price: price,
      });
    }
  }

  return results;
}