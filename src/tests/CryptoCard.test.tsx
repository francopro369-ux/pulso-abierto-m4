import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test } from "vitest";
import { MemoryRouter } from "react-router-dom";

import CryptoCard from "../components/CryptoCard";
import { useFavoritesStore } from "../store/favoritesStore";

const bitcoin = {
  id: "bitcoin",
  name: "Bitcoin",
  symbol: "BTC",
  price: 50000,
};

beforeEach(() => {
  localStorage.clear();

  useFavoritesStore.setState({
    favorites: [],
  });
});

test("permite agregar y quitar una criptomoneda de favoritos", async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter>
      <CryptoCard crypto={bitcoin} currency="usd" />
    </MemoryRouter>
  );

  const addButton = screen.getByRole("button", {
    name: "Agregar a favoritos",
  });

  await user.click(addButton);

  const removeButton = screen.getByRole("button", {
    name: "Quitar de favoritos",
  });

  expect(removeButton).toBeInTheDocument();

  await user.click(removeButton);

  expect(
    screen.getByRole("button", {
      name: "Agregar a favoritos",
    })
  ).toBeInTheDocument();
});