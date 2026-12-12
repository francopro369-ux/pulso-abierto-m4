import { afterEach, expect, test, vi } from "vitest";
import { getCryptos } from "../services/cryptoService";

afterEach(() => {
  vi.unstubAllGlobals();
});

test("devuelve las criptomonedas con sus datos organizados", async () => {
  const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
    new Response(
      JSON.stringify({
        bitcoin: { usd: 50000 },
        ethereum: { usd: 3000 },
        solana: { usd: 150 },
      }),
      {
        status: 200,
      }
    )
  );

  vi.stubGlobal("fetch", fetchMock);

  const result = await getCryptos("usd");

  expect(result).toEqual([
    {
      id: "bitcoin",
      name: "Bitcoin",
      symbol: "BTC",
      price: 50000,
    },
    {
      id: "ethereum",
      name: "Ethereum",
      symbol: "ETH",
      price: 3000,
    },
    {
      id: "solana",
      name: "Solana",
      symbol: "SOL",
      price: 150,
    },
  ]);

  const url = new URL(
    String(fetchMock.mock.calls[0][0])
  );

  expect(url.searchParams.get("vs_currencies")).toBe("usd");

  expect(url.searchParams.get("ids")).toBe(
    "bitcoin,ethereum,solana"
  );
});

test("detecta una respuesta HTTP incorrecta", async () => {
  const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
    new Response(null, {
      status: 500,
    })
  );

  vi.stubGlobal("fetch", fetchMock);

  await expect(
    getCryptos("usd")
  ).rejects.toThrow(
    "No se pudieron obtener las cotizaciones"
  );
});