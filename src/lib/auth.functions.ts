import { createServerFn } from "@tanstack/start";
import { getWebRequest } from "@tanstack/start/server";
import { auth } from "./auth";

export const getSession = createServerFn({ method: "GET" }).handler(async () => {
    const request = getWebRequest();
    if (!request) return null;
    const session = await auth.api.getSession({
        headers: request.headers
    });
    return session;
});

export const ensureSession = createServerFn({ method: "GET" }).handler(async () => {
    const request = getWebRequest();
    if (!request) {
         throw new Error("Unauthorized");
    }
    const session = await auth.api.getSession({
        headers: request.headers
    });
    if (!session) {
        throw new Error("Unauthorized");
    }
    return session;
});
