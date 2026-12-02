import CityDatalist from "../common/CityDatalist";
import Field from "../common/Field";

export default function LocationFields({
  postalCode,
  city,
  onChange,
  errors = {},
}) {
  return (
    <div className="form-grid form-grid--loc">
      <Field label="PLZ" error={errors.postal_code}>
        {(id) => (
          <input
            id={id}
            className="input"
            inputMode="numeric"
            maxLength={5}
            placeholder="70173"
            value={postalCode}
            onChange={(e) =>
              onChange({ postal_code: e.target.value.replace(/\D/g, "") })
            }
            autoComplete="postal-code"
          />
        )}
      </Field>
      <Field label="Ort" required error={errors.city}>
        {(id) => (
          <input
            id={id}
            className="input"
            list="create-orte"
            placeholder="z. B. Stuttgart"
            value={city}
            onChange={(e) => onChange({ city: e.target.value })}
            autoComplete="address-level2"
          />
        )}
      </Field>
      <CityDatalist id="create-orte" />
    </div>
  );
}
