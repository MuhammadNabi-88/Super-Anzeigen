import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { usePageTitle } from "../hooks/usePageTitle";
import { useAsync } from "../hooks/useAsync";
import { listMyListings } from "../services/listingsService";
import ProfileHeader from "../components/account/ProfileHeader";
import MyListingItem from "../components/account/MyListingItem";
import Spinner from "../components/common/Spinner";
import EmptyState from "../components/common/EmptyState";
import Button from "../components/common/Button";

const TABS = [
  ["active", "Online"],
  ["paused", "Pausiert"],
  ["sold", "Verkauft"],
];

export default function MyListingsPage() {
  const { user, profile } = useAuth();
  usePageTitle("Meine Anzeigen");
  const [tab, setTab] = useState("active");
  const { data, loading, reload } = useAsync(
    () => listMyListings(user.id),
    [user.id],
  );
  const all = data?.data || [];
  // "Online" zählt aktive und reservierte Anzeigen
  const inTab = (l, t) =>
    t === "active" ? ["active", "reserved"].includes(l.status) : l.status === t;
  const shown = all.filter((l) => inTab(l, tab));

  return (
    <div className="container container--narrow page stack">
      <ProfileHeader
        profile={profile}
        count={all.filter((l) => inTab(l, "active")).length}
      >
        <Button to="/inserieren" icon="plus">
          Neue Anzeige
        </Button>
      </ProfileHeader>
      <div className="tabs" role="tablist" aria-label="Status">
        {TABS.map(([v, l]) => (
          <button
            key={v}
            role="tab"
            aria-selected={tab === v}
            className={`chip ${tab === v ? "is-active" : ""}`}
            onClick={() => setTab(v)}
          >
            {l} ({all.filter((x) => inTab(x, v)).length})
          </button>
        ))}
      </div>
      {loading ? (
        <Spinner />
      ) : shown.length === 0 ? (
        <EmptyState
          emoji="📦"
          title={
            tab === "active"
              ? "Noch Schätze im Keller?"
              : "Hier ist noch nichts"
          }
          text={
            tab === "active" ? "Jetzt einfach und kostenlos inserieren." : ""
          }
          action={
            tab === "active" && (
              <Button to="/inserieren">Anzeige aufgeben</Button>
            )
          }
        />
      ) : (
        shown.map((l) => (
          <MyListingItem key={l.id} listing={l} onChanged={reload} />
        ))
      )}
    </div>
  );
}
