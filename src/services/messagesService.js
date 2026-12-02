import { supabase } from "../lib/supabaseClient";
import { normalizeListing } from "./listingsService";

const CONV =
  "id,listing_id,buyer_id,seller_id,last_message_at,listings(id,title,price,price_type,listing_images(url,position)),buyer:profiles!buyer_id(id,display_name,avatar_url),seller:profiles!seller_id(id,display_name,avatar_url)";

export async function listConversations() {
  const { data, error } = await supabase
    .from("conversations")
    .select(CONV)
    .order("last_message_at", { ascending: false });
  return {
    data: (data || []).map((c) => ({
      ...c,
      listing: normalizeListing(c.listings),
    })),
    error,
  };
}

export async function getMessages(conversationId) {
  return supabase
    .from("messages")
    .select("id,sender_id,body,created_at,read_at")
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true });
}

export const sendMessage = (conversationId, senderId, body) =>
  supabase
    .from("messages")
    .insert({
      conversation_id: conversationId,
      sender_id: senderId,
      body: body.trim(),
    })
    .select("id,sender_id,body,created_at,read_at")
    .single();

// Erste Nachricht an einen Verkäufer: Unterhaltung finden oder neu anlegen, dann senden
export async function startConversation({
  listingId,
  sellerId,
  buyerId,
  body,
}) {
  let { data: conv } = await supabase
    .from("conversations")
    .select("id")
    .eq("listing_id", listingId)
    .eq("buyer_id", buyerId)
    .maybeSingle();
  if (!conv) {
    const res = await supabase
      .from("conversations")
      .insert({ listing_id: listingId, seller_id: sellerId, buyer_id: buyerId })
      .select("id")
      .single();
    if (res.error) return { error: res.error };
    conv = res.data;
  }
  const { error } = await sendMessage(conv.id, buyerId, body);
  return { data: conv, error };
}

// ---- Ungelesen-Status: alle Anzeigen (Header, Chat-Tab, Liste) aktualisieren sich über dieses Ereignis ----
export const UNREAD_EVENT = "sa:unread-changed";
export const notifyUnread = () => window.dispatchEvent(new Event(UNREAD_EVENT));

// Markiert alle fremden Nachrichten der Unterhaltung als gelesen und aktualisiert danach alle Badges
export async function markRead(conversationId) {
  const res = await supabase.rpc("mark_conversation_read", {
    p_conversation: conversationId,
  });
  notifyUnread();
  return res;
}

// Ungelesene (fremde) Nachrichten, gezählt pro Unterhaltung: { [conversationId]: anzahl }
export async function countUnreadByConversation(userId) {
  const { data } = await supabase
    .from("messages")
    .select("conversation_id")
    .is("read_at", null)
    .neq("sender_id", userId);
  const map = {};
  (data || []).forEach((m) => {
    map[m.conversation_id] = (map[m.conversation_id] || 0) + 1;
  });
  return map;
}

export async function countUnread(userId) {
  const map = await countUnreadByConversation(userId);
  return Object.values(map).reduce((a, b) => a + b, 0);
}

// Neue/geänderte Nachrichten live melden (Realtime), z. B. um das Badge sofort zu aktualisieren
export function subscribeToUnread(onChange) {
  const channel = supabase
    .channel(`unread:${Math.random().toString(36).slice(2)}`)
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "messages" },
      onChange,
    )
    .subscribe();
  return () => supabase.removeChannel(channel);
}

// Live-Updates (Supabase Realtime). Gibt eine Funktion zum Abmelden zurück.
export function subscribeToMessages(conversationId, onInsert) {
  const channel = supabase
    .channel(`messages:${conversationId}`)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "messages",
        filter: `conversation_id=eq.${conversationId}`,
      },
      (payload) => onInsert(payload.new),
    )
    .subscribe();
  return () => supabase.removeChannel(channel);
}
