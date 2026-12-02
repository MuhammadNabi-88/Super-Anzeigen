import { useAuth } from "../context/AuthContext";
import { usePageTitle } from "../hooks/usePageTitle";
import { useAsync } from "../hooks/useAsync";
import { listConversations } from "../services/messagesService";
import ConversationList from "../components/account/ConversationList";
import ChatThread from "../components/account/ChatThread";
import Spinner from "../components/common/Spinner";
import EmptyState from "../components/common/EmptyState";
import Button from "../components/common/Button";

export default function MessagesPage({ params }) {
  const { user } = useAuth();
  usePageTitle("Nachrichten");
  const { data, loading } = useAsync(
    () => listConversations(),
    [user.id, params.id],
  );
  const convs = data?.data || [];
  const active = convs.find((c) => c.id === params.id);

  return (
    <div className="container page">
      <h1 className="page-title">Nachrichten</h1>
      {loading ? (
        <Spinner />
      ) : convs.length === 0 ? (
        <EmptyState
          emoji="💬"
          title="Noch keine Nachrichten"
          text="Schreibe einem Verkäufer über „Nachricht schreiben“ bei einer Anzeige."
          action={<Button to="/s">Anzeigen ansehen</Button>}
        />
      ) : (
        <div
          className={`messages ${params.id ? "messages--thread" : "messages--list"}`}
        >
          <div className="messages__list">
            <ConversationList conversations={convs} activeId={params.id} />
          </div>
          <div className="messages__thread">
            {active ? (
              <ChatThread key={active.id} conversation={active} />
            ) : (
              <EmptyState emoji="👈" title="Wähle eine Unterhaltung" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
