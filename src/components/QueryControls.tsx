import type { Currency } from "../types/crypto";

type QueryControlsProps = {
  searchTerm: string;
  currency: Currency;
  onlyFavorites: boolean;
  onSearchChange: (value: string) => void;
  onCurrencyChange: (value: Currency) => void;
  onFavoritesChange: (value: boolean) => void;
  onSubmit: () => void;
  onClear: () => void;
};

function QueryControls({
  searchTerm,
  currency,
  onlyFavorites,
  onSearchChange,
  onCurrencyChange,
  onFavoritesChange,
  onSubmit,
  onClear,
}: QueryControlsProps) {
  return (
    <form
      className="query-controls"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="field">
        <label htmlFor="search">Buscar criptomoneda</label>

        <input
          id="search"
          type="text"
          placeholder="Bitcoin, Ethereum..."
          value={searchTerm}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
        />
      </div>

      <div className="field">
        <label htmlFor="currency">Moneda</label>

        <select
          id="currency"
          value={currency}
          onChange={(event) =>
            onCurrencyChange(event.target.value as Currency)
          }
        >
          <option value="usd">Dólar (USD)</option>
          <option value="eur">Euro (EUR)</option>
          <option value="ars">Peso argentino (ARS)</option>
        </select>
      </div>

      <label className="checkbox">
        <input
          type="checkbox"
          checked={onlyFavorites}
          onChange={(event) =>
            onFavoritesChange(event.target.checked)
          }
        />
        Mostrar solo favoritos
      </label>

      <div className="form-buttons">
        <button type="submit">Consultar</button>

        <button type="button" onClick={onClear}>
          Limpiar
        </button>
      </div>
    </form>
  );
}

export default QueryControls;