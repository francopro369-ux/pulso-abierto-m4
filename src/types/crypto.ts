export type Crypto = {
  id: string;
  name: string;
  symbol: string;
  price: number;
};

export type Currency = "usd" | "eur" | "ars";

export type AppStatus =
  | "loading"
  | "success"
  | "error"
  | "empty";

export type CoinGeckoResponse = {
  [id: string]: {
    [currency: string]: number;
  };
};