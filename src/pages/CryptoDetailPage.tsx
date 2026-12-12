import {
  useParams,
  useSearchParams,
  Link,
} from "react-router-dom";

import type { Currency } from "../types/crypto";
import { useFavoritesStore } from "../store/favoritesStore";
import { useCryptos } from "../hooks/useCryptos";
import StatusMessage from "../components/StatusMessage";
import FavoriteButton from "../components/FavoriteButton";

type CryptoDetailProps = {
  id: string;
  currency: Currency;
};

function CryptoDetail({ id, currency }: CryptoDetailProps) {
  const { cryptos, status, errorMessage, retry } =
    useCryptos(currency);

  const isFavorite = useFavoritesStore(
    (state) => state.favorites.includes(id)
  );

  const crypto = cryptos.find((item) => item.id === id);

  return (
    <main className="container">
      <Link to="/">Volver al inicio</Link>

      <h1>Detalle de criptomoneda</h1>

      {status === "loading" && (
        <StatusMessage
          type="loading"
          message="Cargando información..."
        />
      )}

      {status === "error" && (
        <StatusMessage
          type="error"
          message={errorMessage}
          onRetry={retry}
        />
      )}

      {status === "empty" ||
      (status === "success" && !crypto) ? (
        <StatusMessage
          type="empty"
          message="No se encontró la criptomoneda."
        />
      ) : null}

      {status === "success" && crypto && (
        <article className="crypto-detail">
          <h2>{crypto.name}</h2>

          <p>Símbolo: {crypto.symbol}</p>

          <p>
            Cotización: {crypto.price.toLocaleString("es-AR")}{" "}
            {currency.toUpperCase()}
          </p>

          <p>
            {isFavorite
              ? "Esta criptomoneda es favorita."
              : "Esta criptomoneda no es favorita."}
          </p>

          <FavoriteButton id={id} />
        </article>
      )}
    </main>
  );
}

function CryptoDetailPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const selectedCurrency = searchParams.get("currency");

  const currency: Currency =
    selectedCurrency === "eur" || selectedCurrency === "ars"
      ? selectedCurrency
      : "usd";

  if (!id || !["bitcoin", "ethereum", "solana"].includes(id)) {
    return (
      <main className="container">
        <h1>Criptomoneda no encontrada</h1>
        <Link to="/">Volver al inicio</Link>
      </main>
    );
  }

  return (
    <CryptoDetail
      key={`${id}-${currency}`}
      id={id}
      currency={currency}
    />
  );
}

export default CryptoDetailPage;