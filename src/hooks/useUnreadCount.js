import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "../router";
import {
  UNREAD_EVENT,
  countUnreadByConversation,
  subscribeToUnread,
} from "../services/messagesService";

// Ungelesene Nachrichten: { total, byConv }. Aktualisiert sich bei Seitenwechsel, nach "gelesen",
// bei neuen Nachrichten (Realtime), beim Zurückkehren zum Tab und alle 30 Sekunden.
export function useUnread() {
  const { user } = useAuth();
  const { path } = useRouter();
  const userId = user?.id;
  const [byConv, setByConv] = useState({});

  const refresh = useCallback(() => {
    if (!userId) return setByConv({});
    countUnreadByConversation(userId).then(setByConv);
  }, [userId]);

  useEffect(() => {
    refresh();
  }, [refresh, path]);

  useEffect(() => {
    if (!userId) return;
    window.addEventListener(UNREAD_EVENT, refresh);
    window.addEventListener("focus", refresh);
    const off = subscribeToUnread(refresh);
    const timer = setInterval(refresh, 30000);
    return () => {
      window.removeEventListener(UNREAD_EVENT, refresh);
      window.removeEventListener("focus", refresh);
      off();
      clearInterval(timer);
    };
  }, [userId, refresh]);

  const total = Object.values(byConv).reduce((a, b) => a + b, 0);
  return { total, byConv };
}

// Nur die Gesamtzahl (Header, Mobile-Leiste)
export const useUnreadCount = () => useUnread().total;
