export default function EmptyState({ emoji = "📭", title, text, action }) {
  return (
    <div className="empty">
      <div className="empty__emoji" aria-hidden="true">
        {emoji}
      </div>
      <h3>{title}</h3>
      {text && <p className="muted">{text}</p>}
      {action && <div className="empty__action">{action}</div>}
    </div>
  );
}
