
import { getSessionUsername } from "@/lib/actions/session_check";
import { getUserByUsername } from "@/lib/actions/user";

export const validateUserSession = async () => {
    const username = await getSessionUsername();
    if (!username) return { success: false, error: "Invalid request" };

    const user = await getUserByUsername(username);
    if (!user) return { success: false, error: "Invalid request" };

    return { success: true, data: user }
}
