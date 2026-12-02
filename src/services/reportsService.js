import { supabase } from "../lib/supabaseClient";

export const createReport = ({ listingId, reporterId, reason, details }) =>
  supabase
    .from("reports")
    .insert({
      listing_id: listingId,
      reporter_id: reporterId,
      reason,
      details: details || null,
    });

export const listOpenReports = () =>
  supabase
    .from("reports")
    .select(
      "id,reason,details,status,created_at,listings(id,title,status,city)",
    )
    .eq("status", "open")
    .order("created_at", { ascending: false });

export const adminSetListingStatus = (listingId, status) =>
  supabase.rpc("admin_set_listing_status", {
    p_listing: listingId,
    p_status: status,
  });
export const adminCloseReport = (reportId) =>
  supabase.rpc("admin_close_report", { p_report: reportId });
