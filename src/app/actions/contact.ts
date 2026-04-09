"use server"

import { revalidatePath } from "next/cache"
import { createContact, deleteContact, updateContact } from "../api/contact"
import { getSession } from "../_lib/session"
import { ContactType } from "../_types/contact"

// 1. กำหนดโครงสร้าง Create State ที่ Action จะส่งกลับ
export interface CreateFormState {
    error?: string;
    success?: boolean;
}

// 2. กำหนดโครงสร้าง Update State ที่ Action จะส่งกลับ
export interface UpdateFormState {
    error?: string;
    success?: boolean;
}

// 3. กำหนดโครงสร้าง Delete Update State ที่ Action จะส่งกลับ
export interface DeleteFormState {
    error?: string;
    success?: boolean;
}

// export const createContactAction = async (prevState: any, formData: FormData) => {
export const createContactAction = async (prevState: CreateFormState | null, formData: FormData): Promise<CreateFormState> => {
    // if (!formData.get("name")) {
    //     return { error: `Name is missing` }
    // }
    const name = formData.get("name");

    if (!name || typeof name !== "string") {
        return { error: `Name is missing` };
    }
    const user = await getSession()

    const newContact: ContactType = {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        userId: user?.id
    }

    try {
        await createContact(newContact)
        revalidatePath("/contact")
        return { success: true }
    } catch (error) {
        console.log("Error creating contact : ", error)
        return { error: "Failed to create contact" }
    }
}

// export const updateContactAction = async (prevState: any, formData: FormData) => {
export const updateContactAction = async (prevState: UpdateFormState | null, formData: FormData): Promise<UpdateFormState> => {

    const id = formData.get("id") as string
    const user = await getSession()

    const updatedContact: ContactType = {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        userId: user?.id
    }

    try {
        await updateContact(id, updatedContact)
        revalidatePath("/contact")
        return { success: true }
    } catch (error) {
        console.log("Error updating contact : ", error)
        return { error: "Failed to update contact" }
    }
}

// export const deleteContactAction = async (prevState: any, formData: FormData) => {
export const deleteContactAction = async (prevState: DeleteFormState | null, formData: FormData): Promise<DeleteFormState> => {
    const id = formData.get("id") as string
    try {
        await deleteContact(id)
        revalidatePath("/contact")
        return { success: true }
    } catch (error) {
        console.log("Error deleting contact : ", error)
        return { error: "Failed to delete contact" }
    }
}

