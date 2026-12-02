import { usePageTitle } from "../hooks/usePageTitle";
import ListingForm from "../components/create/ListingForm";

export default function CreateListingPage() {
  usePageTitle("Anzeige aufgeben");
  return (
    <div className="container container--narrow page">
      <h1 className="page-title">Anzeige aufgeben</h1>
      <p className="muted" style={{ marginTop: -8, marginBottom: 20 }}>
        Kostenlos und in unter 2 Minuten. Du kannst bis zu 10 Fotos hinzufügen.
      </p>
      <ListingForm />
    </div>
  );
}
