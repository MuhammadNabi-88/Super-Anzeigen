import { useState } from "react";
import { useRouter } from "../../router";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { LIMITS } from "../../config/site";
import { getKind, isLeaf } from "../../data/categories";
import { KIND_META, getSchema } from "../../data/fieldSchemas";
import { createListing, updateListing } from "../../services/listingsService";
import {
  removeImages,
  saveImageRows,
  updateImagePosition,
  uploadListingImage,
} from "../../services/imagesService";
import Field from "../common/Field";
import Button from "../common/Button";
import FormSection from "./FormSection";
import CategoryPicker from "./CategoryPicker";
import DynamicFields from "./DynamicFields";
import ImageUploader from "./ImageUploader";
import PriceFields from "./PriceFields";
import LocationFields from "./LocationFields";
import ContactFields from "./ContactFields";

const empty = {
  category_slug: "",
  title: "",
  description: "",
  offer_type: "angebot",
  price: "",
  price_type: "fixed",
  city: "",
  postal_code: "",
  attributes: {},
  shipping: false,
  contact_phone: "",
};

const fromListing = (l) => ({
  category_slug: l.category_slug,
  title: l.title,
  description: l.description,
  offer_type: l.offer_type,
  price: l.price ?? "",
  price_type: l.price_type,
  city: l.city,
  postal_code: l.postal_code || "",
  attributes: l.attributes || {},
  shipping: Boolean(l.shipping),
  contact_phone: l.contact_phone || "",
});

// Wird für "Anzeige erstellen" (listing = null) und "Anzeige bearbeiten" verwendet
export default function ListingForm({ listing = null }) {
  const { user } = useAuth();
  const { navigate } = useRouter();
  const toast = useToast();
  const [form, setForm] = useState(listing ? fromListing(listing) : empty);
  const [images, setImages] = useState(() =>
    (listing?.images || []).map((im) => ({
      id: im.id,
      url: im.url,
      existingId: im.id,
      path: im.storage_path,
    })),
  );
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");

  const kind = getKind(form.category_slug);
  const meta = KIND_META[kind];
  const patch = (p) => {
    setForm((f) => ({ ...f, ...p }));
    // Fehlermeldung verschwindet, sobald das Feld geändert wird
    setErrors((e) => {
      const next = { ...e };
      Object.keys(p).forEach((k) => delete next[k]);
      if ("category_slug" in p) delete next.category;
      if ("attributes" in p) getSchema(kind).forEach((f) => delete next[f.key]);
      return next;
    });
  };

  const pickCategory = (slug) => {
    if (!slug) return patch({ category_slug: "" }); // Oberkategorie mit Unterkategorien: erst Unterkategorie wählen
    if (slug === form.category_slug) return;
    patch({
      category_slug: slug,
      attributes: {},
      price_type: KIND_META[getKind(slug)].defaultPriceType,
      price: "",
    });
  };

  const validate = () => {
    const e = {};
    if (!form.category_slug || !isLeaf(form.category_slug))
      e.category = "Bitte wähle eine Kategorie und Unterkategorie.";
    if (form.title.trim().length < LIMITS.titleMin)
      e.title = `Der Titel braucht mindestens ${LIMITS.titleMin} Zeichen.`;
    if (form.description.trim().length < LIMITS.descMin)
      e.description = `Bitte beschreibe deine Anzeige (mindestens ${LIMITS.descMin} Zeichen).`;
    if (meta?.showPrice && ["fixed", "negotiable"].includes(form.price_type)) {
      const p = Number(String(form.price).replace(",", "."));
      if (form.price === "" || Number.isNaN(p) || p < 0)
        e.price = "Bitte gib einen gültigen Preis ein.";
    }
    if (!form.city.trim()) e.city = "Bitte gib einen Ort an.";
    if (form.postal_code && form.postal_code.length !== 5)
      e.postal_code = "Die PLZ hat 5 Ziffern.";
    for (const f of getSchema(kind))
      if (f.required && !form.attributes[f.key]) e[f.key] = "Pflichtfeld";
    setErrors(e);
    return e;
  };

  const buildPayload = () => {
    const attrs = {};
    for (const f of getSchema(kind)) {
      const v = form.attributes[f.key];
      if (v !== undefined && v !== "" && v !== false)
        attrs[f.key] = f.type === "number" ? Number(v) : v;
    }
    const priceType = meta.showPrice ? form.price_type : meta.defaultPriceType;
    const hasPrice =
      meta.showPrice && ["fixed", "negotiable"].includes(priceType);
    return {
      category_slug: form.category_slug,
      title: form.title.trim(),
      description: form.description.trim(),
      offer_type: form.offer_type,
      price: hasPrice ? Number(String(form.price).replace(",", ".")) : null,
      price_type: priceType,
      city: form.city.trim(),
      postal_code: form.postal_code || null,
      attributes: attrs,
      shipping: ["general", "free"].includes(kind) ? form.shipping : false,
      contact_phone: form.contact_phone.trim() || null,
    };
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) {
      toast.error("Bitte prüfe die markierten Felder.");
      document
        .querySelector(".field__error")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setBusy(true);
    let listingId = listing?.id;
    try {
      const payload = buildPayload();
      if (listing) {
        const { error } = await updateListing(listing.id, payload);
        if (error) throw error;
      } else {
        listingId = crypto.randomUUID();
        const { error } = await createListing({
          id: listingId,
          user_id: user.id,
          ...payload,
        });
        if (error) throw error;
      }

      // Bilder: entfernte löschen, neue hochladen (verkleinert), Reihenfolge speichern
      const keptIds = new Set(
        images.filter((i) => i.existingId).map((i) => i.existingId),
      );
      const removed = (listing?.images || []).filter(
        (im) => !keptIds.has(im.id),
      );
      if (removed.length) await removeImages(removed);

      const newRows = [];
      const toUpload = images
        .map((im, position) => ({ im, position }))
        .filter((x) => x.im.file);
      for (let n = 0; n < toUpload.length; n++) {
        setProgress(`Foto ${n + 1} von ${toUpload.length} wird hochgeladen …`);
        const { url, path } = await uploadListingImage({
          userId: user.id,
          listingId,
          file: toUpload[n].im.file,
        });
        newRows.push({ url, path, position: toUpload[n].position });
      }
      if (newRows.length) {
        const { error } = await saveImageRows(listingId, newRows);
        if (error) throw error;
      }
      const originalPos = new Map(
        (listing?.images || []).map((im, p) => [im.id, p]),
      );
      await Promise.all(
        images.map((im, position) =>
          im.existingId && originalPos.get(im.existingId) !== position
            ? updateImagePosition(im.existingId, position)
            : null,
        ),
      );

      toast.success(
        listing ? "Änderungen gespeichert." : "Deine Anzeige ist online!",
      );
      navigate(`/anzeige/${listingId}`);
    } catch (err) {
      console.error(err);
      setBusy(false);
      setProgress("");
      if (listingId && !listing) {
        toast.error(
          "Die Anzeige wurde gespeichert, aber ein Foto konnte nicht hochgeladen werden.",
        );
        navigate(`/anzeige/${listingId}/bearbeiten`);
      } else
        toast.error(
          "Das Speichern hat nicht geklappt. Bitte versuche es erneut.",
        );
    }
  };

  return (
    <form className="lform" onSubmit={submit} noValidate>
      <FormSection
        number="1"
        title="Kategorie"
        hint="Wähle, wo deine Anzeige erscheinen soll."
      >
        <CategoryPicker
          value={form.category_slug}
          onChange={pickCategory}
          error={errors.category}
        />
      </FormSection>

      {form.category_slug && (
        <>
          <FormSection number="2" title="Titel & Beschreibung">
            <Field
              label="Titel"
              required
              error={errors.title}
              hint={`${form.title.length}/${LIMITS.titleMax}`}
            >
              {(id) => (
                <input
                  id={id}
                  className="input"
                  maxLength={LIMITS.titleMax}
                  placeholder={
                    kind === "job"
                      ? "z. B. Servicekraft (m/w/d) gesucht"
                      : "z. B. VW Golf 7, gepflegt"
                  }
                  value={form.title}
                  onChange={(e) => patch({ title: e.target.value })}
                />
              )}
            </Field>
            <DynamicFields
              kind={kind}
              values={form.attributes}
              onChange={(attributes) => patch({ attributes })}
              errors={errors}
            />
            <Field
              label="Beschreibung"
              required
              error={errors.description}
              hint={`${form.description.length}/${LIMITS.descMax}`}
            >
              {(id) => (
                <textarea
                  id={id}
                  className="textarea"
                  maxLength={LIMITS.descMax}
                  placeholder="Beschreibe Zustand, Besonderheiten, Abholung …"
                  value={form.description}
                  onChange={(e) => patch({ description: e.target.value })}
                />
              )}
            </Field>
          </FormSection>

          <FormSection
            number="3"
            title="Fotos"
            hint="Mehr Fotos = mehr Vertrauen. Bis zu 10 Bilder, wir verkleinern sie automatisch."
          >
            <ImageUploader
              items={images}
              onChange={setImages}
              disabled={busy}
            />
          </FormSection>

          <FormSection number="4" title="Preis">
            <PriceFields
              kind={kind}
              priceType={form.price_type}
              price={form.price}
              onChange={patch}
              error={errors.price}
            />
          </FormSection>

          <FormSection number="5" title="Standort">
            <LocationFields
              postalCode={form.postal_code}
              city={form.city}
              onChange={patch}
              errors={errors}
            />
          </FormSection>

          <FormSection number="6" title="Kontakt & Optionen">
            <ContactFields
              kind={kind}
              shipping={form.shipping}
              phone={form.contact_phone}
              offerType={form.offer_type}
              onChange={patch}
            />
          </FormSection>

          <div className="lform__submit">
            {progress && (
              <p className="muted" role="status">
                {progress}
              </p>
            )}
            <Button type="submit" size="lg" loading={busy}>
              {listing
                ? "Änderungen speichern"
                : "Anzeige kostenlos veröffentlichen"}
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => navigate(listing ? `/anzeige/${listing.id}` : "/")}
              disabled={busy}
            >
              Abbrechen
            </Button>
          </div>
        </>
      )}
    </form>
  );
}
