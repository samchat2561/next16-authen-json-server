"use server";
import axios from "axios";
import { UserType } from "../_types/user";
import { redirect } from "next/navigation";
import { deleteSession, setSession } from "../_lib/session";

const API_URL = "http://localhost:3001";

export const loginAction = async (formData: FormData) => {
  try {
    const email = formData.get("email");
    const password = formData.get("password");

    // 1. ตรวจสอบข้อมูลเบื้องต้น
    if (!email || !password) {
      throw new Error("กรุณากรอกอีเมลและรหัสผ่าน");
    }

    const res = await axios.get(`${API_URL}/users`, {
      params: { email, password },
    });

    // const res = await axios.get(
    //   `${API_URL}/users?email=${email}&password=${password}`,
    // );

    const user: UserType = res.data[0]; 

    if (!user) {
      throw new Error("Invalid Credentials");
    }

    //set user in the cookies
    await setSession({ name: user.name, email: user.email, id: user.id });
  } catch (error) {
    console.error("Login Error:", error);
    throw new Error("Failed to login");
  }
  redirect("/contact");
};

export const logoutAction = async () => {
  await deleteSession();
  redirect("/login");
};
