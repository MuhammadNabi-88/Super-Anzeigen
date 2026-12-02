import { useEffect, useRef, useState } from "react";

// Lädt Daten über eine async-Funktion neu, sobald sich "deps" ändern. Verwirft veraltete Antworten.
export function useAsync(fn, deps) {
  const [state, setState] = useState({
    data: null,
    error: null,
    loading: true,
  });
  const run = useRef(0);

  const reload = () => {
    const id = ++run.current;
    setState((s) => ({ ...s, loading: true }));
    Promise.resolve(fn())
      .then(
        (res) =>
          id === run.current &&
          setState({ data: res, error: res?.error || null, loading: false }),
      )
      .catch(
        (error) =>
          id === run.current && setState({ data: null, error, loading: false }),
      );
  };

  useEffect(() => {
    reload();
    return () => {
      run.current++;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { ...state, reload };
}
