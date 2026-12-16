"use server";

import { neon } from "@neondatabase/serverless";

export async function submitComment(previousState, formData) {
  void previousState;

  const comment = formData.get("comment");
  if (typeof comment !== "string" || !comment.trim()) {
    return { status: "error", message: "Enter a comment before submitting." };
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    return {
      status: "error",
      message: "DATABASE_URL is not configured on the server.",
    };
  }

  try {
    const sql = neon(connectionString);
    await sql.query("INSERT INTO comments (comment) VALUES ($1)", [
      comment.trim(),
    ]);

    return { status: "success", message: "Comment saved to the database." };
  } catch (error) {
    console.error("Failed to save comment to the database:", error);
    return {
      status: "error",
      message: "Could not save the comment. Check the server terminal for details.",
    };
  }
}
