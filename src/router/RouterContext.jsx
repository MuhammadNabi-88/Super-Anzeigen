import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const RouterContext = createContext(null);

const read = () => ({
  path: window.location.pathname,
  search: window.location.search,
});

export function Router({ children }) {
  const [loc, setLoc] = useState(read);

  useEffect(() => {
    const onPop = () => setLoc(read());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback(
    (to, { replace = false, scroll = true } = {}) => {
      window.history[replace ? "replaceState" : "pushState"](null, "", to);
      setLoc(read());
      if (scroll) window.scrollTo(0, 0);
    },
    [],
  );

  const value = useMemo(
    () => ({
      path: loc.path,
      search: loc.search,
      query: new URLSearchParams(loc.search),
      navigate,
    }),
    [loc, navigate],
  );
  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx)
    throw new Error("useRouter muss innerhalb von <Router> verwendet werden.");
  return ctx;
}
