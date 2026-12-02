import Icon from "../common/Icon";

export default function ViewToggle({ value, onChange }) {
  return (
    <div className="vtoggle" role="group" aria-label="Ansicht">
      <button
        className={value === "list" ? "is-active" : ""}
        aria-pressed={value === "list"}
        onClick={() => onChange("list")}
        aria-label="Listenansicht"
      >
        <Icon name="list" size={18} />
      </button>
      <button
        className={value === "grid" ? "is-active" : ""}
        aria-pressed={value === "grid"}
        onClick={() => onChange("grid")}
        aria-label="Rasteransicht"
      >
        <Icon name="grid" size={18} />
      </button>
    </div>
  );
}
