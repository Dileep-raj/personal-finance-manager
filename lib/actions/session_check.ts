"use server"

import { cookies } from "next/headers"
import { decryptJWT } from "@/lib/actions/session"
import { redirect } from "next/navigation"

/**
 * Get username from the given session cookie
 * @returns Username | `undefined`
 */
export const getSessionUsername = async () => {
    const cookieStore = await cookies()
    const cookie = cookieStore.get("session");
    if (!cookie) return
    const username = (await decryptJWT(cookie.value))?.username;
    return username
}

export const validateSession = async () => {
    const username = await getSessionUsername()
    if (!username) redirect("/login")
    return username
}
