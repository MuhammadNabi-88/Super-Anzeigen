import { useState } from "react";
import { useToast } from "../context/ToastContext";
import {
  deleteListing,
  extendListing,
  setListingStatus,
} from "../services/listingsService";

// Gemeinsame Aktionen für eigene Anzeigen (Meine Anzeigen + Besitzer-Panel auf der Detailseite)
export function useListingActions(listing, onChanged) {
  const toast = useToast();
  const [busy, setBusy] = useState(false);

  const run = async (fn, okMsg, failMsg = "Das hat nicht geklappt.") => {
    setBusy(true);
    const { error } = await fn();
    setBusy(false);
    if (error) {
      toast.error(failMsg);
      return false;
    }
    toast.success(okMsg);
    onChanged?.();
    return true;
  };

  return {
    busy,
    setStatus: (status, okMsg) =>
      run(() => setListingStatus(listing.id, status), okMsg),
    extend: () =>
      run(() => extendListing(listing.id), "Anzeige um 90 Tage verlängert."),
    remove: () =>
      run(
        () => deleteListing(listing.id),
        "Anzeige gelöscht.",
        "Löschen nicht möglich.",
      ),
  };
}
