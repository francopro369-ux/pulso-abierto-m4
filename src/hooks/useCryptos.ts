import { useEffect, useState } from "react";
import { getCryptos } from "../services/cryptoService";
import type { Crypto, Currency, AppStatus } from "../types/crypto";

type CryptoResult = {
  currency: Currency;
  requestKey: number;
  cryptos: Crypto[];
  errorMessage: string;
};

export function useCryptos(currency: Currency) {
  const [result, setResult] = useState<CryptoResult | null>(null);
  const [requestKey, setRequestKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCryptos() {
      try {
        const data = await getCryptos(
          currency,
          controller.signal
        );

        if (!controller.signal.aborted) {
          setResult({
            currency,
            requestKey,
            cryptos: data,
            errorMessage: "",
          });
        }
      } catch {
        if (!controller.signal.aborted) {
          setResult({
            currency,
            requestKey,
            cryptos: [],
            errorMessage:
              "No se pudieron cargar las cotizaciones. Intentá nuevamente.",
          });
        }
      }
    }

    loadCryptos();

    return () => controller.abort();
  }, [currency, requestKey]);

  const currentResult =
    result?.currency === currency &&
    result?.requestKey === requestKey
      ? result
      : null;

  const cryptos = currentResult?.cryptos ?? [];
  const errorMessage = currentResult?.errorMessage ?? "";

  let status: AppStatus = "loading";

  if (currentResult) {
    if (errorMessage) {
      status = "error";
    } else if (cryptos.length === 0) {
      status = "empty";
    } else {
      status = "success";
    }
  }

  function retry() {
    setRequestKey((previous) => previous + 1);
  }

  return { cryptos, status, errorMessage, retry };
}