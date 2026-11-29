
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
  const name = formData.get("name") as string;
  const rating = Number(formData.get("rating"));
  const text = formData.get("text") as string;
  const tagsStr = formData.get("tags") as string;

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
      error: "Gagal menyimpan ulasan",
    };
  }
}
