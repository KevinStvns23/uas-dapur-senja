
import { prisma } from "../../../lib/prisma";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const tujuan = body.tujuan;
    const tanggal = body.tanggal;
    const jam = body.jam;
    const jumlahOrang = Number(body.jumlahOrang);

    if (
      typeof tujuan !== "string" ||
      !tujuan.trim() ||
      typeof tanggal !== "string" ||
      !tanggal ||
      typeof jam !== "string" ||
      !jam ||
      !Number.isInteger(jumlahOrang) ||
      jumlahOrang < 1
    ) {
      return Response.json(
        { error: "Data belum lengkap atau tidak valid" },
        { status: 400 }
      );
    }

    const reservation = await prisma.reservation.create({
      data: {
        tujuan: tujuan.trim(),
        tanggal,
        jam,
        jumlahOrang,
      },
    });

    return Response.json(
      { id: reservation.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Gagal menyimpan reservasi:", error);

    return Response.json(
      { error: "Gagal menyimpan reservasi" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const reservations = await prisma.reservation.findMany({
      orderBy: {
        id: "desc",
      },
    });

    return Response.json(reservations);
  } catch (error) {
    console.error("Gagal mengambil reservasi:", error);

    return Response.json(
      { error: "Gagal mengambil data reservasi" },
      { status: 500 }
    );
  }
}
