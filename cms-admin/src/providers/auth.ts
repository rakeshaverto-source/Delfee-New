import { AuthProvider } from "@refinedev/core"
import { supabaseClient } from "./supabase"

export const authProvider: AuthProvider = {
  login: async ({ email, password }) => {
    // Local-dev-only bypass. import.meta.env.DEV is false in production
    // builds, so Vite strips this branch (and the credentials) from the bundle.
    if (
      import.meta.env.DEV &&
      email === "admin@delfee.com" &&
      password === "Password@12345"
    ) {
      localStorage.setItem("delfee_local_auth", "true");
      return { success: true, redirectTo: "/" };
    }

    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      return { success: false, error: { name: "Login Error", message: error.message } }
    }

    return { success: true, redirectTo: "/" }
  },

  // No public sign-up: any account created here would land in the CMS with
  // the default role. New CMS users are added from the Supabase dashboard.
  register: async () => ({
    success: false,
    error: { name: "Sign up disabled", message: "Ask an admin to create your account." },
  }),

  logout: async () => {
    localStorage.removeItem("delfee_local_auth");
    const { error } = await supabaseClient.auth.signOut()
    if (error) {
      return { success: false, error: { name: "Logout Error", message: error.message } }
    }
    return { success: true, redirectTo: "/login" }
  },

  check: async () => {
    if (
      import.meta.env.DEV &&
      localStorage.getItem("delfee_local_auth") === "true"
    ) {
      return { authenticated: true };
    }
    const { data } = await supabaseClient.auth.getSession()
    if (data?.session) {
      return { authenticated: true }
    }
    return { authenticated: false, redirectTo: "/login" }
  },

  // Role comes ONLY from app_metadata, which users cannot modify themselves.
  // (user_metadata is writable via supabase.auth.updateUser(), so trusting it
  // would let a user grant themselves the "developer" role.) Defaults to the
  // most restrictive role ("admin") when none is set.
  getPermissions: async () => {
    const { data } = await supabaseClient.auth.getUser()
    const u = data?.user
    return (u?.app_metadata?.role || "admin") as string
  },

  getIdentity: async () => {
    const { data } = await supabaseClient.auth.getUser()
    if (data?.user) {
      return {
        id: data.user.id,
        name: data.user.email,
        avatar: `https://ui-avatars.com/api/?name=${data.user.email}&background=4db6ac&color=fff`,
      }
    }
    return null
  },

  onError: async (error) => {
    if (error?.status === 401) {
      return { logout: true }
    }
    return { error }
  },
}
