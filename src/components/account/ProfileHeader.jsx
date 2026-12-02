import { formatMemberSince } from "../../utils/format";
import Avatar from "../common/Avatar";
import Badge from "../common/Badge";

export default function ProfileHeader({ profile, count, children }) {
  return (
    <section className="card phead">
      <Avatar
        name={profile?.display_name}
        src={profile?.avatar_url}
        size={72}
      />
      <div className="phead__info">
        <h1>{profile?.display_name || "Nutzer"}</h1>
        <div className="row">
          <Badge
            tone={profile?.user_type === "gewerblich" ? "primary" : "neutral"}
          >
            {profile?.user_type === "gewerblich"
              ? "Gewerblicher Nutzer"
              : "Privater Nutzer"}
          </Badge>
          {profile?.created_at && (
            <span className="muted small">
              Aktiv seit {formatMemberSince(profile.created_at)}
            </span>
          )}
          {count !== undefined && (
            <span className="muted small">
              {count} {count === 1 ? "Anzeige" : "Anzeigen"} online
            </span>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}
