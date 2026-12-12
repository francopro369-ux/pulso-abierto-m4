import type { Crypto, Currency } from "../types/crypto";
import CryptoCard from "./CryptoCard";

type CryptoListProps = {
  cryptos: Crypto[];
  currency: Currency;
};

function CryptoList({ cryptos, currency }: CryptoListProps) {
  return (
    <div className="crypto-list">
      {cryptos.map((crypto) => (
        <CryptoCard
          key={crypto.id}
          crypto={crypto}
          currency={currency}
        />
      ))}
    </div>
  );
}

export default CryptoList;