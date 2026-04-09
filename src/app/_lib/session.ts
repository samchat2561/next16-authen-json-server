import { cookies } from "next/headers";
import { UserType } from "../_types/user";

/**
 * 1. Set session cookie
 */
export const setSession = async (user: UserType) => {
  const cookieStore = await cookies();
  cookieStore.set("session", JSON.stringify(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: "/",
    sameSite: "lax",
  });
};

/**
 * 2. Get session cookie
 */
export const getSession = async (): Promise<UserType | null> => {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;

  if (!session) return null;
  try {
    return JSON.parse(session) as UserType;
  } catch (error) {
    console.error("Failed to parse session:", error);
    return null;
  }
};

/**
 * 3. Delete session cookie
 */
export const deleteSession = async () => {
  const cookieStore = await cookies();
  cookieStore.delete("session");
};