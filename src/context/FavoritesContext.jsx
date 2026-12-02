import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "./AuthContext";
import { useToast } from "./ToastContext";
import { useRouter } from "../router";
import {
  addFavorite,
  listFavoriteIds,
  removeFavorite,
} from "../services/favoritesService";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const toast = useToast();
  const { navigate, path, search } = useRouter();
  const [ids, setIds] = useState(() => new Set());
  const userId = user?.id;

  useEffect(() => {
    let alive = true;
    if (!userId) {
      setIds(new Set());
      return;
    }
    listFavoriteIds(userId).then((list) => alive && setIds(new Set(list)));
    return () => {
      alive = false;
    };
  }, [userId]);

  const toggle = useCallback(
    async (listingId) => {
      if (!userId) {
        toast.show("Melde dich an, um Anzeigen zu merken.");
        navigate(`/anmelden?weiter=${encodeURIComponent(path + search)}`);
        return;
      }
      const wasFav = ids.has(listingId);
      setIds((prev) => {
        const next = new Set(prev);
        if (wasFav) next.delete(listingId);
        else next.add(listingId);
        return next;
      });
      const { error } = wasFav
        ? await removeFavorite(userId, listingId)
        : await addFavorite(userId, listingId);
      if (error) {
        toast.error("Das hat nicht geklappt.");
        setIds((prev) => {
          const next = new Set(prev);
          if (wasFav) next.add(listingId);
          else next.delete(listingId);
          return next;
        });
      }
    },
    [userId, ids, toast, navigate, path, search],
  );

  const value = useMemo(
    () => ({ ids, isFavorite: (id) => ids.has(id), toggle }),
    [ids, toggle],
  );
  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx)
    throw new Error(
      "useFavorites muss innerhalb von <FavoritesProvider> verwendet werden.",
    );
  return ctx;
}
