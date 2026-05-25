import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient({
    // Since it's SSR/start, if baseURL is omitted, it will resolve to current origin automatically.
    // Specifying it as a fallback is good practice.
    baseURL: typeof window !== "undefined" ? window.location.origin : "http://localhost:3000"
})

export const { signIn, signUp, useSession } = authClient;
