import { apiUrl } from "./apiBase";

export async function markPaid(token) {
  try {
    const res = await fetch(apiUrl("payments/mark-paid"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    return data;
  } catch (err) {
    console.error("markPaid error:", err);
    return { success: false };
  }
}
