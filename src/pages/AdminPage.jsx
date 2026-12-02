import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { usePageTitle } from "../hooks/usePageTitle";
import { useAsync } from "../hooks/useAsync";
import {
  adminCloseReport,
  adminSetListingStatus,
  listOpenReports,
} from "../services/reportsService";
import { formatDate } from "../utils/format";
import { Link } from "../router";
import Button from "../components/common/Button";
import Spinner from "../components/common/Spinner";
import EmptyState from "../components/common/EmptyState";

export default function AdminPage() {
  const { isAdmin, profile } = useAuth();
  const toast = useToast();
  usePageTitle("Admin");
  const { data, loading, reload } = useAsync(() => listOpenReports(), []);
  if (!profile) return <Spinner fullPage />;
  if (!isAdmin)
    return (
      <div className="container page">
        <EmptyState emoji="🔒" title="Kein Zugriff" />
      </div>
    );

  const act = async (fn, msg) => {
    const { error } = await fn();
    if (error) return toast.error("Aktion fehlgeschlagen.");
    toast.success(msg);
    reload();
  };
  const reports = data?.data || [];

  return (
    <div className="container container--narrow page stack">
      <h1>Gemeldete Anzeigen</h1>
      {loading ? (
        <Spinner />
      ) : reports.length === 0 ? (
        <EmptyState emoji="✅" title="Keine offenen Meldungen" />
      ) : (
        reports.map((r) => (
          <article key={r.id} className="card stack">
            <div className="row row--between">
              <strong>{r.reason}</strong>
              <span className="muted small">{formatDate(r.created_at)}</span>
            </div>
            {r.details && <p>{r.details}</p>}
            {r.listings ? (
              <p>
                Anzeige:{" "}
                <Link to={`/anzeige/${r.listings.id}`}>{r.listings.title}</Link>{" "}
                ({r.listings.city}, Status: {r.listings.status})
              </p>
            ) : (
              <p className="muted">Anzeige existiert nicht mehr.</p>
            )}
            <div className="row">
              {r.listings && (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() =>
                    act(
                      () => adminSetListingStatus(r.listings.id, "blocked"),
                      "Anzeige gesperrt.",
                    )
                  }
                >
                  Anzeige sperren
                </Button>
              )}
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  act(() => adminCloseReport(r.id), "Meldung geschlossen.")
                }
              >
                Meldung schließen
              </Button>
            </div>
          </article>
        ))
      )}
    </div>
  );
}
