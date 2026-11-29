
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      nama,
      noTelp,
      email,
      tanggal,
      jumlahOrang,
      acara,
    } = body;

    const totalOrang = Number(jumlahOrang);

    if (
      typeof nama !== "string" ||
      !nama.trim() ||
      typeof noTelp !== "string" ||
      !noTelp.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof tanggal !== "string" ||
      !tanggal ||
      !Number.isInteger(totalOrang) ||
      totalOrang < 1
    ) {
      return Response.json(
        { error: "Data belum lengkap atau tidak valid" },
        { status: 400 }
      );
    }

    const booking = await prisma.booking.create({
      data: {
        nama: nama.trim(),
        noTelp: noTelp.trim(),
        email: email.trim(),
        tanggal,
        jumlahOrang: totalOrang,
        acara:
          typeof acara === "string" && acara.trim()
            ? acara.trim()
            : null,
      },
    });

    return Response.json(
      { id: booking.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Gagal menyimpan booking:", error);

    return Response.json(
      { error: "Gagal menyimpan booking" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    // Menjaga format response seperti API SQLite sebelumnya.
    const result = bookings.map((item) => ({
      id: item.id,
      nama: item.nama,
      no_telp: item.noTelp,
      email: item.email,
      tanggal: item.tanggal,
      jumlah_orang: item.jumlahOrang,
      acara: item.acara,
      created_at: item.createdAt.toISOString(),
    }));

    return Response.json(result);
  } catch (error) {
    console.error("Gagal mengambil booking:", error);

    return Response.json(
      { error: "Gagal mengambil data booking" },
      { status: 500 }
    );
  }
}
