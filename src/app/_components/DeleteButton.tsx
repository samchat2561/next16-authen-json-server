"use client"

import { FiTrash2 } from "react-icons/fi"
import { ContactType } from "../_types/contact"
import { useActionState, useEffect } from "react"

// type DeleteButtonProps = {
//     action: (prevState: any, formData: FormData) => Promise<any>
//     // contact?: ContactType
//     contact: ContactType
// }

// 1. กำหนดโครงสร้าง State ให้ชัดเจน
type FormState = {
    success?: boolean;
    error?: string;
} | null;

type DeleteButtonProps = {
    // 2. แทนที่ any ด้วย FormState
    action: (prevState: FormState, formData: FormData) => Promise<FormState>;
    contact?: ContactType;
}

const DeleteButton = ({ action, contact }: DeleteButtonProps) => {
    // const [state, formAction] = useActionState(action, null)
    // ใช้ useActionState เพื่อจัดการ state และ loading
    const [state, formAction, isPending] = useActionState(action, null)

    // (Optional) แสดง alert เมื่อลบสำเร็จหรือพลาด
    useEffect(() => {
        if (state?.error) {
            alert(state.error)
        }
    }, [state])

    return (
        <form action={formAction} method="post">
            <input type="hidden" name="id" value={contact?.id} />
            <button
                type="submit"
                disabled={isPending}
                onClick={(e) => {
                    if (!confirm(`Are you sure want to delete this ${contact?.name}?`)) {
                        e.preventDefault()
                    }
                }}
                // className="flex items-center gap-2 cursor-pointer"
                className={`flex items-center gap-2 cursor-pointer ${isPending ? "opacity-50" : "hover:opacity-80"}`}
                title="Delete"
            >
                {/* <FiTrash2 className="text-red-500 text-2xl" /> */}
                <FiTrash2 className={`${isPending ? "text-gray-400" : "text-red-500"} text-2xl`} />
            </button>
        </form>
    )
}

export default DeleteButton
