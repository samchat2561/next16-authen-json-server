import Link from "next/link"
import { AiOutlineMail } from "react-icons/ai"
import { SlSocialFacebook, SlSocialLinkedin } from "react-icons/sl";
import { FaInstagram } from "react-icons/fa";
import ContactForm from "@/app/_components/ContactForm";
import { getContactById } from "@/app/api/contact";
import { updateContactAction } from "@/app/actions/contact";
import { use } from "react";

const EditContactPage = ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = use(params)
    const contact = use(getContactById(id))
    console.log("The contact to edit is : ", contact)

    return (
        <div className="p-4">
            <div className="grid lg:grid-cols-2 items-start gap-12 p-8 mx-auto max-w-4xl max-lg:max-w-2xl bg-white shadow rounded-md">
                <div>
                    <h2 className="text-slate-900 text-3xl font-bold">แก้ไข ติดต่อเรา</h2>
                    <p className="text-[15px] text-slate-600 mt-4 leading-relaxed">
                        80 หมู่ 9 ถนนสุขุมวิท ต.วังกระแจะ อ.เมือง จ.ตราด 23000 official@trattc.ac.th 039-518-105
                    </p>
                    <div className="mt-12">
                        <h2 className="text-slate-900 text-base font-semibold">Email</h2>
                        <ul className="mt-4">
                            <li className="flex items-center">
                                <div className="bg-gray-200 h-10 w-10 rounded-full flex items-center justify-center shrink-0 text-2xl">
                                    <AiOutlineMail />
                                </div>
                                <Link href={"/contact"} className="text-sm ml-4">
                                    <small className="block text-slate-900">Mail</small>
                                    <span className="text-blue-600 font-medium">info@example.com</span>
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="mt-12">
                        <h2 className="text-slate-900 text-base font-semibold">Socials</h2>
                        <ul className="flex mt-4 space-x-4">
                            <li className="bg-gray-200 h-10 w-10 rounded-full flex items-center justify-center shrink-0 text-2xl">
                                <Link href={"/"}><SlSocialFacebook /></Link>
                            </li>
                            <li className="bg-gray-200 h-10 w-10 rounded-full flex items-center justify-center shrink-0 text-2xl">
                                <Link href={"/"}><SlSocialLinkedin /></Link>
                            </li>
                            <li className="bg-gray-200 h-10 w-10 rounded-full flex items-center justify-center shrink-0 text-2xl">
                                <Link href={"/"}><FaInstagram /></Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <ContactForm action={updateContactAction} contact={contact} />
            </div>
        </div>
    )
}

export default EditContactPage