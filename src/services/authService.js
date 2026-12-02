import { supabase } from "../lib/supabaseClient";

export const signUp = ({ email, phone, password, firstName, lastName }) =>
  supabase.auth.signUp({
    ...(email ? { email } : { phone }),
    password,
    options: {
      data: {
        first_name: firstName,
        last_name: lastName,
        full_name: `${firstName} ${lastName}`.trim(),
      },
    },
  });

export const signIn = ({ email, phone, password }) =>
  supabase.auth.signInWithPassword({
    ...(email ? { email } : { phone }),
    password,
  });

export const verifyPhoneCode = (phone, token) =>
  supabase.auth.verifyOtp({ phone, token, type: "sms" });

export const signInWithGoogle = (redirectPath = "/") =>
  supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${window.location.origin}${redirectPath}` },
  });

export const signOut = () => supabase.auth.signOut();
export const updatePassword = (password) =>
  supabase.auth.updateUser({ password });
export const sendPasswordReset = (email) =>
  supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/einstellungen`,
  });
