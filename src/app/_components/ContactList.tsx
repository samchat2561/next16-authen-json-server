'use client'

import Link from "next/link"
import { ContactType } from "../_types/contact"
// import DeleteButton from "./DeleteButton"
import { FiEdit, FiTrash2 } from "react-icons/fi"
import { deleteContactAction } from "../actions/contact"

const ContactList = ({ contacts }: { contacts: ContactType[] }) => {

    const handleDeleteAction = async (formData: FormData) => {
        const confirmed = window.confirm("Are you sure you want to delete this contact?");
        if (confirmed) {
            await deleteContactAction(null, formData);
        }
    };

    return (
        <div className="space-y-4">
            <div className="overflow-x-auto shadow-sm border border-gray-200 rounded-lg">
                <table className="min-w-full bg-white">
                    <thead className="bg-gray-100 whitespace-nowrap">
                        <tr>
                            <th className="p-4 text-left text-[13px] font-semibold text-slate-900">Sort</th>
                            <th className="p-4 text-left text-[13px] font-semibold text-slate-900">Name</th>
                            <th className="p-4 text-left text-[13px] font-semibold text-slate-900">Email</th>
                            <th className="p-4 text-left text-[13px] font-semibold text-slate-900">UserId</th>
                            <th className="p-4 text-left text-[13px] font-semibold text-slate-900">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="whitespace-nowrap divide-y divide-gray-100">
                        {contacts.map((contact) => (
                            <tr key={contact.id} className="hover:bg-gray-50 transition-colors">
                                <td className="p-4 text-[15px] text-slate-900 font-medium"> {contact.id}</td>
                                <td className="p-4 text-[15px] text-slate-900 font-medium"> {contact.name}</td>
                                <td className="p-4 text-[15px] text-slate-600 font-medium">{contact.email}</td>
                                <td className="p-4 text-[15px] text-slate-600 font-medium">{contact.userId}</td>
                                <td className="p-4">
                                    <div className="flex items-center space-x-3">
                                        <Link
                                            href={`/contact/edit/${contact.id}`}
                                            className="cursor-pointer hover:opacity-80"
                                            title="Edit"
                                        >
                                            <FiEdit className="text-blue-600 text-2xl" />
                                        </Link>

                                        {/* ใช้ form ครอบเพื่อให้ยังใช้งาน Server Action ได้ */}
                                        <form action={handleDeleteAction}>
                                            <input type="hidden" name="id" value={contact.id} />
                                            <button
                                                type="submit"
                                                className="cursor-pointer hover:opacity-80 flex items-center bg-transparent border-none"
                                                title="Delete"
                                            >
                                                <FiTrash2 className="text-red-600 text-2xl" />
                                            </button>
                                        </form>

                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ContactList
