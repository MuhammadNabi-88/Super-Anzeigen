import { useAuth } from "../context/AuthContext";
import { usePageTitle } from "../hooks/usePageTitle";
import { useAsync } from "../hooks/useAsync";
import { getListing } from "../services/listingsService";
import ListingForm from "../components/create/ListingForm";
import Spinner from "../components/common/Spinner";
import EmptyState from "../components/common/EmptyState";
import Button from "../components/common/Button";

export default function EditListingPage({ params }) {
  const { user } = useAuth();
  usePageTitle("Anzeige bearbeiten");
  const { data, loading } = useAsync(() => getListing(params.id), [params.id]);
  const listing = data?.data;
  if (loading) return <Spinner fullPage />;
  if (!listing || listing.user_id !== user.id) {
    return (
      <div className="container page">
        <EmptyState
          emoji="🔒"
          title="Keine Berechtigung"
          text="Du kannst nur deine eigenen Anzeigen bearbeiten."
          action={<Button to="/meine-anzeigen">Meine Anzeigen</Button>}
        />
      </div>
    );
  }
  return (
    <div className="container container--narrow page">
      <h1 className="page-title">Anzeige bearbeiten</h1>
      <ListingForm listing={listing} />
    </div>
  );
}
