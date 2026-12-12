import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";

import HomePage from "../pages/HomePage";
import { getCryptos } from "../services/cryptoService";
import { useFavoritesStore } from "../store/favoritesStore";

vi.mock("../services/cryptoService", () => ({
  getCryptos: vi.fn(),
}));

const cryptos = [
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
];

beforeEach(() => {
  vi.mocked(getCryptos).mockReset();

  localStorage.clear();

  useFavoritesStore.setState({
    favorites: [],
  });
});

test("muestra la carga y luego las criptomonedas", async () => {
  vi.mocked(getCryptos).mockResolvedValue(cryptos);

  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>
  );

  expect(
    screen.getByText("Cargando cotizaciones...")
  ).toBeInTheDocument();

  expect(
    await screen.findByRole("heading", {
      name: "Bitcoin",
    })
  ).toBeInTheDocument();

  expect(
    screen.getByRole("heading", {
      name: "Ethereum",
    })
  ).toBeInTheDocument();
});

test("muestra un mensaje cuando no hay cotizaciones", async () => {
  vi.mocked(getCryptos).mockResolvedValue([]);

  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>
  );

  expect(
    await screen.findByText(
      "No se encontraron cotizaciones."
    )
  ).toBeInTheDocument();
});

test("muestra un error y permite reintentar la consulta", async () => {
  const user = userEvent.setup();

  vi.mocked(getCryptos)
    .mockRejectedValueOnce(new Error("Error de conexión"))
    .mockResolvedValueOnce(cryptos);

  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>
  );

  expect(
    await screen.findByRole("alert")
  ).toHaveTextContent(
    "No se pudieron cargar las cotizaciones"
  );

  const retryButton = screen.getByRole("button", {
    name: "Reintentar",
  });

  await user.click(retryButton);

  expect(
    await screen.findByRole("heading", {
      name: "Bitcoin",
    })
  ).toBeInTheDocument();

  expect(
    screen.queryByRole("alert")
  ).not.toBeInTheDocument();
});