-- CreateTable
CREATE TABLE "booking" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "no_telp" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "tanggal" TEXT NOT NULL,
    "jumlah_orang" INTEGER NOT NULL,
    "acara" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "booking_pkey" PRIMARY KEY ("id")
);
