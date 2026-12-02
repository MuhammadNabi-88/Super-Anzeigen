import { useEffect } from "react";
import { useRouter } from "./RouterContext";
import { matchPath } from "./matchPath";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/common/Spinner";

// routes: [{ path, component, protected? }]
export default function Routes({ routes, fallback: Fallback }) {
  const { path, search, navigate } = useRouter();
  const { user, loading } = useAuth();

  let match = null;
  for (const r of routes) {
    const params = matchPath(r.path, path);
    if (params) {
      match = { route: r, params };
      break;
    }
  }
  const needsLogin = Boolean(match?.route.protected) && !loading && !user;

  useEffect(() => {
    if (needsLogin)
      navigate(`/anmelden?weiter=${encodeURIComponent(path + search)}`, {
        replace: true,
      });
  }, [needsLogin, navigate, path, search]);

  if (!match) return <Fallback />;
  if (match.route.protected && (loading || !user)) return <Spinner fullPage />;
  const Page = match.route.component;
  return <Page params={match.params} />;
}
