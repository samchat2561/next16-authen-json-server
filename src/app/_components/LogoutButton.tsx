"use client"
import { useRouter } from "next/navigation"
import { logoutAction } from "../actions/auth"

const LogoutButton = () => {
    const router = useRouter()
    const handleLogout = async () => {
        try {
            await logoutAction()
            //The redirect happens in the server action
            //This client-side redirect is a fallback
            // redirect("/login")
            router.push("/login")
            router.refresh()
        } catch (error) {
            console.log("Logout failed: ", error)
        }
    }

    return (
        <button onClick={handleLogout} className="px-4 py-2 rounded-lg cursor-pointer text-white text-sm font-medium bg-red-700 hover:bg-red-800 active:bg-red-700">
            Logout
        </button>
    )
}

export default LogoutButton
