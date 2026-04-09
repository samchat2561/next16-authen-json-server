//This is a server component by default
import LoginForm from "@/app/_components/LoginForm"
import Link from "next/link"

const LoginPage = () => {
    return (
        <div className="max-w-md mx-auto p-6 sm:p-8 rounded-lg bg-white border border-gray-200 shadow-sm">
            <h1 className="text-slate-900 text-center text-3xl font-semibold">Sign in</h1>
            <LoginForm />
            <p className="text-slate-900 text-base mt-6! text-center">Don&apos;t have an account ?{" "}
                <Link href={"/register"} className="text-blue-600 hover:underline font-semibold">Register</Link>
            </p>
        </div>
    )
}

export default LoginPage