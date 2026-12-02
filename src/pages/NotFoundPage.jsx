import { usePageTitle } from "../hooks/usePageTitle";
import EmptyState from "../components/common/EmptyState";
import Button from "../components/common/Button";

export default function NotFoundPage() {
  usePageTitle("Seite nicht gefunden");
  return (
    <div className="container page">
      <EmptyState
        emoji="🧭"
        title="Diese Seite gibt es nicht"
        text="Der Link ist vielleicht veraltet oder falsch geschrieben."
        action={<Button to="/">Zur Startseite</Button>}
      />
    </div>
  );
}
