"use server"

import { getSessionUsername } from "@/lib/actions/session_check";
import { getUserByUsername } from "@/lib/actions/user"
import { UserDetails } from "../types/ui/user";

export const getCurrentUserDetails = async () => {
    const username = await getSessionUsername()
    if (!username) return
    const user = (await getUserByUsername(username)).toObject()
    const { firstname, lastname } = user
    return { username, firstname, lastname } as UserDetails
}
