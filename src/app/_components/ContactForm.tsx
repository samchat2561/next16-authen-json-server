"use client"
import { useActionState, useEffect } from "react"
import { ContactType } from "../_types/contact"
import { useRouter } from "next/navigation"

// type ContactFormProps = {
//     action: (prevState: any, formData: FormData) => Promise<any>
//     contact?: ContactType
// }

// 1. กำหนดโครงสร้าง State ให้ชัดเจน
type FormState = {
    success?: boolean;
    error?: string;
} | null;

type ContactFormProps = {
    // 2. แทนที่ any ด้วย FormState
    action: (prevState: FormState, formData: FormData) => Promise<FormState>;
    contact?: ContactType;
}

const ContactForm = ({ action, contact }: ContactFormProps) => {
    const router = useRouter()
    // 3. กำหนด Type parameter ให้ useActionState (optional แต่แนะนำ)
    // const [state, formAction] = useActionState(action, null)
    const [state, formAction, isPending] = useActionState<FormState, FormData>(action, null)

    useEffect(() => {
        if (state?.success) {
            router.push("/contact")
        }
    }, [state, router])

    return (
        <form action={formAction} className="space-y-4">
            <input type="hidden" name="id" value={contact?.id} />
            <input
                type='text'
                name='name'
                defaultValue={contact?.name || ""}
                placeholder='Enter your name'
                className="w-full text-slate-900 rounded-md py-2.5 px-4 border border-gray-300 text-sm outline-0 focus:border-blue-500"
            />

            <input
                type='email'
                name='email'
                defaultValue={contact?.email || ""}
                placeholder='Enter your Email'
                required
                className="w-full text-slate-900 rounded-md py-2.5 px-4 border border-gray-300 text-sm outline-0 focus:border-blue-500"
            />

            {state?.error && (
                <div className="text-red-500 text-sm">
                    {state.error}
                </div>
            )}

            <button
                type='submit'
                disabled={isPending}
                className="text-white bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-medium px-4 py-2.5 w-full cursor-pointer border-0 mt-2"
            >
                {/* Send message */}
                {isPending ? "Sending..." : "Send message"}
            </button>

        </form>
    )
}

export default ContactForm