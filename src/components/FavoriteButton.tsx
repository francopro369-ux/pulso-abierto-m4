import { useFavoritesStore } from "../store/favoritesStore";

type FavoriteButtonProps = {
  id: string;
};

function FavoriteButton({ id }: FavoriteButtonProps) {
  const isFavorite = useFavoritesStore(
    (state) => state.favorites.includes(id)
  );

  const toggleFavorite = useFavoritesStore(
    (state) => state.toggleFavorite
  );

  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      onClick={() => toggleFavorite(id)}
    >
      {isFavorite
        ? "Quitar de favoritos"
        : "Agregar a favoritos"}
    </button>
  );
}

export default FavoriteButton;