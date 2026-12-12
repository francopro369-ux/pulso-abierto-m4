import { Link } from "react-router-dom";
import type { Crypto, Currency } from "../types/crypto";
import FavoriteButton from "./FavoriteButton";

type CryptoCardProps = {
  crypto: Crypto;
  currency: Currency;
};

function CryptoCard({ crypto, currency }: CryptoCardProps) {
  const price = crypto.price.toLocaleString("es-AR", {
    style: "currency",
    currency: currency.toUpperCase(),
  });

  return (
    <article className="crypto-card">
      <h3>{crypto.name}</h3>

      <p>{crypto.symbol}</p>

      <p className="price">
        {price} {currency.toUpperCase()}
      </p>

      <FavoriteButton id={crypto.id} />

      <Link
        to={`/criptomonedas/${crypto.id}?currency=${currency}`}
      >
        Ver detalle
      </Link>
    </article>
  );
}

export default CryptoCard;