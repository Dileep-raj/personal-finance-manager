import { validateSession } from '@/lib/actions/session_check'
import { redirect } from 'next/navigation'

const RootPage = async () => {
    const username = await validateSession()
    if (username) redirect("/dashboard")
}

export default RootPage;
