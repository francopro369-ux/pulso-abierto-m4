import { useState } from "react";
import type { Currency } from "../types/crypto";

import QueryControls from "../components/QueryControls";
import CryptoList from "../components/CryptoList";
import StatusMessage from "../components/StatusMessage";

import { useFavoritesStore } from "../store/favoritesStore";
import { useCryptos } from "../hooks/useCryptos";
import { querySchema } from "../schemas/querySchema";

function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  const [selectedCurrency, setSelectedCurrency] =
    useState<Currency>("usd");

  const [currency, setCurrency] =
    useState<Currency>("usd");

  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [formError, setFormError] = useState("");

  const favorites = useFavoritesStore(
    (state) => state.favorites
  );

  const { cryptos, status, errorMessage, retry } =
    useCryptos(currency);

  function handleSubmit() {
  const result = querySchema.safeParse({
    searchTerm,
    currency: selectedCurrency,
  });

  if (!result.success) {
    setFormError(result.error.issues[0].message);
    return;
  }

  setFormError("");
  setSubmittedSearch(result.data.searchTerm);

  if (currency !== result.data.currency) {
    setCurrency(result.data.currency);
    retry();
  } else if (submittedSearch === result.data.searchTerm) {
    retry();
  }
}
  function handleClear() {
    setSearchTerm("");
    setSubmittedSearch("");
    setOnlyFavorites(false);
    setSelectedCurrency(currency);
    setFormError("");
  }

  const filteredCryptos = cryptos.filter((crypto) => {
    const search = submittedSearch.toLowerCase();

    const matchesSearch =
      crypto.name.toLowerCase().includes(search) ||
      crypto.symbol.toLowerCase().includes(search);

    const matchesFavorites =
      !onlyFavorites || favorites.includes(crypto.id);

    return matchesSearch && matchesFavorites;
  });

  return (
    <main className="container">
      <section className="intro">
        <h1>Cotizaciones de criptomonedas</h1>

        <p>
          Consultá los precios de tus criptomonedas
          y guardá tus favoritas.
        </p>
      </section>

      <QueryControls
        searchTerm={searchTerm}
        currency={selectedCurrency}
        onlyFavorites={onlyFavorites}
        onSearchChange={setSearchTerm}
        onCurrencyChange={setSelectedCurrency}
        onFavoritesChange={setOnlyFavorites}
        onSubmit={handleSubmit}
        onClear={handleClear}
      />

      {formError && (
        <p className="form-error" role="alert">
          {formError}
        </p>
      )}

      <section className="results">
        <h2>Resultados</h2>

        <p>Favoritos: {favorites.length}</p>

        {status === "loading" && (
          <StatusMessage
            type="loading"
            message="Cargando cotizaciones..."
          />
        )}

        {status === "error" && (
          <StatusMessage
            type="error"
            message={errorMessage}
            onRetry={retry}
          />
        )}

        {status === "empty" && (
          <StatusMessage
            type="empty"
            message="No se encontraron cotizaciones."
          />
        )}

        {status === "success" && (
          <>
            <p>Resultados encontrados: {filteredCryptos.length}</p>

            {filteredCryptos.length === 0 ? (
              <StatusMessage
                type="empty"
                message="No se encontraron criptomonedas."
              />
            ) : (
              <CryptoList
                cryptos={filteredCryptos}
                currency={currency}
              />
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default HomePage;