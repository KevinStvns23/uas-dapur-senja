
"use server";

import { prisma } from "../../lib/prisma";

export async function getReviews() {
  try {
    const reviews = await prisma.review.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return reviews;
  } catch (error) {
    console.error("Gagal mengambil review:", error);
    return [];
  }
}

export async function addReview(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const rating = Number(formData.get("rating"));
  const text = String(formData.get("text") ?? "").trim();
  const tagsStr = String(formData.get("tags") ?? "");

  if (!name || !text || rating < 1 || rating > 5) {
    return {
      success: false,
      error: "Data review tidak valid.",
    };
  }

  try {
    const newReview = await prisma.review.create({
      data: {
        name,
        rating,
        tags: tagsStr,
        text,
      },
    });

    return {
      success: true,
      review: newReview,
    };
  } catch (error) {
    console.error("Gagal menyimpan review:", error);

    return {
      success: false,
      error: "Gagal menyimpan ulasan.",
    };
  }
}
