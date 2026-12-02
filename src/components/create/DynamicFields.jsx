import { getSchema } from "../../data/fieldSchemas";
import Field from "../common/Field";

// Rendert die Zusatzfelder passend zur Kategorie (Auto, Job, Immobilie …) aus dem Schema
export default function DynamicFields({ kind, values, onChange, errors = {} }) {
  const schema = getSchema(kind);
  const set = (key, v) => onChange({ ...values, [key]: v });

  return (
    <div className="form-grid">
      {schema.map((f) => {
        const v = values[f.key] ?? (f.type === "checkbox" ? false : "");
        if (f.type === "checkbox") {
          return (
            <label key={f.key} className="check">
              <input
                type="checkbox"
                checked={Boolean(v)}
                onChange={(e) => set(f.key, e.target.checked)}
              />{" "}
              {f.label}
            </label>
          );
        }
        return (
          <Field
            key={f.key}
            label={f.label}
            required={f.required}
            error={errors[f.key]}
          >
            {(id) => {
              if (f.type === "select")
                return (
                  <select
                    id={id}
                    className="select"
                    value={v}
                    onChange={(e) => set(f.key, e.target.value)}
                  >
                    <option value="">Bitte wählen</option>
                    {f.options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                );
              const input = (
                <input
                  id={id}
                  className="input"
                  type={
                    f.type === "number"
                      ? "number"
                      : f.type === "date"
                        ? "date"
                        : "text"
                  }
                  inputMode={f.type === "number" ? "decimal" : undefined}
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  placeholder={f.placeholder}
                  value={v}
                  onChange={(e) => set(f.key, e.target.value)}
                />
              );
              return f.suffix && f.type === "number" ? (
                <div className="input-suffix">
                  {input}
                  <span>{f.suffix}</span>
                </div>
              ) : (
                input
              );
            }}
          </Field>
        );
      })}
    </div>
  );
}
